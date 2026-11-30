import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PRODUCTS,
  REAL_VIDEOS,
  INITIAL_CART,
  CATEGORY_PAGES,
  SEO_ARTICLES,
  SEO_AUTHOR,
  STORE_PHONE,
  STORE_FACEBOOK_URL,
  STORE_ADDRESS,
  filterAndSortProducts,
  addCartItem,
  updateCartItemQty,
  calculateCartTotals,
  validateVietnamesePhone,
  validateCheckoutForm,
  buildZaloOrderMessage,
  parseAndValidateProductsJson,
  formatProductPrice,
  formatVND,
  resolvePermanentRedirect,
  getCategoryRoutePath,
  getArticleRoutePath,
  getProductRoutePath,
  getProductReviewStats
} from './store-logic';

test('catalog loads all 9 WebP seafood products and 6 real videos with detailed fields, showPrice: false, and empty INITIAL_CART', () => {
  assert.equal(INITIAL_CART.length, 0);
  assert.equal(PRODUCTS.length, 9);
  assert.equal(REAL_VIDEOS.length, 6);
  assert.equal(CATEGORY_PAGES.length, 3);
  assert.equal(SEO_ARTICLES.length, 3);

  const fresh = PRODUCTS.filter((p) => p.category === 'fresh');
  const frozen = PRODUCTS.filter((p) => p.category === 'frozen');
  const dried = PRODUCTS.filter((p) => p.category === 'dried');
  assert.equal(fresh.length, 5);
  assert.equal(frozen.length, 3);
  assert.equal(dried.length, 1);

  for (const product of PRODUCTS) {
    assert.ok(product.image.startsWith('/assets/hai-san/'), `Expected WebP path for ${product.name}`);
    assert.ok(product.image.endsWith('.webp'), `Expected .webp extension for ${product.name}`);
    assert.equal(product.showPrice, false);
    assert.equal(formatProductPrice(product), 'Giá: Liên hệ');
    assert.equal(product.hasDiscount, false);
    assert.ok(product.seoTitle && product.seoTitle.length > 10);
    assert.ok(product.seoAlt && product.seoAlt.length > 10);
    assert.ok(product.origin && product.origin.length > 5);
    assert.ok(product.storageGuide && product.storageGuide.length > 5);
    assert.ok(Array.isArray(product.highlights) && product.highlights.length >= 3);
    assert.ok(Array.isArray(product.bestDishes) && product.bestDishes.length >= 3);

    const verifiedStats = getProductReviewStats(product.id);
    assert.equal(product.rating, verifiedStats.rating);
    assert.equal(product.reviewsCount, verifiedStats.reviewsCount);
  }

  for (const video of REAL_VIDEOS) {
    assert.ok(video.videoUrl.startsWith('/assets/aistudio/'));
    assert.ok(video.videoUrl.endsWith('.mp4'));
    assert.ok(video.thumbnailUrl.startsWith('/assets/hai-san/'));
    assert.ok(video.thumbnailUrl.endsWith('.webp'));
  }
});

test('formatVND and formatProductPrice hide numeric prices unless explicitly enabled', () => {
  assert.equal(formatVND(320000), 'Giá: Liên hệ');
  assert.equal(formatVND(0), 'Giá: Liên hệ');
  assert.equal(formatVND(320000, true), '320.000₫');
  assert.equal(
    formatProductPrice({ price: 320000, showPrice: false, priceText: 'Giá: Liên hệ' }),
    'Giá: Liên hệ'
  );
  assert.equal(
    formatProductPrice({ price: 320000, showPrice: true }),
    '320.000₫'
  );
});

test('parseAndValidateProductsJson validates JSON and defaults to Giá: Liên hệ', () => {
  const validJson = JSON.stringify([
    {
      id: 10,
      name: 'Nõn Tôm Biển Hấp Bóc Sẵn',
      category: 'frozen',
      price: 0,
      showPrice: false,
      unit: '/ khay 500g',
      image: '/assets/hai-san/non-tom-bien-hap-boc-san.webp',
      videoUrl: '/assets/aistudio/1794900489030_2584028512014311615_2584028512014311615_e49d681d.mp4'
    }
  ]);
  const res = parseAndValidateProductsJson(validJson);
  assert.equal(res.valid, true);
  assert.equal(res.products?.length, 1);
  assert.equal(res.products?.[0].name, 'Nõn Tôm Biển Hấp Bóc Sẵn');
  assert.equal(res.products?.[0].showPrice, false);
  assert.equal(res.products?.[0].priceText, 'Giá: Liên hệ');
  assert.equal(res.products?.[0].reviewsCount, 0);
  assert.equal(res.products?.[0].rating, 0);
  assert.ok(res.products?.[0].videoUrl?.endsWith('.mp4'));

  const invalidRes = parseAndValidateProductsJson('{"not": "an array"}');
  assert.equal(invalidRes.valid, false);
  assert.ok(invalidRes.error);
});

