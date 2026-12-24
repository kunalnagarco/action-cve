import { describe, it, expect } from 'vitest'

import { getCurrentRepository } from '../../../src/utils'

describe('getCurrentRepository', () => {
  it('reads the owner and repository from GITHUB_REPOSITORY', () => {
    expect(
      getCurrentRepository({ GITHUB_REPOSITORY: 'my-org/my-repo' }),
    ).toEqual({ owner: 'my-org', repo: 'my-repo' })
  })

  it.each([undefined, '', 'my-repo', '/my-repo', 'my-org/', 'a/b/c'])(
    'rejects GITHUB_REPOSITORY=%j',
    (value) => {
      expect(() => getCurrentRepository({ GITHUB_REPOSITORY: value })).toThrow(
        /GITHUB_REPOSITORY must look like "owner\/repo"/,
      )
    },
  )
})
