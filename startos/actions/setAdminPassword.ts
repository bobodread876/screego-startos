import { utils } from '@start9labs/start-sdk'
import { auth, configured, valid } from '../fileModels/auth.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import { binary } from '../utils'

export const setAdminPassword = sdk.Action.withoutInput(
  'set-admin-password',
  async ({ effects }) => ({
    name: i18n('Set Sharing Password'),
    description: i18n(
      'Generate a new password for the shared login while Screego is stopped.',
    ),
    warning: (await configured.const(effects))
      ? i18n(
          'The old password stops working. Give the new one only to trusted participants.',
        )
      : null,
    allowedStatuses: 'only-stopped',
    group: null,
    visibility: 'enabled',
    access: 'user',
  }),
  async ({ effects }) => {
    const password = utils.getDefaultString({ charset: 'a-z,A-Z,0-9', len: 32 })
    await sdk.SubContainer.withTemp(
      effects,
      { imageId: 'screego' },
      sdk.Mounts.of(),
      'credentials',
      async (service) => {
        const { stdout } = await service.execFail(
          [binary, 'hash', '--name', 'share'],
          { input: password },
        )
        const line = stdout.toString().trim()
        const hash = line.slice(6)
        if (!line.startsWith('share:') || !valid.test(hash))
          throw new Error(i18n('Screego could not save the password.'))
        await auth.merge(effects, { hash })
        if ((await auth.read((x) => x.hash).once()) !== hash)
          throw new Error(i18n('Screego could not save the password.'))
      },
    )
    if (!(await configured.once())) {
      throw new Error(i18n('Screego could not save the password.'))
    }
    return {
      version: '1',
      title: i18n('Screego Login'),
      message: i18n(
        'Save this password now. Start Screego and sign in with these credentials.',
      ),
      result: {
        type: 'group',
        value: [
          {
            type: 'single',
            name: i18n('Username'),
            description: null,
            value: 'share',
            masked: false,
            copyable: true,
            qr: false,
            launchable: false,
          },
          {
            type: 'single',
            name: i18n('Password'),
            description: null,
            value: password,
            masked: true,
            copyable: true,
            qr: false,
            launchable: false,
          },
        ],
      },
    }
  },
)
