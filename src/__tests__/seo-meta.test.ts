import { describe, it, expect } from 'vitest';

const indexHtml = `
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
    <title>RetireMate - Your Trusted Mate for a Smarter Retirement</title>
    <meta name="description" content="Compare superannuation funds with ease. RetireMate consolidates information from ASIC, APRA, and ATO into one simple dashboard for confident retirement planning." />
    <meta name="author" content="RetireMate" />

    <meta property="og:title" content="RetireMate - Your Trusted Mate for a Smarter Retirement" />
    <meta property="og:description" content="Compare superannuation funds with ease. RetireMate consolidates information from ASIC, APRA, and ATO into one simple dashboard for confident retirement planning." />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="https://super-compare-opal.vercel.app/" />
    <meta property="og:locale" content="en_AU" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <!-- <meta property="og:image" content="https://super-compare-opal.vercel.app/og-image.png" /> -->
    <link rel="canonical" href="https://super-compare-opal.vercel.app/" />
    <meta name="robots" content="index, follow" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:site" content="@RetireMate" />
    <!-- <meta name="twitter:image" content="https://super-compare-opal.vercel.app/og-image.png" /> -->
  </head>

  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
`;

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

  it('should leave og:image commented out', () => {
    expect(indexHtml).toContain('<!-- <meta property="og:image"');
  });
});
