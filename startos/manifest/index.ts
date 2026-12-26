import { setupManifest } from '@start9labs/start-sdk'
import { long, short } from './i18n'

export const manifest = setupManifest({
  id: 'screego',
  title: 'Screego',
  license: 'GPL-3.0-only',
  packageRepo: 'https://github.com/bobodread876/screego-startos',
  upstreamRepo: 'https://github.com/screego/server',
  marketingUrl: 'https://screego.net/',
  donationUrl: null,
  description: { short, long },
  volumes: ['startos'],
  images: {
    screego: {
      source: { dockerBuild: {} },
      arch: ['x86_64', 'aarch64'],
    },
  },
})
