import { credential, valid } from './fileModels/auth.json'
import { i18n } from './i18n'
import { sdk } from './sdk'
import { binary, uiPort } from './utils'
export const main = sdk.setupMain(async ({ effects }) => {
  const hash = await credential.const(effects)
  if (!hash || !valid.test(hash))
    throw new Error(i18n('Set a sharing password before starting Screego.'))
  const service = sdk.SubContainer.of(
    effects,
    { imageId: 'screego' },
    sdk.Mounts.of(),
    'screego',
  )
  return sdk.Daemons.of(effects).addDaemon('screego', {
    subcontainer: service,
    exec: {
      command: [binary, 'serve'],
      env: {
        STARTOS_PASSWORD_HASH: hash,
        SCREEGO_AUTH_MODE: 'all',
        SCREEGO_SERVER_ADDRESS: ':5050',
        // Upstream validates this field even for direct rooms. No relay is started.
        SCREEGO_EXTERNAL_IP: '127.0.0.1',
        SCREEGO_LOG_LEVEL: 'warn',
        SCREEGO_SESSION_TIMEOUT_SECONDS: '3600',
      },
    },
    ready: {
      display: i18n('Screego'),
      fn: () =>
        sdk.healthCheck.checkPortListening(effects, uiPort, {
          successMessage: i18n('Screego is ready.'),
          errorMessage: i18n('Waiting for Screego.'),
        }),
    },
    requires: [],
  })
})
