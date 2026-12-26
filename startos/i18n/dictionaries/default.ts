export const DEFAULT_LANG = 'en_US'

const dict = {
  'Generate a new password for the shared login while Screego is stopped.': 0,
  Password: 1,
  'Save this password now. Start Screego and sign in with these credentials.': 2,
  Screego: 3,
  'Screego Login': 4,
  'Screego could not save the password.': 5,
  'Screego is ready.': 6,
  'Set Sharing Password': 7,
  'Set a sharing password before starting Screego.': 8,
  'Sign in over HTTPS to share your screen directly.': 9,
  'The old password stops working. Give the new one only to trusted participants.': 10,
  Username: 11,
  'Waiting for Screego.': 12,
} as const

export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict
