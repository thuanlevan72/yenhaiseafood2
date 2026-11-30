import {
  Product,
  PRODUCTS,
  CATEGORY_PAGES,
  SEO_ARTICLES,
  SEO_AUTHOR,
  STORE_ADDRESS,
  STORE_PHONE_DISPLAY,
  HERO_BG_IMAGE,
  extractSlugFromPathname,
  findProductBySlug,
  getProductRoutePath,
  getProductSlug,
  extractCategorySlugFromPathname,
  findCategoryBySlug,
  getCategoryRoutePath,
  isArticlesHubPath,
  extractArticleSlugFromPathname,
  findArticleBySlug,
  getArticleRoutePath
} from './store-logic';

export interface PageSeoMeta {
  title: string;
  description: string;
  keywords: string;
  canonicalPath: string;
  ogType: 'website' | 'product' | 'article';
  ogImage: string;
  ogImageAlt: string;
  robots: string;
}

function clampOnWordBoundary(text: string, maxLen: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen);
  const lastSpace = sliced.lastIndexOf(' ');
  const trimmed = lastSpace >= Math.floor(maxLen * 0.65) ? sliced.slice(0, lastSpace) : sliced;
  return trimmed.replace(/[,.;:\-–—\s]+$/g, '');
}

function fitTitleLength(primary: string, brandSuffix = ' | Hải Sản Yến Hải'): string {
  const cleanPrimary = primary.replace(/\s+/g, ' ').trim();
  if (cleanPrimary.length >= 48 && cleanPrimary.length <= 60) {
    return cleanPrimary;
  }
  const combined = `${cleanPrimary}${brandSuffix}`;
  if (combined.length <= 60 && combined.length >= 45) {
    return combined;
  }
  if (combined.length > 60) {
    const shortBrand = ' | Yến Hải';
    const maxPrimaryWithFull = 60 - brandSuffix.length;
    if (cleanPrimary.length <= maxPrimaryWithFull + 12) {
      const cut = clampOnWordBoundary(cleanPrimary, maxPrimaryWithFull);
      const res = `${cut}${brandSuffix}`;
      if (res.length >= 45 && res.length <= 60) return res;
    }
    const maxPrimaryWithShort = 60 - shortBrand.length;
    const cutShort = clampOnWordBoundary(cleanPrimary, maxPrimaryWithShort);
    return `${cutShort}${shortBrand}`;
  }
  const extended = `${cleanPrimary} — Hải Sản Yến Hải Hoằng Tiến`;
  if (extended.length <= 60) return extended;
  return clampOnWordBoundary(`${cleanPrimary}${brandSuffix}`, 60);
}

function fitDescriptionLength(lead: string, cta: string): string {
  const cleanLead = lead.replace(/\s+/g, ' ').trim().replace(/[.]+$/, '');
  const cleanCta = cta.replace(/\s+/g, ' ').trim();
  const full = `${cleanLead}. ${cleanCta}`;
  if (full.length >= 145 && full.length <= 160) {
    return full;
  }
  if (full.length > 160) {
    const reserve = cleanCta.length + 2;
    const allowedLead = Math.max(45, 160 - reserve);
    const trimmedLead = clampOnWordBoundary(cleanLead, allowedLead);
    const candidate = `${trimmedLead}. ${cleanCta}`;
    if (candidate.length <= 160) return candidate;
    return `${clampOnWordBoundary(cleanLead, Math.max(30, 159 - reserve))}. ${cleanCta}`.slice(0, 160);
  }
  const padded = `${cleanLead} tại Vựa Yến Hải Hoằng Tiến, Thanh Hóa. ${cleanCta}`;
  if (padded.length <= 160) return padded;
  return clampOnWordBoundary(padded, 159) + '.';
}

