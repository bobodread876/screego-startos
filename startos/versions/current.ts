import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.12.6:0',
  releaseNotes: {
    en_US:
      'First StartOS release. Authenticated local screen sharing without a relay.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