test('store contact constants match Thôn Trường Phúc, Xã Hoằng Tiến, Huyện Hoằng Hóa, Tỉnh Thanh Hóa, 0356136859, Facebook URL, and Google Maps embed URL', async () => {
  const { STORE_MAP_EMBED_URL, STORE_LANDMARK } = await import('./store-logic');
  assert.equal(STORE_PHONE, '0356136859');
  assert.equal(STORE_FACEBOOK_URL, 'https://web.facebook.com/hai.yen.tran.314077');
  assert.equal(
    STORE_ADDRESS,
    'Thôn Trường Phúc, Xã Hoằng Tiến, Huyện Hoằng Hóa, Tỉnh Thanh Hóa'
  );
  assert.ok(STORE_LANDMARK.includes('Trường Tiểu học xã Hoằng Trường'));
  assert.ok(
    STORE_MAP_EMBED_URL.startsWith('https://www.google.com/maps/embed?pb=')
  );
});

test('filterAndSortProducts filters by category and accent-insensitive Vietnamese search query', async () => {
  const { normalizeVietnameseText, getSearchSuggestions } = await import('./store-logic');
  assert.equal(normalizeVietnameseText('Đồ Khô Bề Bề'), 'do kho be be');

  const freshOnly = filterAndSortProducts(PRODUCTS, {
    category: 'fresh',
    searchQuery: '',
    sortBy: 'featured'
  });
  assert.equal(freshOnly.length, 5);

  const accentlessSquid = filterAndSortProducts(PRODUCTS, {
    category: 'all',
    searchQuery: 'muc ong',
    sortBy: 'featured'
  });
  assert.ok(accentlessSquid.some((p) => p.id === 1));

  const accentlessBebe = filterAndSortProducts(PRODUCTS, {
    category: 'all',
    searchQuery: 'be be',
    sortBy: 'featured'
  });
  assert.equal(accentlessBebe.length, 3);
  assert.ok(accentlessBebe.every((p) => p.name.toLowerCase().includes('bề bề')));

  const accentlessDried = filterAndSortProducts(PRODUCTS, {
    category: 'all',
    searchQuery: 'do kho',
    sortBy: 'featured'
  });
  assert.ok(accentlessDried.some((p) => p.category === 'dried'));

  const suggestions = getSearchSuggestions(PRODUCTS, 'non tom');
  assert.ok(suggestions.length >= 1);
  assert.ok(suggestions[0].name.toLowerCase().includes('nõn tôm'));
});

test('resolvePermanentRedirect enforces 301 redirects for trailing slashes, uppercase URLs, and legacy routes', () => {
  assert.equal(
    resolvePermanentRedirect('/product/muc-ong-bien-tuoi-cap-dong-size-lon'),
    '/san-pham/muc-ong-bien-tuoi-cap-dong-size-lon'
  );
  assert.equal(
    resolvePermanentRedirect('/products/be-be-tom-tit-boc-non-full-trung/'),
    '/san-pham/be-be-tom-tit-boc-non-full-trung'
  );
  assert.equal(
    resolvePermanentRedirect('/hai-san/ca-thu-phan-tuoi-cat-khoanh-giua'),
    '/san-pham/ca-thu-phan-tuoi-cat-khoanh-giua'
  );
  assert.equal(resolvePermanentRedirect('/danh-muc/all'), '/');
  assert.equal(resolvePermanentRedirect('/blog/'), '/cam-nang');
  assert.equal(resolvePermanentRedirect('/tin-tuc'), '/cam-nang');
  assert.equal(
    resolvePermanentRedirect('/San-Pham/Muc-Ong-Bien-Tuoi-Cap-Dong-Size-Lon/'),
    '/san-pham/muc-ong-bien-tuoi-cap-dong-size-lon'
  );
  assert.equal(resolvePermanentRedirect('/cam-nang/?utm=zalo'), '/cam-nang?utm=zalo');
  assert.equal(resolvePermanentRedirect('/'), null);
  assert.equal(resolvePermanentRedirect('/cam-nang'), null);
  assert.equal(resolvePermanentRedirect('/assets/hai-san/muc-ong-bien-tuoi-hoang-tien.webp'), null);
  assert.equal(resolvePermanentRedirect('/api/products'), null);
});

