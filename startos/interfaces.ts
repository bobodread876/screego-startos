import { i18n } from './i18n'
import { sdk } from './sdk'
import { uiPort } from './utils'

export const setInterfaces = sdk.setupInterfaces(async ({ effects }) => {
  const origin = await sdk.MultiHost.of(effects, 'web').bindPort(uiPort, {
    protocol: 'http',
    proxy: { addXForwardedHeaders: true },
  })
  const ui = sdk.createInterface(effects, {
    name: i18n('Screego'),
    id: 'ui',
    description: i18n('Sign in over HTTPS to share your screen directly.'),
    type: 'ui',
    masked: false,
    schemeOverride: null,
    username: null,
    path: '',
    query: {},
    preferredLauncherAddress: null,
  })
  return [await origin.export([ui])]
})
