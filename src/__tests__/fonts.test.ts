import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';

const indexHtmlPath = path.resolve(process.cwd(), 'index.html');

function loadIndexHtml(): string {
  return fs.readFileSync(indexHtmlPath, 'utf-8');
}

describe('Google Fonts', () => {
  const html = loadIndexHtml();

  it('should include a Google Fonts link for Inter', () => {
    expect(html).toContain('fonts.googleapis.com/css2?family=Inter');
  });

  it('should load Inter weights 400, 500, 600, and 700', () => {
    expect(html).toContain('Inter:wght@400;500;600;700');
  });

  it('should use display=swap to prevent FOIT', () => {
    expect(html).toContain('display=swap');
  });

  it('should place the Google Fonts link in the <head>', () => {
    const headMatch = html.match(/<head>.*?<\/head>/s);
    expect(headMatch).toBeTruthy();
    expect(headMatch![0]).toContain('fonts.googleapis.com/css2?family=Inter');
  });

  it('should place the link after the viewport meta and before the title', () => {
    const viewportIndex = html.indexOf('name="viewport"');
    const linkIndex = html.indexOf('fonts.googleapis.com/css2?family=Inter');
    const titleIndex = html.indexOf('<title>');

    expect(viewportIndex).toBeGreaterThan(-1);
    expect(linkIndex).toBeGreaterThan(-1);
    expect(titleIndex).toBeGreaterThan(-1);
    expect(linkIndex).toBeGreaterThan(viewportIndex);
    expect(linkIndex).toBeLessThan(titleIndex);
  });
});

describe('Tailwind fontFamily configuration', () => {
  const configPath = path.resolve(process.cwd(), 'tailwind.config.ts');
  const configContent = fs.readFileSync(configPath, 'utf-8');

  it('should extend fontFamily sans with Inter', () => {
    expect(configContent).toContain("fontFamily");
    expect(configContent).toContain("'Inter'");
  });

  it('should include system-ui fallback', () => {
    expect(configContent).toContain("'system-ui'");
  });

  it('should include ui-sans-serif fallback', () => {
    expect(configContent).toContain("'ui-sans-serif'");
  });

  it('should include generic sans-serif fallback', () => {
    expect(configContent).toContain("'sans-serif'");
  });
});