test('cart calculations, phone validation, and Zalo order summary', () => {
  const initialTotals = calculateCartTotals(INITIAL_CART);
  assert.equal(initialTotals.totalItems, 0);

  const added = addCartItem(INITIAL_CART, {
    productId: 4,
    name: PRODUCTS[3].name,
    price: 0,
    img: PRODUCTS[3].image,
    unit: PRODUCTS[3].unit
  });
  assert.equal(added.length, 1);
  assert.equal(calculateCartTotals(added).totalItems, 1);

  const updated = updateCartItemQty(added, added[0].id, 2);
  assert.equal(calculateCartTotals(updated).totalItems, 3);

  assert.equal(validateVietnamesePhone('0356.136.859'), true);
  assert.equal(validateVietnamesePhone('123'), false);

  const validResult = validateCheckoutForm({
    fullName: 'Trần Hải Yến',
    phone: '0356136859',
    address: 'Thôn Trường Phúc, Xã Hoằng Tiến, Huyện Hoằng Hóa, Tỉnh Thanh Hóa',
    deliverySlot: 'Giao nhanh',
    paymentMethod: 'cod'
  });
  assert.equal(validResult.valid, true);

  const msg = buildZaloOrderMessage(added, {
    fullName: 'Anh Minh',
    phone: '0356136859',
    address: 'Thôn Trường Phúc, Xã Hoằng Tiến, Huyện Hoằng Hóa, Tỉnh Thanh Hóa'
  });
  assert.ok(msg.includes('Bề Bề'));
  assert.ok(msg.includes('Giá: Liên hệ'));
  assert.ok(msg.includes('0356.136.859'));
});

