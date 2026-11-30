import React from 'react';
import {
  Product,
  ProductCategory,
  SeoCategoryPage,
  CATEGORY_PAGES,
  SEO_ARTICLES,
  STORE_PHONE,
  STORE_PHONE_DISPLAY,
  STORE_ZALO_URL,
  STORE_LANDMARK,
  formatProductPrice,
  getProductRoutePath,
  getCategoryRoutePath,
  getArticleRoutePath
} from '../lib/store-logic';
import { ResilientImage } from './ResilientImage';

interface CategoryLandingPageProps {
  category: SeoCategoryPage;
  allProducts: Product[];
  onNavigatePath: (path: string, hash?: string) => void;
  onAddToCart: (product: Product) => void;
}

export const CategoryLandingPage: React.FC<CategoryLandingPageProps> = ({
  category,
  allProducts,
  onNavigatePath,
  onAddToCart
}) => {
  const categoryProducts = allProducts.filter((p) => p.category === category.id);
  const otherCategories = CATEGORY_PAGES.filter((c) => c.id !== category.id);
  const relatedArticles = SEO_ARTICLES.filter((a) =>
    category.relatedArticleSlugs.includes(a.slug)
  );

  return (
    <main className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-5 sm:py-8 w-full flex-1 space-y-8">
      {/* Breadcrumb Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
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
              className="hover:text-light-primary font-semibold transition-colors"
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
              {category.name}
            </span>
            <meta itemProp="position" content="2" />
          </span>
        </nav>

        <a
          href="/cam-nang"
          onClick={(e) => {
            e.preventDefault();
            onNavigatePath('/cam-nang');
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-DEFAULT bg-sky-50 hover:bg-sky-100 border border-sky-200 text-ocean-blue font-label text-xs font-bold transition-colors"
        >
          <span className="material-symbols-outlined text-[16px]">menu_book</span>
          <span>Đọc Cẩm Nang Chọn Hải Sản</span>
        </a>
      </div>

      {/* Category Hero Header (Single <h1> on page) */}
      <section className="bg-gradient-to-br from-light-primary via-[#0E355C] to-light-primary text-white rounded-xl p-5 sm:p-8 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-8 space-y-3.5 min-w-0">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-emerald-300 font-label text-xs font-bold">
            <span className="material-symbols-outlined text-[15px]">verified</span>
            <span>{category.searchIntentLabel}</span>
          </span>
          <h1 className="font-headline text-2xl sm:text-3xl lg:text-[34px] font-extrabold leading-tight text-white text-balance">
            {category.h1}
          </h1>
          <p className="font-body text-sm sm:text-base text-white/85 leading-relaxed max-w-3xl">
            {category.introSummary}
          </p>
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <a
              href={`tel:${STORE_PHONE}`}
              className="min-h-[44px] px-4 py-2 rounded-DEFAULT bg-fresh-green hover:bg-fresh-green/90 text-white font-label text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 shadow"
            >
              <span className="material-symbols-outlined text-[18px]">call</span>
              <span className="tabular-nums">Báo giá nhanh: {STORE_PHONE_DISPLAY}</span>
            </a>
            <a
              href={STORE_ZALO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-4 py-2 rounded-DEFAULT bg-ocean-blue hover:bg-ocean-blue/90 text-white font-label text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 shadow"
            >
              <span className="material-symbols-outlined text-[18px]">chat</span>
              <span>Xem video hàng qua Zalo</span>
            </a>
          </div>
        </div>
        <div className="lg:col-span-4 min-w-0">
          <div className="rounded-lg overflow-hidden border border-white/20 aspect-[4/3] bg-slate-900 shadow-lg">
            <ResilientImage
              src={category.featuredImage}
              alt={`${category.name} tại Vựa Hải Sản Yến Hải Hoằng Tiến`}
              title={category.name}
              width={600}
              height={450}
              loading="eager"
              fetchPriority="high"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Product Grid for This Category */}
      <section aria-labelledby="categoryCatalogHeading" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2
              id="categoryCatalogHeading"
              className="font-headline text-xl sm:text-headline-md font-bold text-light-primary"
            >
              Danh Sách {category.name} ({categoryProducts.length} Món)
            </h2>
            <p className="font-body text-body-sm text-light-on-surface/70 mt-0.5">
              Bấm vào từng mặt hàng để xem quy cách đóng gói, ảnh/video quay thực tế và hướng dẫn chế biến chi tiết.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoryProducts.map((product, idx) => {
            const detailPath = getProductRoutePath(product);
            return (
              <article
                key={product.id}
                itemScope
                itemType="https://schema.org/Product"
                className="bg-white rounded-lg border border-light-outline-variant overflow-hidden hover:shadow-lg transition-all flex flex-col group"
              >
                <figure className="relative h-52 bg-light-surface-container overflow-hidden m-0">
                  <a
                    href={detailPath}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigatePath(detailPath);
                    }}
                    title={product.seoTitle || product.name}
                    className="block w-full h-full"
                  >
                    <ResilientImage
                      src={product.image}
                      alt={product.seoAlt || product.name}
                      title={product.seoTitle || product.name}
                      width={600}
                      height={450}
                      loading={idx < 3 ? 'eager' : 'lazy'}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </a>
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-fresh-green text-white font-label text-[11px] font-bold shadow">
                    {product.badgeLeft}
                  </span>
                  <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-white/95 text-accent font-label text-[11px] font-bold shadow">
                    {product.badgeRight}
                  </span>
                </figure>

                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="flex items-center justify-between text-xs text-light-on-surface/60 mb-1">
                      <span className="truncate">{product.subtitle}</span>
                      <span className="font-bold text-amber-600 shrink-0">
                        ★ {product.rating.toFixed(1)} ({product.reviewsCount})
                      </span>
                    </div>
                    <h3 className="font-title text-title-md font-bold text-light-primary group-hover:text-accent transition-colors">
                      <a
                        href={detailPath}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigatePath(detailPath);
                        }}
                      >
                        {product.name}
                      </a>
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface/75 mt-1 line-clamp-2">
                      {product.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-light-outline-variant space-y-2.5">
                    <div className="flex items-baseline justify-between">
                      <span className="font-headline text-title-md font-bold text-accent">
                        {formatProductPrice(product)}
                      </span>
                      <span className="text-xs text-light-on-surface/55">
                        {product.unit}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => onAddToCart(product)}
                        className="min-h-[40px] py-2 px-2.5 rounded-DEFAULT bg-light-primary-container text-light-primary hover:bg-light-primary hover:text-white font-label text-xs font-bold transition-colors flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[16px]">
                          add_shopping_cart
                        </span>
                        <span>Thêm giỏ</span>
                      </button>
                      <a
                        href={detailPath}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigatePath(detailPath);
                        }}
                        className="min-h-[40px] py-2 px-2.5 rounded-DEFAULT bg-accent hover:bg-accent-hover text-white font-label text-xs font-bold transition-colors flex items-center justify-center"
                      >
                        Xem chi tiết →
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Commercial Search Intent: Comparison & Selection Table */}
      <section
        aria-labelledby="categoryCompareHeading"
        className="bg-white rounded-xl border border-light-outline-variant p-5 sm:p-6 shadow-xs space-y-4"
      >
        <h2
          id="categoryCompareHeading"
          className="font-headline text-lg sm:text-title-lg font-bold text-light-primary"
        >
          Bảng Tiêu Chuẩn Tuyển Chọn {category.name} Tại Vựa Yến Hải
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-body-sm">
            <thead>
              <tr className="bg-light-surface-container border-b border-light-outline-variant text-light-primary font-label">
                <th className="py-2.5 px-3 font-bold">Mặt hàng / Phân loại</th>
                <th className="py-2.5 px-3 font-bold">Tiêu chuẩn loại 1 tại vựa</th>
                <th className="py-2.5 px-3 font-bold">Gợi ý chọn &amp; chế biến</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {category.comparisonSpecs.map((row) => (
                <tr key={row.criteria} className="hover:bg-sky-50/40">
                  <td className="py-3 px-3 font-bold text-light-primary">
                    {row.criteria}
                  </td>
                  <td className="py-3 px-3 text-light-on-surface/85">
                    {row.standardValue}
                  </td>
                  <td className="py-3 px-3 text-emerald-800 font-medium">
                    {row.buyerTip}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Internal Links: Related Guides & Other Categories */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-xl border border-light-outline-variant p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-headline text-title-md sm:text-title-lg font-bold text-light-primary">
              Kinh Nghiệm Chọn &amp; Bảo Quản Liên Quan
            </h2>
            <a
              href="/cam-nang"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePath('/cam-nang');
              }}
              className="text-xs font-label font-bold text-accent hover:underline"
            >
              Xem tất cả →
            </a>
          </div>
          <div className="space-y-3">
            {relatedArticles.map((art) => {
              const artPath = getArticleRoutePath(art);
              return (
                <a
                  key={art.slug}
                  href={artPath}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePath(artPath);
                  }}
                  className="flex items-start gap-3.5 p-3 rounded-lg border border-light-outline-variant hover:border-light-primary hover:bg-sky-50/40 transition-colors"
                >
                  <img
                    src={art.image}
                    alt={art.imageAlt}
                    width={80}
                    height={60}
                    loading="lazy"
                    className="w-20 h-16 rounded object-cover shrink-0 border border-light-outline-variant"
                  />
                  <div className="min-w-0">
                    <h3 className="font-title text-sm font-bold text-light-primary line-clamp-2">
                      {art.title}
                    </h3>
                    <p className="font-body text-xs text-light-on-surface/70 mt-1 line-clamp-2">
                      {art.excerpt}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        <aside className="lg:col-span-5 bg-white rounded-xl border border-light-outline-variant p-5 sm:p-6 shadow-xs space-y-4">
          <h2 className="font-headline text-title-md sm:text-title-lg font-bold text-light-primary">
            Khám Phá Danh Mục Hải Sản Khác
          </h2>
          <div className="space-y-2.5">
            {otherCategories.map((cat) => {
              const path = getCategoryRoutePath(cat.id as Exclude<ProductCategory, 'all'>);
              return (
                <a
                  key={cat.id}
                  href={path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePath(path);
                  }}
                  className="block p-3.5 rounded-lg bg-light-surface-container hover:bg-light-primary hover:text-white transition-colors border border-light-outline-variant group"
                >
                  <span className="font-title text-sm font-bold block">
                    {cat.name}
                  </span>
                  <span className="text-xs opacity-75 block mt-0.5">
                    {cat.searchIntentLabel} →
                  </span>
                </a>
              );
            })}
          </div>
          <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 space-y-1">
            <strong className="block">Vựa Hải Sản Yến Hải</strong>
            <span>{STORE_LANDMARK}</span>
          </div>
        </aside>
      </section>
    </main>
  );
};
