# Updating Screego

Verify the release, archive SHA-256, license and dependency changes against build-inputs.json. Refresh service.patch against the pristine archive. Review patches to the sign-in, session, room mode and WebSocket paths. Regenerate the frozen Yarn and Go locks, component notices and inventories. Check the two supplemental licenses with branch-only source references against the published package metadata.

From a clean, credential-free builder with the pinned Go, Node and Yarn versions and patch, run python3 -I -B prepare.py --rebuild-ui. The normal GitHub build uses these same browser files by digest and the Go toolchain downloader with the public checksum database. Never change the recorded hashes until two independent outputs agree. Use npm ci --ignore-scripts for the wrapper, then the StartOS SDK build. Scan both complete artifacts including the embedded UI and run the install, session, screen sharing, restart and restore checks on both architectures.