test('All 17 routes enforce strict SEO meta lengths, single <h1>, sequential headings, clean JSON-LD (no price:0, no fake counts, deduplicated Store.image, $$ priceRange, non-embed hasMap), zero hreflang for single-language site, single preload, and zero Microdata', async () => {
  const fs = await import('node:fs');
  const path = await import('node:path');
  const { CUSTOMER_REVIEWS, HERO_BG_IMAGE } = await import('./store-logic');
  const { buildPageSeoMeta, buildSitemapXml, injectSeoAndSsrIntoHtml } =
    await import('./seo-meta');
  const { renderAppHtml, buildPageJsonLd } = await import('../entry-server');

  const indexHtmlTemplate = fs.readFileSync(
    path.resolve(process.cwd(), 'index.html'),
    'utf-8'
  );

  const allRoutes: string[] = [
    '/',
    ...CATEGORY_PAGES.map((c) => getCategoryRoutePath(c.id)),
    '/cam-nang',
    ...SEO_ARTICLES.map((a) => getArticleRoutePath(a)),
    ...PRODUCTS.map((p) => getProductRoutePath(p))
  ];
  assert.equal(allRoutes.length, 17);

  for (const route of allRoutes) {
    const meta = buildPageSeoMeta(PRODUCTS, route);
    assert.ok(
      meta.title.length >= 45 && meta.title.length <= 60,
      `Title length out of 45-60 range (${meta.title.length}) for ${route}: "${meta.title}"`
    );
    assert.ok(
      meta.description.length >= 140 && meta.description.length <= 160,
      `Description length out of 140-160 range (${meta.description.length}) for ${route}: "${meta.description}"`
    );
    assert.ok(meta.robots.includes('index'));
    assert.equal(meta.canonicalPath, route);

    const html = renderAppHtml(PRODUCTS, route);
    const h1Matches = html.match(/<h1[\s>]/g) || [];
    assert.equal(
      h1Matches.length,
      1,
      `Expected strictly 1 <h1> on route ${route}, found ${h1Matches.length}`
    );

    // Zero duplicate Microdata attributes
    assert.equal(
      /item(?:Scope|Type|Prop|scope|type|prop)\s*=/i.test(html),
      false,
      `Found residual Microdata attribute on ${route}`
    );

    // Zero React-hoisted image preloads inside #root
    assert.equal(
      /<link[^>]*rel=["']preload["'][^>]*>/i.test(html),
      false,
      `Found residual <link rel="preload"> inside #root on ${route}`
    );

    // Heading hierarchy check (no skipped levels like h1 -> h3 or h4+)
    const headingLevels = Array.from(html.matchAll(/<h([1-6])[\s>]/gi)).map((m) =>
      Number(m[1])
    );
    assert.equal(headingLevels[0], 1, `First heading on ${route} must be h1`);
    for (let i = 1; i < headingLevels.length; i++) {
      assert.ok(
        headingLevels[i] <= headingLevels[i - 1] + 1,
        `Heading level skipped from h${headingLevels[i - 1]} to h${headingLevels[i]} on ${route}`
      );
    }

    const jsonLdRaw = buildPageJsonLd(
      PRODUCTS,
      route,
      'https://yenhaiseafood.vercel.app'
    );
    assert.equal(
      /"price":\s*"0"/.test(jsonLdRaw),
      false,
      `Found price: "0" in JSON-LD on ${route}`
    );
    assert.equal(
      jsonLdRaw.includes('1392'),
      false,
      `Found unverified reviewCount 1392 in JSON-LD on ${route}`
    );

    const jsonLd = JSON.parse(jsonLdRaw);
    assert.ok(Array.isArray(jsonLd['@graph']));
    assert.ok(
      jsonLd['@graph'].some((n: { '@type': string }) => n['@type'] === 'WebSite'),
      `Missing WebSite schema on ${route}`
    );

    const fullHtml = injectSeoAndSsrIntoHtml({
      template: indexHtmlTemplate,
      meta,
      baseUrl: 'https://yenhaiseafood.vercel.app',
      jsonLd: jsonLdRaw,
      appHtml: html,
      products: PRODUCTS,
      pathname: route
    });
    assert.equal(
      /<meta[^>]+name=["'](?:keywords|geo\.[^"']+|ICBM)["']/i.test(fullHtml),
      false,
      `Found deprecated keywords or geo meta tag on ${route}`
    );
    const expectedCanonical = `https://yenhaiseafood.vercel.app${route}`;
    assert.ok(
      fullHtml.includes(`<link rel="canonical" href="${expectedCanonical}" />`),
      `Missing matching canonical link on ${route}`
    );
    assert.equal(
      /<link[^>]*hreflang=/i.test(fullHtml),
      false,
      `Found unnecessary hreflang link on single-language route ${route}`
    );
    const preloadLinks = fullHtml.match(/<link[^>]+rel=["']preload["'][^>]*>/gi) || [];
    assert.equal(
      preloadLinks.length,
      1,
      `Expected strictly 1 preload link in document on ${route}, found ${preloadLinks.length}`
    );
    assert.ok(
      preloadLinks[0].includes(`href="${meta.ogImage}"`),
      `Expected preload link on ${route} to target ${meta.ogImage}, got ${preloadLinks[0]}`
    );
  }

  // Verify Homepage Store schema specifics
  const homeSchema = JSON.parse(
    buildPageJsonLd(PRODUCTS, '/', 'https://yenhaiseafood.vercel.app')
  );
  const storeNode = homeSchema['@graph'].find(
    (n: { '@type': string }) => n['@type'] === 'Store'
  );
  assert.ok(storeNode);
  assert.equal(storeNode.priceRange, '$$');
  assert.equal(storeNode.hasMap.includes('/maps/embed'), false);
  assert.ok(storeNode.hasMap.startsWith('https://www.google.com/maps/search/'));
  assert.equal(new Set(storeNode.image).size, storeNode.image.length);
  assert.ok(storeNode.image.includes(`https://yenhaiseafood.vercel.app${HERO_BG_IMAGE}`));
  assert.equal(storeNode.aggregateRating.reviewCount, String(CUSTOMER_REVIEWS.length));
  assert.equal(storeNode.review.length, CUSTOMER_REVIEWS.length);

  // Verify category schema
  const catSchema = JSON.parse(
    buildPageJsonLd(
      PRODUCTS,
      '/danh-muc/hai-san-tuoi-song',
      'https://yenhaiseafood.vercel.app'
    )
  );
  assert.ok(
    catSchema['@graph'].some((n: { '@type': string }) => n['@type'] === 'CollectionPage')
  );

  // Verify article E-E-A-T & schema
  const artPath = getArticleRoutePath(SEO_ARTICLES[0]);
  const artHtml = renderAppHtml(PRODUCTS, artPath);
  assert.ok(artHtml.includes(SEO_AUTHOR.name));
  const artSchema = JSON.parse(
    buildPageJsonLd(PRODUCTS, artPath, 'https://yenhaiseafood.vercel.app')
  );
  assert.ok(
    artSchema['@graph'].some((n: { '@type': string }) => n['@type'] === 'Article')
  );

  // Verify GA4 + GSC injection into <!--seo-tracking-->
  const metaHome = buildPageSeoMeta(PRODUCTS, '/');
  const injectedWithTracking = injectSeoAndSsrIntoHtml({
    template: indexHtmlTemplate,
    meta: metaHome,
    baseUrl: 'https://yenhaiseafood.vercel.app',
    jsonLd: '{}',
    appHtml: '<main><h1>Test</h1></main>',
    products: PRODUCTS,
    pathname: '/',
    ga4Id: 'G-TEST123456',
    gscToken: 'verify-token-abc'
  });
  assert.ok(injectedWithTracking.includes('gtag/js?id=G-TEST123456'));
  assert.ok(
    injectedWithTracking.includes('name="google-site-verification" content="verify-token-abc"')
  );

  // Verify all 17 routes in sitemap.xml
  const sitemap = buildSitemapXml(PRODUCTS, 'https://yenhaiseafood.vercel.app');
  for (const route of allRoutes) {
    assert.ok(
      sitemap.includes(`<loc>https://yenhaiseafood.vercel.app${route}</loc>`),
      `Missing ${route} in sitemap.xml`
    );
  }
});
