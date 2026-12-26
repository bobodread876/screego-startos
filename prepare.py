"""Rebuild Screego with system tools of explicitly pinned versions. No install hooks."""
from pathlib import Path
import hashlib, os, subprocess, tempfile, tarfile, json, shutil, sys, urllib.request, io
base=Path(__file__).resolve().parent
pins=json.loads((base/'build-inputs.json').read_bytes())
sha=lambda b:hashlib.sha256(b).hexdigest()
def verify():
 for ar,want in pins['linux'].items():
  p=base/'.stage'/ar/'screego'
  if p.is_symlink() or not p.is_file() or sha(p.read_bytes())!=want: return False
 return True
def build(root):
 (root/".tmp").mkdir()
 env=dict(TMPDIR=str(root/".tmp"),PATH=os.environ['PATH'],HOME=str(root),GOENV='off',GOWORK='off',GOTELEMETRY='off',GOTOOLCHAIN='local',CGO_ENABLED='0',GOVCS='*:off',GOSUMDB='sum.golang.org',GOPROXY='https://proxy.golang.org',GOMAXPROCS='3')
 if os.environ.get('ATOLL_OFFLINE')=='1':
  env.update(GOPROXY='off',GOMODCACHE=os.environ['GOMODCACHE'],YARN_CACHE_FOLDER=os.environ['YARN_CACHE_FOLDER'])
 else:
  # GitHub-hosted Linux runners have Go; the toolchain downloader verifies via sumdb.
  env['GOTOOLCHAIN']='go'+pins['go']
 def run(*cmd,cwd=root):
  subprocess.run(cmd,cwd=cwd,env=env,check=True)
 for cmd,want in [(('go','env','GOVERSION'),'go'+pins['go']),(('node','--version'),'v'+pins['node']),(('yarn','--version'),pins['yarn'])]:
  if cmd[0]!="go" and "--rebuild-ui" not in sys.argv: continue
  if subprocess.check_output(cmd,env=env,text=True).strip()!=want: raise RuntimeError('Unexpected '+cmd[0]+' version')
 if os.environ.get('ATOLL_SEED'):
  data=(Path(os.environ['ATOLL_SEED'])/pins['archive']).read_bytes()
 elif env['GOPROXY']=='off':raise RuntimeError('Need an offline archive')
 else:
  with urllib.request.urlopen('https://codeload.github.com/screego/server/tar.gz/'+pins['screego'],timeout=90) as r:
   data=r.read(3000000)
 if sha(data)!=pins['archive']:raise RuntimeError('Unrecognized source')
 with tarfile.open(fileobj=io.BytesIO(data)) as t:
  for m in t:
   if m.isdir():continue
   p=Path(m.name); parts=p.parts
   if p.is_absolute() or '..' in parts or not m.isfile() or len(parts)<2 or parts[0]!='server-'+pins['screego']:raise RuntimeError('Unsafe input')
   dest=root.joinpath(*parts[1:]);dest.parent.mkdir(parents=True,exist_ok=True)
   with dest.open('xb') as f:shutil.copyfileobj(t.extractfile(m),f)
 run('patch','-p1','-i',str(base/'service.patch'))
 if '--rebuild-ui' in sys.argv:
  run('yarn','--no-default-rc','install','--frozen-lockfile','--ignore-scripts','--non-interactive',*(['--offline'] if env['GOPROXY']=='off' else []),cwd=root/'ui')
  run('node','node_modules/typescript/bin/tsc',cwd=root/'ui')
  run('node','node_modules/vite/bin/vite.js','build',cwd=root/'ui')
 else:
  shutil.copytree(base/'browser', root/'ui/build')
 if {str(f.relative_to(root/'ui/build')):sha(f.read_bytes()) for f in (root/'ui/build').rglob('*') if f.is_file()}!=pins['browser']:
  raise RuntimeError('Browser inputs differ')
 run('go','mod','verify')
 for ar,want in pins['linux'].items():
  env.update(GOARCH=ar,GOOS='linux')
  out=root/('screego-'+ar)
  run('go','build','-mod=readonly','-buildvcs=false','-trimpath','-ldflags=-s -w -buildid= -X main.mode=prod -X main.version=1.12.6 -X main.commitHash='+pins['screego'],'-o',str(out),'.')
  if sha(out.read_bytes())!=want:raise RuntimeError('Binary differs for '+ar)
  dest=base/'.stage'/ar;dest.mkdir(parents=True,exist_ok=True)
  shutil.copyfile(out,dest/'screego')
if sha((base/'service.patch').read_bytes())!=pins['patch']:raise RuntimeError('Unexpected patch')
if not verify() or '--rebuild' in sys.argv or '--rebuild-ui' in sys.argv:
 with tempfile.TemporaryDirectory() as td:build(Path(td))
if not verify():raise RuntimeError('Unverified build outputs')
print('Screego ARM64 and AMD64 binary hashes verified')
