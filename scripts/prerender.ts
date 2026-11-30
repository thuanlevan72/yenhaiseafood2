import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { renderAppHtml, buildPageJsonLd } from '../src/entry-server';
import {
  PRODUCTS,
  CATEGORY_PAGES,
  SEO_ARTICLES,
  getProductRoutePath,
  getCategoryRoutePath,
  getArticleRoutePath
} from '../src/lib/store-logic';
import {
  buildPageSeoMeta,
  injectSeoAndSsrIntoHtml,
  buildSitemapXml
} from '../src/lib/seo-meta';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist');

function renderRouteIntoFile(options: {
  template: string;
  routePath: string;
  baseUrl: string;
  outFile: string;
  ga4Id?: string;
  gscToken?: string;
}) {
  const { template, routePath, baseUrl, outFile, ga4Id, gscToken } = options;
  const meta = buildPageSeoMeta(PRODUCTS, routePath);
  const jsonLd = buildPageJsonLd(PRODUCTS, routePath, baseUrl);
  const appHtml = renderAppHtml(PRODUCTS, routePath);
  const html = injectSeoAndSsrIntoHtml({
    template,
    meta,
    baseUrl,
    jsonLd,
    appHtml,
    products: PRODUCTS,
    pathname: routePath,
    ga4Id,
    gscToken
  });

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, html, 'utf-8');

  const normalizedRoute = routePath.replace(/^\/+|\/+$/g, '');
  if (normalizedRoute) {
    const cleanHtmlFile = path.resolve(distDir, `${normalizedRoute}.html`);
    fs.mkdirSync(path.dirname(cleanHtmlFile), { recursive: true });
    fs.writeFileSync(cleanHtmlFile, html, 'utf-8');
  }
}

function prerenderDist() {
  const indexPath = path.resolve(distDir, 'index.html');
  if (!fs.existsSync(indexPath)) {
    console.error('dist/index.html not found, skipping prerender.');
    return;
  }

  const baseUrl = (process.env.APP_URL || 'https://yenhaiseafood.vercel.app').replace(
    /\/$/,
    ''
  );
  const ga4Id = process.env.VITE_GA4_MEASUREMENT_ID || process.env.GA4_MEASUREMENT_ID;
  const gscToken = process.env.VITE_GSC_VERIFICATION || process.env.GSC_VERIFICATION;
  const template = fs.readFileSync(indexPath, 'utf-8');

  // 1. Prerender Root Homepage (/)
  renderRouteIntoFile({
    template,
    routePath: '/',
    baseUrl,
    outFile: indexPath,
    ga4Id,
    gscToken
  });

  // 2. Prerender Category Landing Pages (/danh-muc/<slug>.html & /index.html)
  for (const cat of CATEGORY_PAGES) {
    const routePath = getCategoryRoutePath(cat.id);
    renderRouteIntoFile({
      template,
      routePath,
      baseUrl,
      outFile: path.resolve(distDir, routePath.replace(/^\//, ''), 'index.html'),
      ga4Id,
      gscToken
    });
  }

  // 3. Prerender Articles Hub (/cam-nang.html & /cam-nang/index.html)
  renderRouteIntoFile({
    template,
    routePath: '/cam-nang',
    baseUrl,
    outFile: path.resolve(distDir, 'cam-nang', 'index.html'),
    ga4Id,
    gscToken
  });

  // 4. Prerender Every Guide Article (/cam-nang/<slug>.html & /index.html)
  for (const article of SEO_ARTICLES) {
    const routePath = getArticleRoutePath(article);
    renderRouteIntoFile({
      template,
      routePath,
      baseUrl,
      outFile: path.resolve(distDir, routePath.replace(/^\//, ''), 'index.html'),
      ga4Id,
      gscToken
    });
  }

  // 5. Prerender Dedicated Real-DOM Static HTML Page for Every Product (/san-pham/<slug>.html & /index.html)
  for (const product of PRODUCTS) {
    const routePath = getProductRoutePath(product);
    renderRouteIntoFile({
      template,
      routePath,
      baseUrl,
      outFile: path.resolve(distDir, routePath.replace(/^\//, ''), 'index.html'),
      ga4Id,
      gscToken
    });
  }

  // 5b. Prerender clean 404 page with noindex for unknown routes on static hosts
  const notFoundMeta = buildPageSeoMeta(PRODUCTS, '/san-pham/khong-ton-tai');
  const notFoundJsonLd = buildPageJsonLd(PRODUCTS, '/san-pham/khong-ton-tai', baseUrl);
  const notFoundAppHtml = renderAppHtml(PRODUCTS, '/san-pham/khong-ton-tai');
  const notFoundHtml = injectSeoAndSsrIntoHtml({
    template,
    meta: notFoundMeta,
    baseUrl,
    jsonLd: notFoundJsonLd,
    appHtml: notFoundAppHtml,
    products: PRODUCTS,
    pathname: '/san-pham/khong-ton-tai',
    ga4Id,
    gscToken
  });
  fs.writeFileSync(path.resolve(distDir, '404.html'), notFoundHtml, 'utf-8');

  // 6. Generate static dist/robots.txt for Vercel / static hosting
  const robotsTxt = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    `Sitemap: ${baseUrl}/sitemap.xml`
  ].join('\n');
  fs.writeFileSync(path.resolve(distDir, 'robots.txt'), robotsTxt, 'utf-8');

  // 7. Generate static dist/sitemap.xml containing all 17 routes
  const sitemapXml = buildSitemapXml(PRODUCTS, baseUrl);
  fs.writeFileSync(path.resolve(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');

  const totalCount =
    1 + CATEGORY_PAGES.length + 1 + SEO_ARTICLES.length + PRODUCTS.length;
  console.log(
    `✓ Prerendered static Real-DOM HTML for ${totalCount} routes (/, ${CATEGORY_PAGES.length} categories, /cam-nang + ${SEO_ARTICLES.length} articles, ${PRODUCTS.length} products), JSON-LD, robots.txt, and sitemap.xml into dist/`
  );
}

prerenderDist();
