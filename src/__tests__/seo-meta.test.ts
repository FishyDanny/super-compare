import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';

const indexHtml = fs.readFileSync(
  path.resolve(__dirname, '../../index.html'),
  'utf-8',
);

function getMetaContent(html: string, propertyOrName: string): string | null {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  const meta =
    doc.querySelector(`meta[property="${propertyOrName}"]`) ??
    doc.querySelector(`meta[name="${propertyOrName}"]`);
  return meta?.getAttribute('content') ?? null;
}

function getCanonicalHref(html: string): string | null {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  const link = doc.querySelector('link[rel="canonical"]');
  return link?.getAttribute('href') ?? null;
}

describe('SEO Meta Tags', () => {
  it('should have og:url set to Vercel deployment URL', () => {
    expect(getMetaContent(indexHtml, 'og:url')).toBe(
      'https://super-compare-opal.vercel.app/',
    );
  });

  it('should have a canonical link tag', () => {
    expect(getCanonicalHref(indexHtml)).toBe(
      'https://super-compare-opal.vercel.app/',
    );
  });

  it('should have robots meta set to index, follow', () => {
    expect(getMetaContent(indexHtml, 'robots')).toBe('index, follow');
  });

  it('should have og:image:width set to 1200', () => {
    expect(getMetaContent(indexHtml, 'og:image:width')).toBe('1200');
  });

  it('should have og:image:height set to 630', () => {
    expect(getMetaContent(indexHtml, 'og:image:height')).toBe('630');
  });

  it('should NOT contain retiremate.com.au anywhere', () => {
    expect(indexHtml).not.toContain('retiremate.com.au');
  });

  it('should have og:image set to the SVG URL', () => {
    expect(getMetaContent(indexHtml, 'og:image')).toBe(
      'https://super-compare-opal.vercel.app/og-image.svg',
    );
  });

  it('should have twitter:image set to the SVG URL', () => {
    expect(getMetaContent(indexHtml, 'twitter:image')).toBe(
      'https://super-compare-opal.vercel.app/og-image.svg',
    );
  });

  it('should NOT have og:image commented out', () => {
    expect(indexHtml).not.toContain('<!-- <meta property="og:image"');
  });

  it('should NOT have twitter:image commented out', () => {
    expect(indexHtml).not.toContain('<!-- <meta name="twitter:image"');
  });
});

describe('OG Image SVG', () => {
  it('should have public/og-image.svg file present', () => {
    const svgPath = path.resolve(__dirname, '../../public/og-image.svg');
    expect(fs.existsSync(svgPath)).toBe(true);
  });
});