const CATEGORY_SEO_META: Record<string, { title: string; description: string; keywords: string }> = {
  'hai-san-tuoi-song': {
    title: 'Hải Sản Tươi Sống Hoằng Tiến — Ghe Sáng | Yến Hải',
    description:
      'Mua mực ống tươi, cá thu phấn khoanh giữa, bạch tuộc, tôm biển ghe Hoằng Tiến cập bến sáng sớm. Bao ăn 1 đổi 1 tận nơi, liên hệ Zalo 0356.136.859.',
    keywords:
      'hải sản tươi sống Hoằng Tiến, mực ống biển tươi, cá thu phấn cắt khoanh giữa, bạch tuộc tươi, tôm biển tươi, Hải Sản Yến Hải'
  },
  'hai-san-dong-lanh': {
    title: 'Bề Bề Nõn Full Trứng & Nõn Tôm VIP — Hải Sản Yến Hải',
    description:
      'Bề bề bóc nõn full trứng, nõn tôm biển hấp bóc sẵn đóng khay 500g cấp đông sâu -18°C từ Hải Sản Yến Hải Hoằng Tiến. Bao ăn 1 đổi 1, gọi 0356.136.859.',
    keywords:
      'bề bề bóc nõn full trứng, nõn tôm biển bóc sẵn, bề bề nõn đóng khay VIP 500g, hải sản đông lạnh Hoằng Tiến, Hải Sản Yến Hải'
  },
  'hai-san-kho': {
    title: 'Cá Khô Rút Xương Phơi Nắng Hoằng Tiến | Hải Sản Yến Hải',
    description:
      'Cá khô rút xương phơi nắng tự nhiên tại Hoằng Tiến - Thanh Hóa, đóng túi hút chân không 500g không chất bảo quản làm quà biếu. Đặt ngay: 0356.136.859.',
    keywords:
      'cá khô rút xương phơi nắng, hải sản khô Hoằng Tiến Thanh Hóa, đặc sản quà biếu Thanh Hóa, Hải Sản Yến Hải'
  }
};

const ARTICLE_SEO_META: Record<string, { title: string; description: string; keywords: string }> = {
  'cach-chon-muc-ong-bien-tuoi-ngon-khong-ngam-nuoc': {
    title: 'Cách Chọn Mực Ống Biển Tươi Không Ngâm Nước | Yến Hải',
    description:
      '5 dấu hiệu nhận biết mực ống câu tươi Hoằng Tiến qua da mi nơ, mắt mực và độ hao khi hấp dưới 12%. Tư vấn đặt mực tươi ghe sáng: 0356.136.859.',
    keywords:
      'cách chọn mực ống tươi, phân biệt mực ngâm nước, mực ống biển Hoằng Tiến, Hải Sản Yến Hải'
  },
  'phan-biet-be-be-non-full-trung-va-be-be-thit-loai-1': {
    title: 'Phân Biệt Bề Bề Nõn Full Trứng & Nõn Thịt | Yến Hải',
    description:
      'So sánh bề bề nõn full trứng béo gạch và bề bề nõn thịt khay VIP 500g (3.5kg sống bóc 1kg nõn) tại Hải Sản Yến Hải Hoằng Tiến. Gọi: 0356.136.859.',
    keywords:
      'phân biệt bề bề nõn full trứng, bề bề nõn thịt size đại, bề bề tôm tít Hoằng Tiến, Hải Sản Yến Hải'
  },
  'cach-bao-quan-va-gui-hai-san-di-xa-giu-tron-vi-ngot': {
    title: 'Cách Bảo Quản & Gửi Hải Sản Đi Xa Ngon | Yến Hải',
    description:
      'Quy trình đóng khay hút chân không ủ đá thùng xốp gửi xe Hà Nội và mẹo rã đông hải sản trong 10–15 phút giữ trọn 99% vị ngọt. Hotline 0356.136.859.',
    keywords:
      'cách bảo quản hải sản cấp đông, cách rã đông bề bề nõn tôm, gửi hải sản Hoằng Tiến đi Hà Nội, Hải Sản Yến Hải'
  }
};

