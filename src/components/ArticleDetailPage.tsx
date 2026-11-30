import React from 'react';
import {
  Product,
  SeoArticle,
  SEO_ARTICLES,
  SEO_AUTHOR,
  CATEGORY_PAGES,
  STORE_PHONE,
  STORE_PHONE_DISPLAY,
  STORE_ZALO_URL,
  formatProductPrice,
  getArticleRoutePath,
  getCategoryRoutePath,
  getProductRoutePath,
  findProductBySlug
} from '../lib/store-logic';
import { ResilientImage } from './ResilientImage';

interface ArticleDetailPageProps {
  article?: SeoArticle | null;
  allProducts: Product[];
  onNavigatePath: (path: string, hash?: string) => void;
}

export const ArticleDetailPage: React.FC<ArticleDetailPageProps> = ({
  article,
  allProducts,
  onNavigatePath
}) => {
  // Articles Hub View (/cam-nang)
  if (!article) {
    return (
      <main className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-5 sm:py-8 w-full flex-1 space-y-8">
        <nav
          aria-label="Breadcrumb"
          itemScope
          itemType="https://schema.org/BreadcrumbList"
          className="text-xs sm:text-body-sm text-light-on-surface/70 flex flex-wrap items-center gap-1.5"
        >
          <span
            itemProp="itemListElement"
            itemScope
            itemType="https://schema.org/ListItem"
            className="inline-flex items-center"
          >
            <a
              itemProp="item"
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePath('/');
              }}
              className="hover:text-light-primary font-semibold"
            >
              <span itemProp="name">Trang chủ Yến Hải</span>
            </a>
            <meta itemProp="position" content="1" />
          </span>
          <span aria-hidden="true">/</span>
          <span
            itemProp="itemListElement"
            itemScope
            itemType="https://schema.org/ListItem"
            className="inline-flex items-center"
          >
            <span itemProp="name" className="text-light-primary font-bold">
              Cẩm Nang Hải Sản
            </span>
            <meta itemProp="position" content="2" />
          </span>
        </nav>

        <section className="bg-gradient-to-r from-light-primary via-[#0E355C] to-light-primary text-white rounded-xl p-5 sm:p-8 shadow-md space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-emerald-300 font-label text-xs font-bold">
            <span className="material-symbols-outlined text-[15px]">menu_book</span>
            <span>Kinh nghiệm thực tế từ bến ghe Hoằng Tiến, Thanh Hóa</span>
          </span>
          <h1 className="font-headline text-2xl sm:text-3xl lg:text-[34px] font-extrabold leading-tight text-white text-balance">
            Cẩm Nang Chọn Mua, Sơ Chế &amp; Bảo Quản Hải Sản Biển Chuẩn Vựa
          </h1>
          <p className="font-body text-sm sm:text-base text-white/85 max-w-3xl leading-relaxed">
            Tổng hợp bí quyết thực tế của {SEO_AUTHOR.name} ({SEO_AUTHOR.experience}): từ cách nhận biết mực ống tươi không ngâm nước, phân biệt bề bề nõn full trứng đến quy trình đóng thùng xốp gửi xe toàn quốc.
          </p>
        </section>

        <section aria-label="Danh sách bài viết cẩm nang hải sản" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SEO_ARTICLES.map((art, idx) => {
            const artPath = getArticleRoutePath(art);
            return (
              <article
                key={art.slug}
                className="bg-white rounded-xl border border-light-outline-variant overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col group"
              >
                <a
                  href={artPath}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePath(artPath);
                  }}
                  className="block relative h-52 bg-light-surface-container overflow-hidden"
                >
                  <ResilientImage
                    src={art.image}
                    alt={art.imageAlt}
                    title={art.title}
                    width={600}
                    height={450}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    fetchPriority={idx === 0 ? 'high' : 'auto'}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-light-primary/90 text-white font-label text-[11px] font-bold">
                    {art.readingTimeMinutes} phút đọc
                  </span>
                </a>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <span className="text-[11px] font-label text-ocean-blue font-bold">
                      Cập nhật: {art.updatedAt}
                    </span>
                    <h2 className="font-title text-title-md font-bold text-light-primary group-hover:text-accent transition-colors">
                      <a
                        href={artPath}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigatePath(artPath);
                        }}
                      >
                        {art.title}
                      </a>
                    </h2>
                    <p className="font-body text-body-sm text-light-on-surface/75 leading-relaxed">
                      {art.excerpt}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between text-xs font-label">
                    <span className="text-light-on-surface/65">{SEO_AUTHOR.name}</span>
                    <a
                      href={artPath}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigatePath(artPath);
                      }}
                      className="text-accent font-bold hover:underline"
                    >
                      Đọc chi tiết →
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        {/* Internal links back to 3 Category Landing Pages */}
        <section className="bg-white rounded-xl border border-light-outline-variant p-5 sm:p-6 shadow-xs space-y-4">
          <h2 className="font-headline text-title-lg font-bold text-light-primary">
            Xem Nhanh 3 Nhóm Hải Sản Tuyển Chọn Tại Vựa Yến Hải
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {CATEGORY_PAGES.map((cat) => {
              const catPath = getCategoryRoutePath(cat.id);
              return (
                <a
                  key={cat.id}
                  href={catPath}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePath(catPath);
                  }}
                  className="p-4 rounded-lg bg-light-surface-container hover:bg-light-primary hover:text-white border border-light-outline-variant transition-colors"
                >
                  <strong className="font-title text-sm block">{cat.name}</strong>
                  <span className="text-xs opacity-75 mt-1 block">
                    {cat.searchIntentLabel} →
                  </span>
                </a>
              );
            })}
          </div>
        </section>
      </main>
    );
  }

  // Individual Article Detail View (/cam-nang/<slug>)
  const siblingArticles = SEO_ARTICLES.filter((a) => a.slug !== article.slug);
  const relatedProducts = article.relatedProductSlugs
    .map((slug) => findProductBySlug(allProducts, slug))
    .filter(Boolean) as Product[];
  const parentCategory = CATEGORY_PAGES.find((c) => c.id === article.categoryId);

  return (
    <main className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-5 sm:py-8 w-full flex-1 space-y-8">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        itemScope
        itemType="https://schema.org/BreadcrumbList"
        className="text-xs sm:text-body-sm text-light-on-surface/70 flex flex-wrap items-center gap-1.5"
      >
        <span
          itemProp="itemListElement"
          itemScope
          itemType="https://schema.org/ListItem"
          className="inline-flex items-center"
        >
          <a
            itemProp="item"
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigatePath('/');
            }}
            className="hover:text-light-primary font-semibold"
          >
            <span itemProp="name">Trang chủ Yến Hải</span>
          </a>
          <meta itemProp="position" content="1" />
        </span>
        <span aria-hidden="true">/</span>
        <span
          itemProp="itemListElement"
          itemScope
          itemType="https://schema.org/ListItem"
          className="inline-flex items-center"
        >
          <a
            itemProp="item"
            href="/cam-nang"
            onClick={(e) => {
              e.preventDefault();
              onNavigatePath('/cam-nang');
            }}
            className="hover:text-light-primary font-semibold text-ocean-blue"
          >
            <span itemProp="name">Cẩm Nang Hải Sản</span>
          </a>
          <meta itemProp="position" content="2" />
        </span>
        <span aria-hidden="true">/</span>
        <span
          itemProp="itemListElement"
          itemScope
          itemType="https://schema.org/ListItem"
          className="inline-flex items-center min-w-0"
        >
          <span itemProp="name" className="text-light-primary font-bold truncate max-w-[240px] sm:max-w-md">
            {article.title}
          </span>
          <meta itemProp="position" content="3" />
        </span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        {/* Main Article Content */}
        <article
          itemScope
          itemType="https://schema.org/Article"
          className="lg:col-span-8 bg-white rounded-xl border border-light-outline-variant p-5 sm:p-8 shadow-xs space-y-6 min-w-0"
        >
          <header className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-label text-ocean-blue font-semibold">
              {parentCategory && (
                <a
                  href={getCategoryRoutePath(parentCategory.id)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePath(getCategoryRoutePath(parentCategory.id));
                  }}
                  className="px-2.5 py-0.5 rounded-full bg-sky-50 border border-sky-200 hover:bg-sky-100"
                >
                  {parentCategory.name}
                </a>
              )}
              <span>• {article.readingTimeMinutes} phút đọc</span>
              <span>• Cập nhật: {article.updatedAt}</span>
            </div>

            <h1
              itemProp="headline"
              className="font-headline text-2xl sm:text-3xl font-extrabold text-light-primary leading-snug text-balance"
            >
              {article.h1}
            </h1>

            <p className="font-body text-body-md sm:text-base text-light-on-surface/80 leading-relaxed">
              {article.excerpt}
            </p>
          </header>

          {/* Featured Image */}
          <figure className="rounded-lg overflow-hidden border border-light-outline-variant aspect-[16/10] bg-slate-900 m-0">
            <ResilientImage
              src={article.image}
              alt={article.imageAlt}
              title={article.title}
              itemProp="image"
              width={900}
              height={560}
              loading="eager"
              fetchPriority="high"
              className="w-full h-full object-cover"
            />
            <figcaption className="px-3 py-2 bg-light-surface-container text-xs font-body text-light-on-surface/70 border-t border-light-outline-variant">
              {article.imageAlt}
            </figcaption>
          </figure>

          {/* Search-Intent Direct Answer Box (Featured Snippet Target) */}
          <div className="p-4 sm:p-5 rounded-xl bg-emerald-50/85 border border-emerald-200 space-y-2">
            <strong className="font-headline text-sm font-bold text-emerald-950 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-fresh-green text-[18px]">
                tips_and_updates
              </span>
              <span>Tóm tắt câu trả lời nhanh (Từ kinh nghiệm tại vựa):</span>
            </strong>
            <p className="font-body text-body-sm sm:text-body-md text-emerald-950/90 leading-relaxed">
              {article.quickAnswer}
            </p>
          </div>

          {/* Concrete Data Metrics Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {article.keyStats.map((stat) => (
              <div
                key={stat.label}
                className="p-3.5 rounded-lg bg-light-surface-container border border-light-outline-variant"
              >
                <span className="block text-[11px] font-label text-light-on-surface/65 uppercase font-semibold">
                  {stat.label}
                </span>
                <span className="font-headline text-base sm:text-lg font-extrabold text-light-primary mt-0.5 block">
                  {stat.value}
                </span>
              </div>
            ))}
          </div>

          {/* Structured Guide Sections */}
          <div className="space-y-6">
            {article.sections.map((sec) => (
              <section key={sec.heading} className="space-y-2.5">
                <h2 className="font-headline text-lg sm:text-title-lg font-bold text-light-primary">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p) => (
                  <p
                    key={p}
                    className="font-body text-body-md text-light-on-surface/85 leading-relaxed"
                  >
                    {p}
                  </p>
                ))}
                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="space-y-2 pt-1">
                    {sec.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2 text-body-sm sm:text-body-md text-light-primary"
                      >
                        <span className="material-symbols-outlined text-fresh-green text-[18px] shrink-0 mt-0.5">
                          check_circle
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Comparison Table */}
          <section className="space-y-3 pt-2">
            <h2 className="font-headline text-lg sm:text-title-lg font-bold text-light-primary">
              Bảng So Sánh Nhanh: Hàng Chuẩn Vựa Yến Hải &amp; Hàng Kém Chất Lượng
            </h2>
            <div className="overflow-x-auto border border-light-outline-variant rounded-lg">
              <table className="w-full text-left border-collapse text-xs sm:text-body-sm">
                <thead>
                  <tr className="bg-light-surface-container border-b border-light-outline-variant font-label text-light-primary">
                    <th className="py-2.5 px-3 font-bold">Tiêu chí</th>
                    <th className="py-2.5 px-3 font-bold text-emerald-800">Chuẩn ngon loại 1</th>
                    <th className="py-2.5 px-3 font-bold text-rose-700">Cần tránh</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant">
                  {article.comparisonRows.map((row) => (
                    <tr key={row.factor}>
                      <td className="py-2.5 px-3 font-bold text-light-primary">
                        {row.factor}
                      </td>
                      <td className="py-2.5 px-3 text-emerald-900">
                        {row.standardChoice}
                      </td>
                      <td className="py-2.5 px-3 text-light-on-surface/75">
                        {row.poorQualitySign}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Author E-E-A-T Attribution Box */}
          <div
            itemProp="author"
            itemScope
            itemType="https://schema.org/Person"
            className="p-4 sm:p-5 rounded-xl bg-light-surface-container border border-light-outline-variant flex items-start gap-3.5"
          >
            <img
              src="/logo.webp"
              alt={SEO_AUTHOR.name}
              width={56}
              height={56}
              className="w-14 h-14 rounded-full object-cover border border-light-primary/20 shrink-0"
            />
            <div className="min-w-0 space-y-1">
              <span className="text-[11px] font-label uppercase tracking-wider text-ocean-blue font-bold block">
                Tác giả &amp; Kiểm chứng thực tế tại vựa
              </span>
              <strong itemProp="name" className="font-headline text-sm sm:text-base text-light-primary block">
                {SEO_AUTHOR.name} — {SEO_AUTHOR.role}
              </strong>
              <p className="font-body text-xs sm:text-body-sm text-light-on-surface/80 leading-relaxed">
                {SEO_AUTHOR.bio} ({SEO_AUTHOR.experience}).
              </p>
            </div>
          </div>
        </article>

        {/* Right Sidebar: Related Products & Articles */}
        <aside className="lg:col-span-4 space-y-6 min-w-0">
          <div className="bg-white rounded-xl border border-light-outline-variant p-5 shadow-xs space-y-4">
            <h2 className="font-headline text-title-md font-bold text-light-primary">
              Hải Sản Liên Quan Đang Sẵn Tại Vựa
            </h2>
            <div className="space-y-3">
              {relatedProducts.map((prod) => {
                const pPath = getProductRoutePath(prod);
                return (
                  <a
                    key={prod.id}
                    href={pPath}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigatePath(pPath);
                    }}
                    className="flex items-center gap-3 p-2.5 rounded-lg border border-light-outline-variant hover:border-accent hover:bg-rose-50/40 transition-colors"
                  >
                    <img
                      src={prod.image}
                      alt={prod.seoAlt || prod.name}
                      width={64}
                      height={64}
                      loading="lazy"
                      className="w-16 h-16 rounded object-cover shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <span className="font-title text-xs sm:text-sm font-bold text-light-primary block line-clamp-2">
                        {prod.name}
                      </span>
                      <span className="text-xs font-bold text-accent block mt-0.5">
                        {formatProductPrice(prod)}
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          <div className="bg-gradient-to-br from-light-primary via-[#0E355C] to-light-primary text-white rounded-xl p-5 shadow-md space-y-3">
            <h2 className="font-headline text-title-md font-bold">
              Cần Tư Vấn Chọn Hàng Hôm Nay?
            </h2>
            <p className="text-xs sm:text-body-sm text-white/85 leading-relaxed">
              Nhắn Zalo hoặc gọi trực tiếp để Chị Yến quay video rổ hàng vừa cập bến và báo giá gốc theo ngày.
            </p>
            <div className="grid grid-cols-1 gap-2 pt-1">
              <a
                href={`tel:${STORE_PHONE}`}
                className="min-h-[42px] py-2 px-3 rounded-DEFAULT bg-fresh-green hover:bg-fresh-green/90 text-white font-label text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[17px]">call</span>
                <span className="tabular-nums">Gọi Hotline: {STORE_PHONE_DISPLAY}</span>
              </a>
              <a
                href={STORE_ZALO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] py-2 px-3 rounded-DEFAULT bg-ocean-blue hover:bg-ocean-blue/90 text-white font-label text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[17px]">chat</span>
                <span>Nhắn Zalo Xem Video Hàng Thật</span>
              </a>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-light-outline-variant p-5 shadow-xs space-y-3">
            <h2 className="font-headline text-title-md font-bold text-light-primary">
              Bài Viết Cẩm Nang Khác
            </h2>
            <div className="space-y-2.5">
              {siblingArticles.map((sib) => {
                const sibPath = getArticleRoutePath(sib);
                return (
                  <a
                    key={sib.slug}
                    href={sibPath}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigatePath(sibPath);
                    }}
                    className="block p-3 rounded-lg bg-light-surface-container hover:bg-sky-50 border border-light-outline-variant transition-colors"
                  >
                    <span className="font-title text-xs sm:text-sm font-bold text-light-primary block">
                      {sib.title}
                    </span>
                    <span className="text-[11px] text-ocean-blue font-semibold mt-1 block">
                      Đọc bài viết →
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
};
