import { describe, it, expect } from 'vitest'
import { greet } from './index'

describe('greet()', () => {
  it('returns default greeting', () => {
    expect(greet()).toBe('Hello World')
  })

  it('greets given name', () => {
    expect(greet('Alice')).toBe('Hello Alice')
  })
})