export function buildPageSeoMeta(
  products: Product[] = PRODUCTS,
  pathname = '/'
): PageSeoMeta {
  // 1. Product Detail Route: /san-pham/<slug>
  const productSlug = extractSlugFromPathname(pathname);
  if (productSlug !== null) {
    const product = findProductBySlug(products, productSlug);
    if (product) {
      const catLabel =
        product.category === 'fresh'
          ? 'Hải Sản Tươi Sống'
          : product.category === 'frozen'
          ? 'Hải Sản Đông Lạnh VIP'
          : 'Hải Sản Khô Phơi Nắng';

      const cleanTitle = fitTitleLength(product.name);
      const cleanDesc = fitDescriptionLength(
        `${product.name} (${product.subtitle}) tại Vựa Yến Hải Hoằng Tiến`,
        `Bao ăn 1 đổi 1, giao toàn quốc. Giá liên hệ Zalo ${STORE_PHONE_DISPLAY}.`
      );

      return {
        title: cleanTitle,
        description: cleanDesc,
        keywords: `${product.name}, ${product.mobileName}, ${catLabel}, Hải Sản Yến Hải, ${STORE_ADDRESS}, ${
          product.bestDishes ? product.bestDishes.join(', ') : ''
        }`,
        canonicalPath: getProductRoutePath(product),
        ogType: 'product',
        ogImage: product.image,
        ogImageAlt: product.seoAlt || product.name,
        robots:
          'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
      };
    }

    return {
      title: 'Không tìm thấy sản phẩm hải sản | Hải Sản Yến Hải',
      description: `Mặt hàng đang được cập nhật tại Vựa Hải Sản Yến Hải Hoằng Tiến, Thanh Hóa. Xem bảng hàng tươi mới về trong ngày hoặc gọi ngay ${STORE_PHONE_DISPLAY}.`,
      keywords: 'Hải Sản Yến Hải, Hoằng Tiến, Hoằng Hóa, Thanh Hóa',
      canonicalPath: '/',
      ogType: 'website',
      ogImage: HERO_BG_IMAGE,
      ogImageAlt: 'Vựa Hải Sản Yến Hải Xã Hoằng Tiến Tỉnh Thanh Hóa',
      robots: 'noindex, follow'
    };
  }

  // 2. Category Landing Route: /danh-muc/<slug>
  const catSlug = extractCategorySlugFromPathname(pathname);
  if (catSlug !== null) {
    const category = findCategoryBySlug(catSlug);
    if (category) {
      const preset = CATEGORY_SEO_META[category.slug];
      return {
        title: preset?.title || fitTitleLength(category.name),
        description:
          preset?.description ||
          fitDescriptionLength(
            category.introSummary,
            `Bao ăn 1 đổi 1, liên hệ Zalo ${STORE_PHONE_DISPLAY}.`
          ),
        keywords:
          preset?.keywords ||
          `${category.name}, Hải Sản Yến Hải, ${STORE_ADDRESS}`,
        canonicalPath: getCategoryRoutePath(category.id),
        ogType: 'website',
        ogImage: category.featuredImage,
        ogImageAlt: `${category.name} tại Hải Sản Yến Hải Hoằng Tiến Thanh Hóa`,
        robots:
          'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
      };
    }

    return {
      title: 'Không tìm thấy danh mục hải sản | Hải Sản Yến Hải',
      description: `Danh mục không tồn tại tại Hải Sản Yến Hải Hoằng Tiến, Thanh Hóa. Mời bạn xem 3 nhóm hải sản tươi sống, đông lạnh và đồ khô qua Zalo ${STORE_PHONE_DISPLAY}.`,
      keywords: 'Hải Sản Yến Hải, Hoằng Tiến, Thanh Hóa',
      canonicalPath: '/',
      ogType: 'website',
      ogImage: HERO_BG_IMAGE,
      ogImageAlt: 'Vựa Hải Sản Yến Hải Hoằng Tiến Thanh Hóa',
      robots: 'noindex, follow'
    };
  }

  // 3. Articles Hub Route: /cam-nang
  if (isArticlesHubPath(pathname)) {
    return {
      title: 'Cẩm Nang Chọn & Bảo Quản Hải Sản Biển | Hải Sản Yến Hải',
      description: `Kinh nghiệm chọn mực ống tươi không ngâm nước, phân biệt bề bề nõn full trứng và cách gửi hải sản đi xa giữ trọn vị ngọt từ Vựa Yến Hải ${STORE_PHONE_DISPLAY}.`,
      keywords:
        'cẩm nang hải sản, cách chọn mực ống tươi, phân biệt bề bề nõn trứng, bảo quản hải sản đi xa, Hải Sản Yến Hải Hoằng Tiến',
      canonicalPath: '/cam-nang',
      ogType: 'website',
      ogImage: HERO_BG_IMAGE,
      ogImageAlt: 'Cẩm nang chọn mua và bảo quản hải sản biển Hoằng Tiến - Hải Sản Yến Hải',
      robots:
        'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    };
  }

  // 4. Article Detail Route: /cam-nang/<slug>
  const articleSlug = extractArticleSlugFromPathname(pathname);
  if (articleSlug !== null) {
    const article = findArticleBySlug(articleSlug);
    if (article) {
      const preset = ARTICLE_SEO_META[article.slug];
      return {
        title: preset?.title || fitTitleLength(article.title),
        description:
          preset?.description ||
          fitDescriptionLength(
            article.excerpt,
            `Chia sẻ bởi ${SEO_AUTHOR.name}, gọi ${STORE_PHONE_DISPLAY}.`
          ),
        keywords:
          preset?.keywords ||
          `${article.title}, cẩm nang hải sản, Hải Sản Yến Hải, ${STORE_ADDRESS}`,
        canonicalPath: getArticleRoutePath(article),
        ogType: 'article',
        ogImage: article.image,
        ogImageAlt: article.imageAlt,
        robots:
          'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
      };
    }

    return {
      title: 'Không tìm thấy bài viết cẩm nang | Hải Sản Yến Hải',
      description: `Bài viết không tồn tại tại Cẩm nang Hải Sản Yến Hải Hoằng Tiến. Đọc các hướng dẫn chọn mực tươi và bề bề nõn hoặc gọi ngay ${STORE_PHONE_DISPLAY}.`,
      keywords: 'Cẩm nang hải sản, Hải Sản Yến Hải, Hoằng Tiến',
      canonicalPath: '/cam-nang',
      ogType: 'website',
      ogImage: HERO_BG_IMAGE,
      ogImageAlt: 'Cẩm nang Hải Sản Yến Hải',
      robots: 'noindex, follow'
    };
  }

  // 5. Root Storefront Homepage: /
  return {
    title: 'Hải Sản Yến Hải — Vựa Tươi Sống & Đông Lạnh Hoằng Tiến',
    description: `Vựa Hải Sản Yến Hải Hoằng Tiến, Thanh Hóa: Mực ống tươi, bề bề nõn full trứng, nõn tôm, cá thu khoanh giữa. Bao ăn 1 đổi 1, gọi ngay Zalo ${STORE_PHONE_DISPLAY}.`,
    keywords:
      'Hải Sản Yến Hải, hải sản Hoằng Tiến Hoằng Hóa Thanh Hóa, Thôn Trường Phúc Xã Hoằng Tiến, Trường Tiểu học Hoằng Trường, hải sản Hải Tiến, bề bề bóc nõn full trứng, nõn tôm biển bóc sẵn, tôm biển tươi, mực ống biển tươi, cá thu phấn cắt khoanh giữa, bạch tuộc biển tươi, cá khô rút xương 1 nắng',
    canonicalPath: '/',
    ogType: 'website',
    ogImage: HERO_BG_IMAGE,
    ogImageAlt:
      'Mực ống biển tươi và hải sản loại 1 tại Vựa Hải Sản Yến Hải Xã Hoằng Tiến Tỉnh Thanh Hóa',
    robots:
      'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
  };
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function buildTrackingHeadTags(options?: {
  ga4Id?: string;
  gscToken?: string;
}): string {
  const tags: string[] = [];
  const gscToken = (options?.gscToken || '').trim();
  const ga4Id = (options?.ga4Id || '').trim();

  if (gscToken) {
    tags.push(
      `<meta name="google-site-verification" content="${escapeHtmlAttr(gscToken)}" />`
    );
  }

  if (ga4Id && /^G-[A-Z0-9]+$/i.test(ga4Id)) {
    tags.push(
      `<script async src="https://www.googletagmanager.com/gtag/js?id=${escapeHtmlAttr(
        ga4Id
      )}"></script>`,
      `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config',${JSON.stringify(
        ga4Id
      )});</script>`
    );
  }

  return tags.join('\n    ');
}

export function injectSeoAndSsrIntoHtml(options: {
  template: string;
  meta: PageSeoMeta;
  baseUrl: string;
  jsonLd: string;
  appHtml: string;
  products: Product[];
  pathname: string;
  ga4Id?: string;
  gscToken?: string;
}): string {
  const { template, meta, jsonLd, appHtml, products, pathname, ga4Id, gscToken } =
    options;
  const cleanBase = options.baseUrl.replace(/\/$/, '');
  const fullCanonicalUrl = cleanBase
    ? `${cleanBase}${meta.canonicalPath}`
    : meta.canonicalPath;
  const fullOgImage = cleanBase
    ? `${cleanBase}${meta.ogImage}`
    : meta.ogImage;

  const initialDataScript = `<script>window.__INITIAL_PATH__ = ${JSON.stringify(
    pathname || '/'
  ).replace(/</g, '\\u003c')};window.__INITIAL_PRODUCTS__ = ${JSON.stringify(
    products
  ).replace(/</g, '\\u003c')};</script>`;

  const trackingHtml = buildTrackingHeadTags({ ga4Id, gscToken });

  let html = template;

  html = html.replace(
    /<title>[\s\S]*?<\/title>/,
    `<title>${escapeHtmlAttr(meta.title)}</title>`
  );
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${escapeHtmlAttr(meta.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="keywords"[\s\S]*?\/>/,
    `<meta name="keywords" content="${escapeHtmlAttr(meta.keywords)}" />`
  );
  html = html.replace(
    /<meta\s+name="robots"[\s\S]*?\/>/,
    `<meta name="robots" content="${escapeHtmlAttr(meta.robots)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"[\s\S]*?\/>/,
    `<meta property="og:type" content="${escapeHtmlAttr(meta.ogType)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"[\s\S]*?\/>/,
    `<meta property="og:url" content="${escapeHtmlAttr(fullCanonicalUrl)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"[\s\S]*?\/>/,
    `<link rel="canonical" href="${escapeHtmlAttr(fullCanonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/,
    `<meta property="og:title" content="${escapeHtmlAttr(meta.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${escapeHtmlAttr(meta.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"[\s\S]*?\/>/,
    `<meta property="og:image" content="${escapeHtmlAttr(fullOgImage)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image:alt"[\s\S]*?\/>/,
    `<meta property="og:image:alt" content="${escapeHtmlAttr(meta.ogImageAlt)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/,
    `<meta name="twitter:title" content="${escapeHtmlAttr(meta.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${escapeHtmlAttr(meta.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"[\s\S]*?\/>/,
    `<meta name="twitter:image" content="${escapeHtmlAttr(fullOgImage)}" />`
  );
  html = html.replace(
    /<!--seo-tracking-->/,
    trackingHtml ? `${trackingHtml}` : ''
  );
  html = html.replace(
    /<script id="schema-jsonld" type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script id="schema-jsonld" type="application/ld+json">${jsonLd}</script>`
  );
  html = html.replace(
    /<div id="root">[\s\S]*?<\/div>\s*<!--ssr-end-->/,
    `<div id="root">${appHtml}</div><!--ssr-end-->${initialDataScript}`
  );

  return html;
}

export function buildSitemapXml(
  products: Product[] = PRODUCTS,
  appUrl = 'https://yenhaiseafood.vercel.app'
): string {
  const baseUrl = appUrl.replace(/\/$/, '');
  const lastMod = '2026-11-29';

  const homeImages = products
    .map(
      (p) => `
    <image:image>
      <image:loc>${escapeXml(`${baseUrl}${p.image}`)}</image:loc>
      <image:title>${escapeXml(p.seoTitle || p.name)}</image:title>
      <image:caption>${escapeXml(p.seoAlt || p.description)}</image:caption>
    </image:image>`
    )
    .join('');

  const categoryUrls = CATEGORY_PAGES.map((cat) => {
    const url = `${baseUrl}${getCategoryRoutePath(cat.id)}`;
    return `
  <url>
    <loc>${escapeXml(url)}</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
    <image:image>
      <image:loc>${escapeXml(`${baseUrl}${cat.featuredImage}`)}</image:loc>
      <image:title>${escapeXml(cat.name)}</image:title>
      <image:caption>${escapeXml(cat.introSummary)}</image:caption>
    </image:image>
  </url>`;
  }).join('');

  const guideHubUrl = `
  <url>
    <loc>${escapeXml(`${baseUrl}/cam-nang`)}</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>`;

  const articleUrls = SEO_ARTICLES.map((art) => {
    const url = `${baseUrl}${getArticleRoutePath(art)}`;
    return `
  <url>
    <loc>${escapeXml(url)}</loc>
    <lastmod>${escapeXml(art.updatedAt)}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.85</priority>
    <image:image>
      <image:loc>${escapeXml(`${baseUrl}${art.image}`)}</image:loc>
      <image:title>${escapeXml(art.title)}</image:title>
      <image:caption>${escapeXml(art.imageAlt)}</image:caption>
    </image:image>
  </url>`;
  }).join('');

  const productUrls = products
    .map((p) => {
      const url = `${baseUrl}/san-pham/${getProductSlug(p)}`;
      return `
  <url>
    <loc>${escapeXml(url)}</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
    <image:image>
      <image:loc>${escapeXml(`${baseUrl}${p.image}`)}</image:loc>
      <image:title>${escapeXml(p.seoTitle || p.name)}</image:title>
      <image:caption>${escapeXml(p.seoAlt || p.description)}</image:caption>
    </image:image>
  </url>`;
    })
    .join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${escapeXml(`${baseUrl}/`)}</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>${homeImages}
  </url>${categoryUrls}${guideHubUrl}${articleUrls}${productUrls}
</urlset>`;
}
