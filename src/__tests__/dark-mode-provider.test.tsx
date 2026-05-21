import { describe, it, expect, vi } from 'vitest'
import { render } from '@testing-library/react'
import fs from 'fs'
import path from 'path'
import { ThemeProvider } from 'next-themes'

vi.mock('next-themes', () => ({
  ThemeProvider: vi.fn(({ children }) => (
    <div data-testid="theme-provider">{children}</div>
  )),
  useTheme: () => ({ theme: 'light', setTheme: vi.fn() }),
}))

import App from '@/App'

describe('Dark mode provider', () => {
  beforeEach(() => {
    vi.mocked(ThemeProvider).mockClear()
  })

  it('renders App wrapped in ThemeProvider with defaultTheme="system"', () => {
    render(<App />)
    expect(ThemeProvider).toHaveBeenCalledWith(
      expect.objectContaining({
        attribute: 'class',
        defaultTheme: 'system',
        enableSystem: true,
        disableTransitionOnChange: true,
      }),
      expect.anything()
    )
  })

  it('contains FOUC prevention script in index.html before root div', () => {
    const htmlPath = path.join(process.cwd(), 'index.html')
    const html = fs.readFileSync(htmlPath, 'utf-8')

    expect(html).toContain("var theme = localStorage.getItem('theme')")
    expect(html).toContain("document.documentElement.classList.add('dark')")

    const rootIndex = html.indexOf('<div id="root">')
    const scriptIndex = html.indexOf("localStorage.getItem('theme')")
    expect(rootIndex).toBeGreaterThan(-1)
    expect(scriptIndex).toBeGreaterThan(-1)
    expect(scriptIndex).toBeLessThan(rootIndex)
  })
})
