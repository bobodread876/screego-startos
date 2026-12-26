import { FileHelper, z } from '@start9labs/start-sdk'
import { sdk } from '../sdk'
export const valid = /^\$2[aby]\$12\$[a-zA-Z0-9./]{53}$/
export const auth = FileHelper.json(
  { base: sdk.volumes.startos, subpath: 'auth.json' },
  z.looseObject({ hash: z.string().regex(valid).catch('') }),
)
export const configured = auth.read((state) => valid.test(state.hash))
export const credential = auth.read((state) => state.hash)
