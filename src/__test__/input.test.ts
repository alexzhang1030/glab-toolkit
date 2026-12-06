import { getInputOrThrow, getOptionalInput } from '../utils'

afterEach(() => {
  vi.unstubAllEnvs()
})

it('normalizes input names and trims values', () => {
  vi.stubEnv('INPUT_MR_TITLE', '  Update dependencies  \n')

  expect(getOptionalInput('mr title')).toBe('Update dependencies')
  expect(getInputOrThrow('mr_title')).toBe('Update dependencies')
})

it('treats whitespace-only and absent inputs as missing', () => {
  vi.stubEnv('INPUT_COMMAND', '  \r\n')
  vi.stubEnv('INPUT_BRANCH', undefined)

  expect(getOptionalInput('command')).toBeUndefined()
  expect(getOptionalInput('branch')).toBeUndefined()
  expect(() => getInputOrThrow('command')).toThrow('Env command is required')
  expect(() => getInputOrThrow('branch')).toThrow('Env branch is required')
})
