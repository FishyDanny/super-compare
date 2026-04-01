import { describe, it, expect } from 'vitest'

describe('Test Setup', () => {
  it('should pass a basic test', () => {
    expect(true).toBe(true)
  })

  it('should have jest-dom matchers available', () => {
    // This tests that jest-dom is properly imported
    const element = document.createElement('div')
    element.textContent = 'Hello World'
    expect(element).toHaveTextContent('Hello World')
  })
})