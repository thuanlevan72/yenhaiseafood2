import defaultProductsData from '../data/products.json';

export type ProductCategory = 'all' | 'fresh' | 'frozen' | 'dried';
export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating-desc';

/**
 * Cấu trúc dữ liệu JSON của một sản phẩm hải sản (nạp từ `src/data/products.json`).
 * Mỗi trường dưới đây đều có tác dụng cụ thể đối với Giao diện (UI/UX), Chốt đơn (Sale) và Google SEO:
 */
export interface Product {
  /** Mã định danh duy nhất của sản phẩm (số nguyên: 1, 2, 3...) dùng làm key và định danh giỏ hàng */
  id: number;

  /** Đường dẫn tĩnh chuẩn SEO (VD: "muc-ong-bien-tuoi-cap-dong-size-lon") dùng làm neo #id trong Schema.org Product */
  slug?: string;

  /** Mã quản lý kho hàng SKU (VD: "YH-MUC-ONG-01") bắt buộc trong Google Merchant / Product Structured Data */
  sku?: string;

  /** Tên đầy đủ của sản phẩm hiển thị trên thẻ sản phẩm Desktop và thẻ <h3> chuẩn SEO */
  name: string;

  /** Tên rút gọn hiển thị trên giao diện Mobile Bio để không bị tràn dòng trên màn hình nhỏ */
  mobileName: string;

  /** Thuộc tính `title` của thẻ <img> và thẻ link sản phẩm giúp Google Image Search hiểu rõ ngữ cảnh sản phẩm */
  seoTitle?: string;

  /** Thuộc tính `alt` mô tả chi tiết hình ảnh thực tế của sản phẩm giúp tối ưu SEO Google Hình Ảnh và trình đọc màn hình */
  seoAlt?: string;

  /** Phân nhóm danh mục sản phẩm: 'fresh' (Tươi sống), 'frozen' (Đông lạnh), 'dried' (Đồ khô) */
  category: Exclude<ProductCategory, 'all'>;

  /** Giá tham chiếu nội bộ (VNĐ). Khi `showPrice === false`, toàn bộ giao diện sẽ ẩn số tiền này và hiển thị `priceText` ("Giá: Liên hệ") */
  price: number;

  /**
   * Cờ bật/tắt hiển thị số tiền cụ thể:
   * - `false` (mặc định hiện tại): Ẩn toàn bộ giá tiền bằng số và hiển thị chữ `"Giá: Liên hệ"` trên mọi màn hình.
   * - `true`: Hiển thị giá tiền cụ thể theo trường `price`.
   */
  showPrice?: boolean;

  /** Chuỗi văn bản hiển thị thay thế cho giá tiền khi `showPrice === false` (Mặc định: `"Giá: Liên hệ"`) */
  priceText?: string;

  /**
   * Cờ bật/tắt hiển thị giảm giá:
   * - `true`: Hiển thị giá gốc gạch ngang (`originalPrice`) kèm nhãn tiết kiệm để kích thích chốt sale (chỉ khi `showPrice === true`).
   * - `false` (hoặc bỏ trống): Ẩn hoàn toàn mọi thông tin giảm giá.
   */
  hasDiscount?: boolean;

  /** Giá gốc trước khi giảm (VNĐ). Chỉ hiển thị trên giao diện khi `showPrice === true`, `hasDiscount === true` và `originalPrice > price` */
  originalPrice?: number;

  /** Đơn vị tính hiển thị trên bản Desktop (VD: "/ kg", "/ khay 500g", "/ kg (2 khay 500g)") */
  unit: string;

  /** Đơn vị tính ngắn gọn hiển thị trên bản Mobile (VD: "/ kg", "/ khay") */
  mobileUnit: string;

  /** Đường dẫn ảnh chụp thực tế của sản phẩm (VD: "/assets/aistudio/...") */
  image: string;

  /** Đường dẫn video quay thực tế sản phẩm tại vựa (`.mp4`) để khách xem trực tiếp độ tươi ngon */
  videoUrl?: string;

  /** Nhãn cam kết nổi bật góc trên bên trái ảnh sản phẩm (VD: "Tươi rói trong ngày", "Hấp sơ cấp đông") */
  badgeLeft: string;

  /** Tên icon Material Symbols đi kèm nhãn trái (VD: "ac_unit" cho hàng đông lạnh, "wb_sunny" cho đồ khô) */
  badgeLeftIcon?: string;

  /** Nhãn điểm mạnh bán hàng góc trên bên phải ảnh sản phẩm (VD: "Bao ăn 1 đổi 1", "100% Full trứng") */
  badgeRight: string;

  /** Tông màu của nhãn góc phải: 'coral' (Đỏ cam), 'emerald' (Xanh lá tươi), 'sky' (Xanh biển), 'amber' (Vàng nắng) */
  badgeRightStyle: 'coral' | 'emerald' | 'sky' | 'amber';

  /** Nhãn ngắn hiển thị đè lên góc ảnh trong giao diện Mobile (VD: "Full trứng", "Mực tươi") */
  mobileBadge: string;

  /** Dòng tiêu đề phụ tạo điểm nhấn trên thẻ sản phẩm Mobile (VD: "Thân dày giòn ngọt") */
  mobileKicker: string;

  /** Lớp màu CSS Tailwind cho dòng `mobileKicker` (VD: "text-accent", "text-fresh-green") */
  mobileKickerColor: string;

  /** Dòng thông tin ngắn dưới ảnh sản phẩm (VD: "Ghe biển Hoằng Tiến về sáng sớm • Size 6-8 con/kg") */
  subtitle: string;

  /** Điểm đánh giá sao trung bình (VD: 4.9, 5.0) hiển thị trên thẻ và bơm vào Schema.org AggregateRating */
  rating: number;

  /** Tổng số lượt khách hàng đã đánh giá/mua (VD: 142) tạo hiệu ứng Social Proof và Rich Snippet trên Google */
  reviewsCount: number;

  /** Mô tả chi tiết đặc điểm, nguồn gốc và gợi ý món ngon (hiển thị trên Desktop và thẻ meta `itemProp="description"`) */
  description: string;

  /** Mô tả 1 dòng súc tích dành riêng cho giao diện Mobile */
  mobileDescription: string;

  /** Nguồn gốc đánh bắt / chế biến cụ thể hiển thị trong bảng thông số Trang Chi Tiết Sản Phẩm */
  origin?: string;

  /** Hướng dẫn bảo quản và rã đông chuẩn hiển thị trong Trang Chi Tiết Sản Phẩm */
  storageGuide?: string;

  /** Danh sách 3 điểm nổi bật xúc tích (bullet points) giúp khách nắm bắt nhanh giá trị cốt lõi của sản phẩm */
  highlights?: string[];

  /** Danh sách các món ngon gợi ý chế biến từ sản phẩm giúp tăng tỷ lệ chốt đơn và tối ưu từ khóa SEO ẩm thực */
  bestDishes?: string[];

  /** Danh sách các tùy chọn sơ chế / đóng gói miễn phí để khách chọn trong hộp thoại xem nhanh */
  prepOptions: string[];

  /** Danh sách quy cách đóng gói (500g, 1kg...) và hệ số nhân giá (`priceMultiplier`) tương ứng */
  sizeOptions: { label: string; priceMultiplier: number }[];

  /** Thứ tự ưu tiên hiển thị khi sắp xếp theo chế độ "Nổi bật nhất" (số nhỏ đứng trước) */
  featuredOrder: number;

  /** Trạng thái tồn kho thực tế tại vựa (VD: "Mới về sáng nay tại vựa") */
  stockStatus: string;
}

/**
 * Cấu trúc dữ liệu cho một Video thực tế quay trực tiếp tại Vựa Hải Sản Yến Hải.
 * Tối ưu cho cả trải nghiệm người xem và Schema.org `VideoObject` của Google Video SEO.
 */
export interface StoreVideoItem {
  /** Mã định danh duy nhất của video */
  id: string;
  /** Tiêu đề chuẩn SEO của video */
  title: string;
  /** Mô tả chi tiết nội dung video thực tế tại vựa */
  description: string;
  /** Đường dẫn file video `.mp4` trong thư mục `/assets/aistudio/` */
  videoUrl: string;
  /** Đường dẫn ảnh đại diện (thumbnail/poster) của video */
  thumbnailUrl: string;
  /** Nhãn phân loại ngắn hiển thị trên góc video */
  badge: string;
  /** ID sản phẩm liên kết trực tiếp để khách bấm đặt mua ngay khi đang xem video */
  productId: number;
  /** Ngày đăng tải chuẩn ISO 8601 cho Schema.org VideoObject */
  uploadDate: string;
}

export interface SeoFaqItem {
  question: string;
  answer: string;
}

export interface CustomerReviewItem {
  id: string;
  author: string;
  location: string;
  productBought: string;
  productIds?: number[];
  rating: number;
  datePublished: string;
  comment: string;
}

export interface CartItem {
  id: number;
  productId: number;
  name: string;
  price: number;
  qty: number;
  img: string;
  unit: string;
  prepNote?: string;
}

export interface ComboPackage {
  /** Mã định danh của gói Combo */
  id: string;
  /** Tên gói Combo hiển thị nổi bật */
  title: string;
  /** Mô tả quyền lợi đi kèm của gói Combo */
  subtitle: string;
  /** Danh sách các sản phẩm thành phần có trong Combo */
  itemsIncluded: string[];
  /** Giá tham chiếu nội bộ của Combo (VNĐ) */
  price: number;
  /** Cờ bật/tắt hiển thị số tiền cụ thể của Combo (`false` sẽ hiện `priceText`: "Giá: Liên hệ") */
  showPrice?: boolean;
  /** Chuỗi hiển thị khi ẩn giá Combo (Mặc định: `"Giá: Liên hệ"`) */
  priceText?: string;
  /** Cờ bật/tắt hiển thị giảm giá cho gói Combo (`true` mới hiện giá gạch ngang và nhãn tiết kiệm) */
  hasDiscount?: boolean;
  /** Giá gốc khi mua lẻ từng món (chỉ hiện khi `showPrice === true` và `hasDiscount === true`) */
  originalPrice?: number;
  /** Nhãn thông báo trên góc ảnh Combo (VD: "Combo Gia Đình", "Combo Quà Biếu") */
  saveBadge: string;
  /** Nhãn phân loại đối tượng phù hợp (VD: "Phù hợp 4-6 người ăn") */
  tag: string;
  /** Đường dẫn ảnh đại diện của gói Combo */
  image: string;
}

export interface CheckoutFormInput {
  fullName: string;
  phone: string;
  address: string;
  deliverySlot: string;
  paymentMethod: 'cod' | 'vietqr' | 'zalo';
  note?: string;
}

export interface CheckoutValidationResult {
  valid: boolean;
  errors: {
    fullName?: string;
    phone?: string;
    address?: string;
  };
}

/** Thông tin liên hệ và địa chỉ chính thức của Vựa Hải Sản Yến Hải */
export const STORE_PHONE = '0356136859';
export const STORE_PHONE_DISPLAY = '0356.136.859';
export const STORE_ZALO_URL = 'https://zalo.me/0356136859';
export const STORE_FACEBOOK_URL =
  'https://web.facebook.com/hai.yen.tran.314077';
export const STORE_ADDRESS =
  'Thôn Trường Phúc, Xã Hoằng Tiến, Huyện Hoằng Hóa, Tỉnh Thanh Hóa';
export const STORE_ADDRESS_SHORT = 'Xã Hoằng Tiến, Huyện Hoằng Hóa, Tỉnh Thanh Hóa';
export const STORE_LANDMARK =
  'Gần Trường Tiểu học xã Hoằng Trường (Thôn Trường Phúc, Xã Hoằng Tiến, Huyện Hoằng Hóa, Tỉnh Thanh Hóa)';
export const STORE_MAP_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4462.189218912266!2d105.94396553823036!3d19.872130916226837!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31365b42bdaaaaab%3A0x1824cd045891010!2zVHLGsOG7nW5nIFRp4buDdSBo4buNYyBIb-G6sW5nIFRyxrDhu51uZw!5e0!3m2!1svi!2s!4v1794905171675!5m2!1svi!2s';
export const STORE_GOOGLE_MAPS_DIRECT_URL =
  'https://www.google.com/maps/search/?api=1&query=Tr%C6%B0%E1%BB%9Dng+Ti%E1%BB%83u+h%E1%BB%8Dc+Ho%E1%BA%B1ng+Tr%C6%B0%E1%BB%9Dng+Th%C3%B4n+Tr%C6%B0%E1%BB%9Dng+Ph%C3%BAc+X%C3%A3+Ho%E1%BA%B1ng+Ti%E1%BA%BFn+Huy%E1%BB%87n+Ho%E1%BA%B1ng+H%C3%B3a+T%E1%BB%89nh+Thanh+H%C3%B3a';

export const HERO_BG_IMAGE = '/assets/hai-san/muc-ong-bien-tuoi-hoang-tien.webp';
export const STORE_LOGO_WEBP = '/logo.webp';

export const PRODUCTS: Product[] = defaultProductsData as Product[];

/**
 * Danh sách 6 video thực tế quay trực tiếp tại Vựa Hải Sản Yến Hải (Xã Hoằng Tiến, Tỉnh Thanh Hóa).
 */
export const REAL_VIDEOS: StoreVideoItem[] = [
  {
    id: 'video-bebe-trung',
    title: 'Cận Cảnh Bề Bề (Tôm Tít) Nõn Full Trứng Bẻ Đôi Đầy Gạch Béo',
    description:
      'Quay trực tiếp tại vựa Yến Hải: Bề bề biển Hoằng Tiến hấp sơ bóc vỏ, bẻ đôi thân đầy ắp trứng vàng béo ngậy.',
    videoUrl:
      '/assets/aistudio/1794885455088_2584028512014311615_2584028512014311615_b939e0bc.mp4',
    thumbnailUrl: '/assets/hai-san/be-be-boc-non-full-trung.webp',
    badge: '100% Full trứng',
    productId: 4,
    uploadDate: '2026-11-15'
  },
  {
    id: 'video-non-tom-khay',
    title: 'Khay Nõn Tôm Biển Hấp Bóc Sẵn Size Đại Đỏ Au Chắc Thịt',
    description:
      'Nõn tôm biển tự nhiên vừa hấp chín tới và bóc vỏ thủ công trong ngày, con tôm to tròn đỏ au, săn chắc ngọt lịm.',
    videoUrl:
      '/assets/aistudio/1794900489030_2584028512014311615_2584028512014311615_e49d681d.mp4',
    thumbnailUrl: '/assets/hai-san/non-tom-bien-hap-boc-san.webp',
    badge: 'Nõn tôm biển đại',
    productId: 5,
    uploadDate: '2026-11-16'
  },
  {
    id: 'video-tom-bien-tuoi-1',
    title: 'Tôm He / Tôm Bộp Biển Tươi Rói Đầu Gạch Đóng Hộp Trong Suốt',
    description:
      'Tôm biển tự nhiên đánh bắt từ ghe lưới vùng biển Hoằng Tiến - Thanh Hóa, vỏ bóng mỏng, đầu nhiều gạch béo.',
    videoUrl:
      '/assets/aistudio/1794900489005_2584028512014311615_2584028512014311615_399ddce0.mp4',
    thumbnailUrl: '/assets/hai-san/tom-bop-bien-tuoi-dong-hop.webp',
    badge: 'Tôm biển ghe ngày',
    productId: 6,
    uploadDate: '2026-11-16'
  },
  {
    id: 'video-bebe-khay-vip',
    title: 'Bề Bề Nõn Đóng Khay VIP Hút Chân Không Sẵn Sàng Giao Xa',
    description:
      'Từng khay bề bề nõn 500g được xếp đều tăm tắp, đóng khay hút chân không sạch sẽ gửi đi các tỉnh.',
    videoUrl:
      '/assets/aistudio/1794885433672_2584028512014311615_2584028512014311615_a7422ec4.mp4',
    thumbnailUrl: '/assets/hai-san/be-be-non-dong-khay-vip.webp',
    badge: 'Đóng khay VIP 500g',
    productId: 9,
    uploadDate: '2026-11-15'
  },
  {
    id: 'video-ro-non-tom-moi-hap',
    title: 'Rổ & Khay Nõn Tôm Biển Vừa Ra Lò Tại Vựa Hải Sản Yến Hải',
    description:
      'Quay thực tế mẻ nõn tôm biển và bề bề vừa hấp chín tới, bóc thủ công sạch chỉ lưng tại xã Hoằng Tiến, Thanh Hóa.',
    videoUrl:
      '/assets/aistudio/1794900489035_2584028512014311615_2584028512014311615_af008604.mp4',
    thumbnailUrl: '/assets/hai-san/be-be-non-thit-size-dai.webp',
    badge: 'Mới hấp trong ngày',
    productId: 8,
    uploadDate: '2026-11-16'
  },
  {
    id: 'video-tom-bien-dong-hop-2',
    title: 'Tôm Biển Tươi Tuyển Chọn Đóng Hộp Giữ Lạnh Giao Tận Nơi',
    description:
      'Tôm biển tươi sống phân size đều đẹp, đóng hộp bảo quản lạnh giao nhanh cho khách gia đình và nhà hàng.',
    videoUrl:
      '/assets/aistudio/1794900489009_2584028512014311615_2584028512014311615_b44f5fb0.mp4',
    thumbnailUrl: '/assets/hai-san/tom-bop-bien-tuoi-dong-hop.webp',
    badge: 'Bao tươi 1 đổi 1',
    productId: 6,
    uploadDate: '2026-11-16'
  }
];

/**
 * Giỏ hàng mặc định khởi tạo rỗng hoàn toàn (không nạp sẵn dữ liệu mẫu).
 */
export const INITIAL_CART: CartItem[] = [];

export const COMBO_PACKAGES: ComboPackage[] = [
  {
    id: 'combo-bebe-muc-ca',
    title: 'Combo Gia Đình Hải Sản Tươi Ngọt (4-6 Người)',
    subtitle:
      'Hỗ trợ làm sạch sẵn + Đóng thùng xốp giữ lạnh chuyên dụng giao tận nơi',
    itemsIncluded: [
      '1kg Bề Bề (Tôm Tít) Bóc Nõn Full Trứng (2 khay)',
      '1kg Nõn Tôm Biển Hấp Bóc Sẵn (Size Đại)',
      '1kg Mực Ống Biển Tươi Cấp Đông (Size Lớn)',
      '1kg Cá Thu Phấn Tươi Cắt Khoanh (Khoanh giữa)'
    ],
    price: 0,
    showPrice: false,
    priceText: 'Giá: Liên hệ',
    hasDiscount: false,
    saveBadge: 'Combo Gia Đình',
    tag: 'Được đặt nhiều nhất tuần',
    image: PRODUCTS[3].image
  },
  {
    id: 'combo-gift-dock',
    title: 'Combo Lẩu Nướng & Quà Biếu Hải Sản Biển Hoằng Tiến',
    subtitle:
      'Đóng thùng xốp hút chân không lịch sự đi biếu hoặc gửi xe toàn quốc',
    itemsIncluded: [
      '1kg Tôm He / Tôm Bộp Biển Tươi Đóng Hộp',
      '1kg Bạch Tuộc Biển Tươi Sống Đóng Khay',
      '1kg Bề Bề (Tôm Tít) Nõn Thịt Size Đại Mới Hấp',
      '1kg Cá Khô Rút Xương Phơi Nắng Tự Nhiên'
    ],
    price: 0,
    showPrice: false,
    priceText: 'Giá: Liên hệ',
    hasDiscount: false,
    saveBadge: 'Combo Tiệc & Biếu',
    tag: 'Đặc sản Hoằng Tiến - Thanh Hóa',
    image: PRODUCTS[4].image
  }
];

export const SEO_FAQS: SeoFaqItem[] = [
  {
    question:
      'Vựa Hải Sản Yến Hải ở đâu và đóng gói gửi hàng đi các tỉnh như thế nào?',
    answer:
      'Vựa Hải Sản Yến Hải đặt tại khu vực Trường Tiểu học xã Hoằng Trường — Thôn Trường Phúc, Xã Hoằng Tiến, Huyện Hoằng Hóa, Tỉnh Thanh Hóa (nơi ghe thuyền cập bến mỗi sáng sớm). Tất cả mặt hàng tươi sống (Mực ống, Cá thu phấn, Bạch tuộc, Tôm biển) và cấp đông (Bề bề bóc nõn full trứng, Nõn tôm biển hấp bóc sẵn, Khay VIP 500g) đều được đóng khay hút chân không, ủ đá lạnh trong thùng xốp chuyên dụng giao tận nơi tại Thanh Hóa và gửi xe/ship nhanh toàn quốc.'
  },
  {
    question:
      'Vì sao giá hải sản trên web để "Giá: Liên hệ" và làm sao để nhận báo giá nhanh nhất?',
    answer:
      'Do hải sản biển tự nhiên tại Xã Hoằng Tiến phụ thuộc vào con nước, mùa vụ và kích cỡ ghe về mỗi sáng sớm, Hải Sản Yến Hải cập nhật giá gốc tận bến theo ngày để đảm bảo quyền lợi tốt nhất cho khách sỉ & lẻ. Quý khách chỉ cần bấm nút Gọi hoặc Nhắn Zalo 0356.136.859, vựa sẽ gửi video thực tế khay hàng vừa lên và báo giá chính xác ngay lập tức.'
  },
  {
    question: 'Chính sách "Bao ăn 1 đổi 1" tại Hải Sản Yến Hải áp dụng ra sao?',
    answer:
      'Cam kết chất lượng loại 1 từ biển Hoằng Tiến: Nếu hải sản khi nhận không tươi ngon, không đúng quy cách hoặc bề bề full trứng, nõn tôm biển không chuẩn như video quay tại vựa, quý khách chỉ cần chụp ảnh/quay video gửi qua Zalo 0356.136.859 hoặc Facebook Hải Sản Yến Hải, vựa sẽ đổi mới 100% hoặc hoàn tiền ngay lập tức.'
  },
  {
    question:
      'Vựa có hỗ trợ làm sạch, sơ chế sẵn và bỏ sỉ cho nhà hàng, khách du lịch không?',
    answer:
      'Có! Yến Hải miễn phí 100% công làm sạch túi mực, cắt khoanh cá thu, bóc nõn tôm/bề bề, đóng khay 500g hút chân không làm quà biếu. Đồng thời vựa chuyên cung cấp sỉ & lẻ số lượng lớn Mực ống, Bề bề nõn, Nõn tôm biển, Tôm bộp tươi, Cá thu khoanh, Bạch tuộc và Cá khô rút xương cho nhà hàng, quán ăn, khách du lịch biển Hải Tiến - Hoằng Tiến với giá gốc tận bến.'
  }
];

export const CUSTOMER_REVIEWS: CustomerReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Chị Minh Thư',
    location: 'TP. Thanh Hóa',
    productBought: 'Bề Bề (Tôm Tít) Bóc Nõn Full Trứng & Nõn Tôm Biển',
    productIds: [4, 5],
    rating: 5,
    datePublished: '2026-11-10',
    comment:
      'Khay bề bề nõn full trứng và nõn tôm biển của Yến Hải ở Hoằng Tiến đỉnh thật sự! Con nào cũng to đều, dọc sống lưng đầy gạch vàng béo ngậy. Mình mua về rim me và nấu bún cả nhà khen tấm tắc.'
  },
  {
    id: 'rev-2',
    author: 'Anh Hoàng Nam',
    location: 'Hà Nội',
    productBought: 'Mực Ống Biển Tươi Cấp Đông & Tôm Biển Đóng Hộp',
    productIds: [1, 6],
    rating: 5,
    datePublished: '2026-11-12',
    comment:
      'Đặt thùng hải sản từ vựa Yến Hải Hoằng Tiến gửi xe lên Hà Nội vẫn đông cứng tươi rói. Mực ống size lớn da nhấp nhánh, tôm biển đóng hộp đầu nhiều gạch, hấp gừng hành ngọt lịm.'
  },
  {
    id: 'rev-3',
    author: 'Cô Ngọc Lan',
    location: 'Hoằng Hóa, Thanh Hóa',
    productBought: 'Cá Thu Phấn Tươi Cắt Khoanh & Cá Khô Rút Xương',
    productIds: [2, 7],
    rating: 5,
    datePublished: '2026-11-14',
    comment:
      'Cá thu phấn khoanh giữa đặc thịt, hồng tươi, chiên sốt cà cho các cháu ăn yên tâm vì không có xương dăm. Cá khô rút xương phơi nắng biển Hoằng Tiến thơm dẻo, vị vừa vặn.'
  }
];

export function getProductReviewStats(
  productId: number,
  reviews: CustomerReviewItem[] = CUSTOMER_REVIEWS
): { rating: number; reviewsCount: number } {
  const matched = reviews.filter((r) => r.productIds?.includes(productId));
  if (matched.length === 0) {
    return { rating: 0, reviewsCount: 0 };
  }
  const avg = matched.reduce((sum, r) => sum + r.rating, 0) / matched.length;
  return {
    rating: Number(avg.toFixed(1)),
    reviewsCount: matched.length
  };
}

export const FREE_SHIPPING_THRESHOLD = 1000000;
export const STANDARD_SHIPPING_FEE = 0;

/**
 * Hàm định dạng hiển thị giá.
 * Theo yêu cầu ẩn toàn bộ giá số trên trang web: Khi `amount <= 0` hoặc mặc định không truyền cờ `showNumeric = true`,
 * hàm trả về `"Giá: Liên hệ"`.
 */
export function formatVND(amount: number, showNumeric = false): string {
  if (!showNumeric || !Number.isFinite(amount) || amount <= 0) {
    return 'Giá: Liên hệ';
  }
  return `${Math.round(amount).toLocaleString('vi-VN')}₫`;
}

/**
 * Hàm lấy chuỗi hiển thị giá chuẩn của sản phẩm hoặc gói Combo.
 * Nếu `showPrice === true` và `price > 0` mới hiển thị số tiền VNĐ, ngược lại luôn trả về `"Giá: Liên hệ"`.
 */
export function formatProductPrice(item?: {
  price?: number;
  showPrice?: boolean;
  priceText?: string;
}): string {
  if (!item) return 'Giá: Liên hệ';
  if (item.showPrice === true && typeof item.price === 'number' && item.price > 0) {
    return formatVND(item.price, true);
  }
  return item.priceText || 'Giá: Liên hệ';
}

export function parseAndValidateProductsJson(jsonText: string): {
  valid: boolean;
  products?: Product[];
  error?: string;
} {
  try {
    const parsed = JSON.parse(jsonText);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return {
        valid: false,
        error: 'JSON phải là một mảng danh sách sản phẩm ([...]) không rỗng.'
      };
    }

    const normalized: Product[] = [];
    for (let i = 0; i < parsed.length; i++) {
      const raw = parsed[i];
      if (!raw || typeof raw !== 'object') {
        return {
          valid: false,
          error: `Phần tử thứ ${i + 1} không phải là đối tượng sản phẩm hợp lệ.`
        };
      }
      if (!raw.name || typeof raw.name !== 'string') {
        return {
          valid: false,
          error: `Sản phẩm thứ ${i + 1} thiếu trường "name" (Tên sản phẩm).`
        };
      }
      const priceNum = Number(raw.price ?? 0);
      if (!Number.isFinite(priceNum) || priceNum < 0) {
        return {
          valid: false,
          error: `Sản phẩm "${raw.name}" có giá "price" không hợp lệ.`
        };
      }
      const category =
        raw.category === 'fresh' ||
        raw.category === 'frozen' ||
        raw.category === 'dried'
          ? raw.category
          : 'fresh';

      const productId = Number(raw.id) || i + 1;
      const verifiedStats = getProductReviewStats(productId);

      normalized.push({
        id: productId,
        slug: raw.slug || `san-pham-${i + 1}`,
        sku: raw.sku || `YH-SP-0${i + 1}`,
        name: raw.name,
        mobileName: raw.mobileName || raw.name,
        seoTitle:
          raw.seoTitle ||
          `${raw.name} - Giá Liên Hệ | Hải Sản Yến Hải Hoằng Tiến Thanh Hóa`,
        seoAlt:
          raw.seoAlt ||
          `Hình ảnh thực tế ${raw.name} tươi ngon loại 1 tại Vựa Hải Sản Yến Hải xã Hoằng Tiến tỉnh Thanh Hóa`,
        category,
        price: priceNum,
        showPrice: Boolean(raw.showPrice),
        priceText: raw.priceText || 'Giá: Liên hệ',
        hasDiscount: Boolean(raw.hasDiscount),
        originalPrice: raw.originalPrice ? Number(raw.originalPrice) : undefined,
        unit: raw.unit || '/ kg',
        mobileUnit: raw.mobileUnit || raw.unit || '/ kg',
        image: raw.image || '/assets/hai-san/muc-ong-bien-tuoi-hoang-tien.webp',
        videoUrl: raw.videoUrl || undefined,
        badgeLeft:
          raw.badgeLeft ||
          (category === 'fresh'
            ? 'Tươi sống trong ngày'
            : category === 'frozen'
            ? 'Cấp đông sâu'
            : 'Phơi tự nhiên đủ nắng'),
        badgeLeftIcon:
          raw.badgeLeftIcon ||
          (category === 'frozen'
            ? 'ac_unit'
            : category === 'dried'
            ? 'wb_sunny'
            : undefined),
        badgeRight: raw.badgeRight || 'Bao ăn 1 đổi 1',
        badgeRightStyle:
          raw.badgeRightStyle === 'coral' ||
          raw.badgeRightStyle === 'emerald' ||
          raw.badgeRightStyle === 'sky' ||
          raw.badgeRightStyle === 'amber'
            ? raw.badgeRightStyle
            : 'coral',
        mobileBadge: raw.mobileBadge || 'Loại 1',
        mobileKicker: raw.mobileKicker || 'Bao tươi ngon',
        mobileKickerColor: raw.mobileKickerColor || 'text-accent',
        subtitle: raw.subtitle || 'Tuyển chọn loại 1 tại vựa Yến Hải',
        rating:
          raw.rating !== undefined && Number.isFinite(Number(raw.rating))
            ? Number(raw.rating)
            : verifiedStats.rating,
        reviewsCount:
          raw.reviewsCount !== undefined && Number.isFinite(Number(raw.reviewsCount))
            ? Number(raw.reviewsCount)
            : verifiedStats.reviewsCount,
        description:
          raw.description ||
          'Hải sản tuyển chọn loại 1 tại vựa Hải Sản Yến Hải xã Hoằng Tiến tỉnh Thanh Hóa, cam kết bao tươi ngon 1 đổi 1.',
        mobileDescription:
          raw.mobileDescription ||
          raw.description ||
          'Hải sản loại 1 bao tươi ngon.',
        origin: raw.origin || `Vùng biển ${STORE_ADDRESS}`,
        storageGuide:
          raw.storageGuide ||
          'Đóng khay bảo quản lạnh tiêu chuẩn, giữ trọn độ tươi ngon.',
        highlights: Array.isArray(raw.highlights) ? raw.highlights : undefined,
        bestDishes: Array.isArray(raw.bestDishes) ? raw.bestDishes : undefined,
        prepOptions:
          Array.isArray(raw.prepOptions) && raw.prepOptions.length > 0
            ? raw.prepOptions
            : ['Đóng khay bảo quản lạnh tiêu chuẩn', 'Sơ chế làm sạch miễn phí'],
        sizeOptions:
          Array.isArray(raw.sizeOptions) && raw.sizeOptions.length > 0
            ? raw.sizeOptions
            : [
                { label: 'Khay 500g', priceMultiplier: 1 },
                { label: 'Phần 1kg tiêu chuẩn', priceMultiplier: 1 }
              ],
        featuredOrder: Number(raw.featuredOrder) || i + 1,
        stockStatus: raw.stockStatus || 'Đang sẵn hàng tại vựa'
      });
    }

    return { valid: true, products: normalized };
  } catch (err) {
    return {
      valid: false,
      error: `Lỗi cú pháp JSON: ${(err as Error).message}`
    };
  }
}

/**
 * Chuẩn hóa chuỗi tiếng Việt để tìm kiếm không phân biệt dấu và chữ hoa/thường.
 * Ví dụ: "Bề Bề Nõn Trứng" -> "be be non trung", "Đồ Khô" -> "do kho".
 */
export function normalizeVietnameseText(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/\s+/g, ' ')
    .trim();
}

function getCategorySearchAliases(category: Product['category']): string {
  if (category === 'fresh') return 'tươi sống mới về trong ngày ghe lưới';
  if (category === 'frozen') return 'đông lạnh cấp đông sâu hút chân không';
  return 'đồ khô hải sản khô một nắng phơi nắng quà biếu';
}

export function getProductSearchableText(product: Product): string {
  const raw = [
    product.name,
    product.mobileName,
    product.subtitle,
    product.description,
    product.mobileDescription,
    product.badgeLeft,
    product.badgeRight,
    product.origin || '',
    product.sku || '',
    getCategorySearchAliases(product.category),
    ...(product.highlights || []),
    ...(product.bestDishes || [])
  ].join(' ');
  return normalizeVietnameseText(raw);
}

export function matchesProductQuery(product: Product, normalizedQuery: string): boolean {
  if (!normalizedQuery) return true;
  const searchable = getProductSearchableText(product);
  const words = searchable.split(/[^a-z0-9]+/).filter(Boolean);
  const tokens = normalizedQuery.split(' ').filter(Boolean);
  if (tokens.length === 0) return true;

  // Check exact word-boundary phrase first (e.g. "be be" must match adjacent words "be be", not "beo" + "ben")
  const paddedWords = ` ${words.join(' ')} `;
  if (paddedWords.includes(` ${tokens.join(' ')} `)) return true;

  // Multi-token unordered fallback: short tokens (<=2 chars like "ca", "be") match exact words;
  // longer tokens (>=3 chars) also allow prefix match for mid-word typing.
  const requiredCounts = new Map<string, number>();
  for (const token of tokens) {
    requiredCounts.set(token, (requiredCounts.get(token) || 0) + 1);
  }

  for (const [token, needed] of requiredCounts.entries()) {
    let matches = 0;
    for (const word of words) {
      if (word === token || (token.length >= 3 && word.startsWith(token))) {
        matches++;
      }
    }
    if (matches < needed) return false;
  }

  return true;
}

export function getSearchSuggestions(
  products: Product[],
  searchQuery: string,
  limit = 6
): Product[] {
  const normalizedQuery = normalizeVietnameseText(searchQuery);
  if (!normalizedQuery) return [];

  const matched = products.filter((p) => matchesProductQuery(p, normalizedQuery));
  matched.sort((a, b) => {
    const aName = normalizeVietnameseText(`${a.name} ${a.mobileName}`);
    const bName = normalizeVietnameseText(`${b.name} ${b.mobileName}`);
    const aNameHit = aName.includes(normalizedQuery) ? 0 : 1;
    const bNameHit = bName.includes(normalizedQuery) ? 0 : 1;
    if (aNameHit !== bNameHit) return aNameHit - bNameHit;
    return a.featuredOrder - b.featuredOrder;
  });
  return matched.slice(0, limit);
}

export function filterAndSortProducts(
  products: Product[],
  options: {
    category: ProductCategory;
    searchQuery: string;
    sortBy: SortOption;
  }
): Product[] {
  const normalizedQuery = normalizeVietnameseText(options.searchQuery);

  const filtered = products.filter((product) => {
    const matchesCategory =
      options.category === 'all' || product.category === options.category;
    if (!matchesCategory) return false;

    return matchesProductQuery(product, normalizedQuery);
  });

  const sorted = [...filtered];
  if (options.sortBy === 'price-asc') {
    sorted.sort((a, b) => a.price - b.price || a.featuredOrder - b.featuredOrder);
  } else if (options.sortBy === 'price-desc') {
    sorted.sort((a, b) => b.price - a.price || a.featuredOrder - b.featuredOrder);
  } else if (options.sortBy === 'rating-desc') {
    sorted.sort(
      (a, b) =>
        b.rating - a.rating ||
        b.reviewsCount - a.reviewsCount ||
        a.featuredOrder - b.featuredOrder
    );
  } else {
    sorted.sort((a, b) => a.featuredOrder - b.featuredOrder);
  }

  return sorted;
}

export function addCartItem(
  cart: CartItem[],
  item: {
    productId: number;
    name: string;
    price: number;
    img: string;
    unit?: string;
    prepNote?: string;
    qty?: number;
  }
): CartItem[] {
  const addQty = item.qty ?? 1;
  const existingIndex = cart.findIndex(
    (c) =>
      c.name === item.name &&
      (c.prepNote || '') === (item.prepNote || '') &&
      c.price === item.price
  );

  if (existingIndex > -1) {
    return cart.map((c, idx) =>
      idx === existingIndex ? { ...c, qty: c.qty + addQty } : c
    );
  }

  return [
    ...cart,
    {
      id: Date.now() + Math.floor(Math.random() * 1000),
      productId: item.productId,
      name: item.name,
      price: item.price,
      qty: addQty,
      img: item.img,
      unit: item.unit || '/ kg',
      prepNote: item.prepNote
    }
  ];
}

export function updateCartItemQty(
  cart: CartItem[],
  itemId: number,
  delta: number
): CartItem[] {
  return cart
    .map((item) =>
      item.id === itemId ? { ...item, qty: item.qty + delta } : item
    )
    .filter((item) => item.qty > 0);
}

export function calculateCartTotals(cart: CartItem[]): {
  totalItems: number;
  subtotal: number;
  shippingFee: number;
  isFreeShipping: boolean;
  amountToFreeShipping: number;
  freeShippingProgress: number;
  grandTotal: number;
} {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return {
    totalItems,
    subtotal,
    shippingFee: 0,
    isFreeShipping: true,
    amountToFreeShipping: 0,
    freeShippingProgress: 100,
    grandTotal: subtotal
  };
}

export function validateVietnamesePhone(phone: string): boolean {
  const cleaned = phone.replace(/[\s.-]/g, '');
  return /^(0|\+84)[35789]\d{8}$/.test(cleaned) || /^0\d{8,10}$/.test(cleaned);
}

export function validateCheckoutForm(
  input: CheckoutFormInput
): CheckoutValidationResult {
  const errors: CheckoutValidationResult['errors'] = {};

  if (!input.fullName || input.fullName.trim().length < 2) {
    errors.fullName = 'Vui lòng nhập họ và tên người nhận';
  }
  if (!input.phone || !validateVietnamesePhone(input.phone)) {
    errors.phone = 'Vui lòng nhập số điện thoại hợp lệ (10 số)';
  }
  if (!input.address || input.address.trim().length < 5) {
    errors.address = 'Vui lòng nhập địa chỉ nhận hàng chi tiết';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
}

export function buildZaloOrderMessage(
  cart: CartItem[],
  customer?: Partial<CheckoutFormInput>
): string {
  const totals = calculateCartTotals(cart);
  const itemsText = cart
    .map(
      (i) =>
        `- ${i.name} (Số lượng: ${i.qty} ${i.unit.replace('/', '').trim()})${
          i.prepNote ? ` [${i.prepNote}]` : ''
        } — Giá: Liên hệ`
    )
    .join('\n');

  const customerLine = customer?.phone
    ? `\nKhách hàng: ${customer.fullName || 'Khách đặt nhanh'} - SĐT: ${customer.phone}${
        customer.address ? ` - Đ/c: ${customer.address}` : ''
      }`
    : '';

  return `Chào Hải Sản Yến Hải (${STORE_PHONE_DISPLAY}), tôi muốn đặt và nhận báo giá ${totals.totalItems} phần hải sản:\n${itemsText}\nBáo giá: Liên hệ theo cân thực tế tại vựa.${customerLine}\nNhờ vựa tư vấn và báo giá giúp tôi!`;
}

export function getProductSlug(product: Product): string {
  return product.slug?.trim() || `san-pham-${product.id}`;
}

export function getProductRoutePath(product: Product): string {
  return `/san-pham/${getProductSlug(product)}`;
}

export function extractSlugFromPathname(pathname: string): string | null {
  const cleanPath = (pathname || '/').split('?')[0].split('#')[0];
  const match = cleanPath.match(/^\/san-pham\/([^/]+)\/?$/);
  if (!match) return null;
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return match[1];
  }
}

export function findProductBySlug(
  products: Product[],
  slug: string | null | undefined
): Product | undefined {
  if (!slug) return undefined;
  return products.find((p) => getProductSlug(p) === slug);
}

/**
 * 4. Danh Mục Chuẩn SEO (Commercial & Comparison Search Intent)
 */
export interface SeoCategoryPage {
  id: Exclude<ProductCategory, 'all'>;
  slug: string;
  name: string;
  h1: string;
  searchIntentLabel: string;
  introSummary: string;
  comparisonSpecs: { criteria: string; standardValue: string; buyerTip: string }[];
  featuredImage: string;
  relatedArticleSlugs: string[];
}

export const CATEGORY_PAGES: SeoCategoryPage[] = [
  {
    id: 'fresh',
    slug: 'hai-san-tuoi-song',
    name: 'Hải Sản Tươi Sống Trong Ngày',
    h1: 'Hải Sản Tươi Sống Hoằng Tiến — Ghe Về Sáng Sớm Bao Ăn 1 Đổi 1',
    searchIntentLabel: 'So sánh & Đặt hàng trực tiếp từ ghe biển Hoằng Tiến',
    introSummary:
      'Tuyển chọn trực tiếp từ ghe lưới cập bến Thôn Trường Phúc, Xã Hoằng Tiến từ 5h30 sáng mỗi ngày: Mực ống câu da nhấp nhánh, Cá thu phấn khoanh giữa không xương dăm, Bạch tuộc không ngâm nước, Tôm bộp vỏ mỏng đầu gạch son và Bề bề nõn mới hấp.',
    comparisonSpecs: [
      {
        criteria: 'Mực Ống Biển Câu (6–8 con/kg)',
        standardValue: 'Thân dày 6–8mm, da mi nơ lấp lánh, không teo nước khi hấp',
        buyerTip: 'Chọn thân mực tròn, mắt trong veo, túi mực còn nguyên'
      },
      {
        criteria: 'Cá Thu Phấn Khoanh Giữa',
        standardValue: 'Lát cắt dày 2.5–3cm phần thân giữa đặc thịt, không xương dăm',
        buyerTip: 'Hợp cho bé ăn dặm, người lớn tuổi hoặc chiên sốt cà'
      },
      {
        criteria: 'Bạch Tuộc & Tôm Bộp Ghe Ngày',
        standardValue: '0% ngâm nước tăng trọng, xúc tu chắc giòn, đầu tôm đầy gạch',
        buyerTip: 'Nướng sa tế, hấp sả bia hoặc nhúng lẩu đều giữ ngọt'
      }
    ],
    featuredImage: '/assets/hai-san/muc-ong-bien-tuoi-hoang-tien.webp',
    relatedArticleSlugs: [
      'cach-chon-muc-ong-bien-tuoi-ngon-khong-ngam-nuoc',
      'cach-bao-quan-va-gui-hai-san-di-xa-giu-tron-vi-ngot'
    ]
  },
  {
    id: 'frozen',
    slug: 'hai-san-dong-lanh',
    name: 'Bề Bề Bóc Nõn, Nõn Tôm & Đông Lạnh VIP',
    h1: 'Bề Bề Bóc Nõn Full Trứng & Nõn Tôm Biển Cấp Đông Chuẩn Khay VIP',
    searchIntentLabel: 'Tiện lợi tiết kiệm 100% công sơ chế, bảo quản -18°C',
    introSummary:
      'Hấp chín tới ngay từ nguyên liệu đang bơi tại biển Hoằng Tiến, bóc vỏ thủ công sạch chỉ lưng và cấp đông sâu -18°C đóng khay 500g hút chân không. Tỷ lệ trung bình 3.5kg bề bề sống tuyển chọn mới bóc được 1kg nõn đại nguyên vẹn.',
    comparisonSpecs: [
      {
        criteria: 'Bề Bề Bóc Nõn Full Trứng',
        standardValue: '100% con tuyển có dải trứng vàng dọc sống lưng',
        buyerTip: 'Rã đông tự nhiên 10–15 phút để làm bề bề rim me hoặc bún hải sản'
      },
      {
        criteria: 'Nõn Tôm Biển Size Đại',
        standardValue: 'Đóng khay 500g, rút sạch chỉ lưng, thịt tôm đỏ au dai ngọt',
        buyerTip: 'Tiện nấu canh bầu, làm nem rán hải sản hoặc nấu cháo cho bé'
      },
      {
        criteria: 'Bề Bề Nõn Khay VIP 500g',
        standardValue: '10–12 nõn khổng lồ xếp đều tăm tắp, bọc màng chuẩn quà biếu',
        buyerTip: 'Mỗi khay 500g vừa đúng 1 bữa ăn cho gia đình 3–4 người'
      }
    ],
    featuredImage: '/assets/hai-san/be-be-boc-non-full-trung.webp',
    relatedArticleSlugs: [
      'phan-biet-be-be-non-full-trung-va-be-be-thit-loai-1',
      'cach-bao-quan-va-gui-hai-san-di-xa-giu-tron-vi-ngot'
    ]
  },
  {
    id: 'dried',
    slug: 'hai-san-kho',
    name: 'Hải Sản Khô Phơi Nắng Tự Nhiên',
    h1: 'Cá Khô Rút Xương Phơi Nắng Biển Hoằng Tiến — Quà Biếu Sạch Không Hóa Chất',
    searchIntentLabel: 'Đặc sản quà biếu Thanh Hóa hút chân không 500g',
    introSummary:
      'Xẻ phi lê từ cá biển tươi đánh bắt trong ngày, rút sạch xương dăm và phơi dưới nắng gió tự nhiên tại Hoằng Tiến. Thịt cá dẻo thơm, vị mặn ngọt hài hòa, đóng 2 túi hút chân không 500g lịch sự để bảo quản tủ mát 1 tháng hoặc ngăn đá 6 tháng.',
    comparisonSpecs: [
      {
        criteria: 'Cá Khô Rút Xương 1 Nắng',
        standardValue: '100% phơi nắng tự nhiên, không chất bảo quản, không phẩm màu',
        buyerTip: 'Nướng nồi chiên không dầu 180°C trong 6–8 phút là vàng giòn'
      },
      {
        criteria: 'Quy Cách Đóng Gói Quà Biếu',
        standardValue: '2 túi hút chân không x 500g, sạch mùi khi gửi xe hoặc mang máy bay',
        buyerTip: 'Để ngăn đá -18°C giữ trọn vị dẻo thơm tới 6 tháng'
      }
    ],
    featuredImage: '/assets/hai-san/ca-kho-rut-xuong-phoi-nang.webp',
    relatedArticleSlugs: [
      'cach-bao-quan-va-gui-hai-san-di-xa-giu-tron-vi-ngot',
      'cach-chon-muc-ong-bien-tuoi-ngon-khong-ngam-nuoc'
    ]
  }
];

export function getCategoryRoutePath(categoryId: Exclude<ProductCategory, 'all'>): string {
  const found = CATEGORY_PAGES.find((c) => c.id === categoryId);
  return found ? `/danh-muc/${found.slug}` : '/';
}

export function extractCategorySlugFromPathname(pathname: string): string | null {
  const cleanPath = (pathname || '/').split('?')[0].split('#')[0];
  const match = cleanPath.match(/^\/danh-muc\/([^/]+)\/?$/);
  if (!match) return null;
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return match[1];
  }
}

export function findCategoryBySlug(slug: string | null | undefined): SeoCategoryPage | undefined {
  if (!slug) return undefined;
  return CATEGORY_PAGES.find((c) => c.slug === slug);
}

/**
 * 5. Tác giả (E-E-A-T) & Bài viết Cẩm Nang Hải Sản (Informational Search Intent)
 */
export interface SeoAuthorProfile {
  name: string;
  role: string;
  experience: string;
  location: string;
  bio: string;
}

export const SEO_AUTHOR: SeoAuthorProfile = {
  name: 'Chị Trần Hải Yến',
  role: 'Chủ vựa Hải Sản Yến Hải — Hoằng Tiến, Thanh Hóa',
  experience: 'Hơn 10 năm trực tiếp thu mua tại bến ghe Hoằng Tiến - Hải Tiến',
  location: STORE_ADDRESS,
  bio: 'Trực tiếp tuyển chọn từng mẻ mực ống, cá thu phấn, bề bề sống và giám sát quy trình hấp bóc thủ công, đóng thùng xốp gửi khách sỉ lẻ toàn quốc mỗi ngày.'
};

export interface SeoArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface SeoArticle {
  slug: string;
  title: string;
  h1: string;
  excerpt: string;
  quickAnswer: string;
  publishedAt: string;
  updatedAt: string;
  readingTimeMinutes: number;
  image: string;
  imageAlt: string;
  categoryId: Exclude<ProductCategory, 'all'>;
  keyStats: { label: string; value: string }[];
  sections: SeoArticleSection[];
  comparisonRows: { factor: string; standardChoice: string; poorQualitySign: string }[];
  relatedProductSlugs: string[];
}

export const SEO_ARTICLES: SeoArticle[] = [
  {
    slug: 'cach-chon-muc-ong-bien-tuoi-ngon-khong-ngam-nuoc',
    title: 'Cách Chọn Mực Ống Biển Tươi Ngon Không Ngâm Nước Chuẩn Ghe Câu',
    h1: 'Cách Chọn Mực Ống Biển Tươi Ngon Không Ngâm Nước (Kinh Nghiệm Tại Vựa)',
    excerpt:
      'Hướng dẫn 5 dấu hiệu nhận biết mực ống câu tươi tự nhiên từ ghe biển Hoằng Tiến: quan sát da mi nơ, mắt mực, đầu râu và độ hao hụt khi hấp.',
    quickAnswer:
      'Mực ống biển tươi chuẩn ghe câu có lớp da còn chấm mi nơ ánh hồng lấp lánh, mắt trong veo nhìn rõ con ngươi, phần đầu bám chặt vào thân và thịt dày đàn hồi. Khi hấp sả gừng chỉ mất 3–4 phút, độ hao trọng lượng dưới 12% (mực ngâm nước sẽ teo tới 30–40% và ra nước đục).',
    publishedAt: '2026-11-18',
    updatedAt: '2026-11-28',
    readingTimeMinutes: 5,
    image: '/assets/hai-san/muc-ong-bien-tuoi-hoang-tien.webp',
    imageAlt: 'Mực ống biển tươi cấp đông tại tàu với chấm da mi nơ sáng tại Vựa Hải Sản Yến Hải Hoằng Tiến',
    categoryId: 'fresh',
    keyStats: [
      { label: 'Size mực ống chuẩn', value: '6 – 8 con/kg' },
      { label: 'Thời gian hấp ngon nhất', value: '3 – 4 phút' },
      { label: 'Độ hao khi hấp chuẩn', value: 'Dưới 12%' }
    ],
    sections: [
      {
        heading: '1. Quan sát chấm mi nơ trên da và độ trong của mắt mực',
        paragraphs: [
          'Tại vựa Hải Sản Yến Hải ở Thôn Trường Phúc, Xã Hoằng Tiến, ghe câu cập bến từ 5h30 sáng mang theo những mẻ mực được cấp đông ngay trên tàu hoặc ủ đá vảy chuẩn.',
          'Dấu hiệu dễ nhận biết nhất của mực mới đánh bắt là lớp màng nâu hồng bên ngoài vẫn còn chấm mi nơ sắc nét, chưa bị trầy xước trắng bệch hay ngả vàng.'
        ],
        bullets: [
          'Mắt mực trong vắt, không bị đục mờ hoặc chảy dịch.',
          'Túi mực bên trong còn nguyên vẹn, râu mực bám chặt vào thân.',
          'Dùng ngón tay ấn nhẹ vào thân mực thấy độ đàn hồi bật lại ngay, không để lại vết lõm.'
        ]
      },
      {
        heading: '2. Phân biệt mực câu nguyên chất và mực ngâm nước tăng trọng',
        paragraphs: [
          'Mực bị ngâm nước đá lâu giờ hoặc pha tạp chất thường trông bóng phồng bất thường, nhưng thớ thịt nhũn và dễ rách lớp da bên ngoài.',
          'Khi đưa lên xửng hấp, mực ngâm nước tiết ra rất nhiều nước đục, thân teo nhỏ chỉ còn khoảng 60% kích thước ban đầu và mất hẳn vị ngọt giòn.'
        ]
      },
      {
        heading: '3. Mẹo sơ chế và hấp mực ống giữ nguyên độ giòn ngọt',
        paragraphs: [
          'Rã đông tự nhiên 10 phút ở nhiệt độ phòng hoặc ngâm bọc kín trong nước mát (không ngâm trực tiếp thịt mực vào nước). Rút nhẹ phần đầu và mai mực, rửa qua nước muối loãng pha lát gừng tươi để khử mùi tanh nhẹ mà vẫn giữ lớp da.'
        ]
      }
    ],
    comparisonRows: [
      {
        factor: 'Da & Mắt mực',
        standardChoice: 'Da sáng ánh chấm mi nơ, mắt trong suốt nhìn rõ con ngươi',
        poorQualitySign: 'Da tróc mảng trắng bệch, mắt đục lờ đờ hoặc vỡ mắt'
      },
      {
        factor: 'Độ đàn hồi thịt',
        standardChoice: 'Thân dày 6–8mm, ấn tay nảy lại ngay',
        poorQualitySign: 'Thịt nhũn bở, để lại dấu tay lõm sâu'
      },
      {
        factor: 'Độ hao sau khi hấp',
        standardChoice: 'Hao dưới 12%, đĩa hấp khô ráo, mực giòn sần sật',
        poorQualitySign: 'Teo 30–40%, ra đầy nước đục, vị nhạt'
      }
    ],
    relatedProductSlugs: [
      'muc-ong-bien-tuoi-cap-dong-size-lon',
      'bach-tuoc-bien-tuoi-song-dong-khay',
      'tom-he-tom-bop-bien-tuoi-dong-hop'
    ]
  },
  {
    slug: 'phan-biet-be-be-non-full-trung-va-be-be-thit-loai-1',
    title: 'Phân Biệt Bề Bề Nõn Full Trứng Và Bề Bề Nõn Thịt Size Đại',
    h1: 'Phân Biệt Bề Bề Nõn Full Trứng & Bề Bề Nõn Thịt Loại 1 Để Chọn Đúng Món',
    excerpt:
      'So sánh tỷ lệ trứng, độ ngọt thịt và định lượng 3.5kg bề bề sống cho 1kg nõn giữa Bề bề nõn full trứng và Bề bề nõn thịt tại Vựa Yến Hải.',
    quickAnswer:
      'Bề bề nõn full trứng có dải gạch vàng béo bùi chạy dọc sống lưng, rất hợp để rim me, chiên giòn hoặc ăn kèm bún hải sản. Trong khi đó, bề bề nõn thịt size đại (10–12 nõn/khay 500g) dày thịt, ngọt thanh tự nhiên, lý tưởng để hấp nóng, rang muối hoặc nấu canh bầu.',
    publishedAt: '2026-11-20',
    updatedAt: '2026-11-28',
    readingTimeMinutes: 4,
    image: '/assets/hai-san/be-be-boc-non-full-trung.webp',
    imageAlt: 'Bề bề tôm tít bóc nõn full trứng vàng béo dọc sống lưng tại Hải Sản Yến Hải',
    categoryId: 'frozen',
    keyStats: [
      { label: 'Định lượng nguyên liệu', value: '3.5kg sống = 1kg nõn' },
      { label: 'Quy cách Khay VIP', value: '500g (10–12 nõn)' },
      { label: 'Bảo quản ngăn đá -18°C', value: '2 – 3 tháng' }
    ],
    sections: [
      {
        heading: '1. Vì sao 3.5kg bề bề sống mới bóc được 1kg nõn nguyên con?',
        paragraphs: [
          'Bề bề (tôm tít) có lớp vỏ giáp dày, gai sắc ở phần đuôi và càng, nên tỷ lệ thịt nguyên nõn chỉ đạt khoảng 28–30% trọng lượng con sống.',
          'Nếu hấp từ bề bề đã ngất hoặc ươn, phần thịt sẽ dính chặt vào vỏ và bị nát vụn khi bóc. Tại vựa Yến Hải, thợ chỉ hấp bề bề đang bơi khỏe trong bể sục rồi bóc tay ngay trong buổi sáng để giữ thân nõn nguyên vẹn 100%.'
        ]
      },
      {
        heading: '2. Nên chọn Bề bề nõn full trứng hay Bề bề nõn thịt?',
        paragraphs: [
          'Cả hai loại đều có giá trị dinh dưỡng cao nhưng mang lại trải nghiệm vị giác khác nhau tùy khẩu vị từng gia đình:'
        ],
        bullets: [
          'Chọn Bề bề bóc nõn Full Trứng nếu thích vị béo ngậy của dải gạch son chạy dọc sống lưng khi sốt me hoặc nấu bún.',
          'Chọn Bề bề nõn thịt Size Đại / Khay VIP 500g nếu thích thớ thịt dày ngọt thanh, ít béo ngấy cho trẻ nhỏ và người lớn tuổi.'
        ]
      }
    ],
    comparisonRows: [
      {
        factor: 'Đặc điểm nổi bật',
        standardChoice: 'Full Trứng: Có dải gạch vàng cam đậm dọc thân',
        poorQualitySign: 'Hàng lẫn bề bề óp: Thân dẹt mỏng, không chắc thịt, hay gãy đôi'
      },
      {
        factor: 'Món ngon phù hợp nhất',
        standardChoice: 'Rim me, sốt bơ tỏi, bún hải sản, rang muối',
        poorQualitySign: 'Thịt bở nát khi xào hoặc rim sốt'
      },
      {
        factor: 'Đóng gói tiêu chuẩn',
        standardChoice: 'Khay 500g hút chân không giữ nguyên hình con',
        poorQualitySign: 'Đóng đá tảng dăm vụn, mất ngọt sau rã đông'
      }
    ],
    relatedProductSlugs: [
      'be-be-tom-tit-boc-non-full-trung',
      'be-be-non-dong-khay-vip-500g',
      'non-tom-bien-hap-boc-san-size-dai'
    ]
  },
  {
    slug: 'cach-bao-quan-va-gui-hai-san-di-xa-giu-tron-vi-ngot',
    title: 'Cách Bảo Quản Và Đóng Thùng Gửi Hải Sản Đi Xa Giữ Trọn Vị Ngọt',
    h1: 'Cách Bảo Quản, Rã Đông & Đóng Thùng Gửi Hải Sản Đi Xa Không Bị Mất Ngọt',
    excerpt:
      'Quy trình đóng khay hút chân không, ủ đá gel/đá cây trong thùng xốp gửi xe đi Hà Nội và toàn quốc, cùng cách rã đông đúng chuẩn giữ 99% vị ngọt.',
    quickAnswer:
      'Để gửi hải sản từ Hoằng Tiến đi Hà Nội hay các tỉnh xa trong 4–18 giờ mà vẫn đông cứng, vựa cấp đông lõi hàng ở -18°C, bọc 2 lớp túi hút chân không và lót đá lạnh xen kẽ trong thùng xốp dán kín băng keo. Khi dùng, rã đông tự nhiên 10–15 phút ở ngăn mát hoặc nhiệt độ phòng thay vì ngâm nước nóng.',
    publishedAt: '2026-11-22',
    updatedAt: '2026-11-28',
    readingTimeMinutes: 4,
    image: '/assets/hai-san/ca-thu-phan-cat-khoanh-giua.webp',
    imageAlt: 'Cá thu phấn cắt khoanh giữa hút chân không đóng thùng xốp gửi xe tại Vựa Hải Sản Yến Hải',
    categoryId: 'dried',
    keyStats: [
      { label: 'Nhiệt độ cấp đông chuẩn', value: '-18°C' },
      { label: 'Thời gian giữ lạnh thùng xốp', value: '12 – 24 giờ' },
      { label: 'Thời gian rã đông lý tưởng', value: '10 – 15 phút' }
    ],
    sections: [
      {
        heading: '1. Nguyên tắc 3 lớp khi đóng thùng gửi xe đi Hà Nội & các tỉnh',
        paragraphs: [
          'Từ Xã Hoằng Tiến (Thanh Hóa) gửi xe khách đi Hà Nội chỉ mất 3–4 tiếng, nhưng vào mùa hè nóng bức, thùng hàng cần cách nhiệt tuyệt đối để lõi tôm mực không bị tan chảy.'
        ],
        bullets: [
          'Lớp 1: Hút chân không từng khay 500g hoặc từng khoanh cá thu phấn để chống chảy nước và tránh mùi.',
          'Lớp 2: Xếp xen kẽ đá lạnh bọc kín hoặc túi giữ nhiệt xung quanh thành thùng xốp.',
          'Lớp 3: Dán kín nắp thùng xốp bằng nhiều vòng băng keo, không để lọt khí nóng từ cốp xe.'
        ]
      },
      {
        heading: '2. Sai lầm phổ biến làm hải sản cấp đông bị bở và mất ngọt',
        paragraphs: [
          'Nhiều gia đình có thói quen xả trực tiếp nước nóng hoặc ngâm trần bề bề, nõn tôm vào chậu nước muối ấm để rã đông nhanh. Cách làm này phá vỡ cấu trúc sợi cơ thịt, khiến hải sản bở và nhạt vị.',
          'Thay vào đó, chỉ cần chuyển khay từ ngăn đá xuống ngăn mát trước bữa ăn 2–3 giờ hoặc để ngoài 10–15 phút nguyên trong túi kín trước khi chế biến.'
        ]
      }
    ],
    comparisonRows: [
      {
        factor: 'Rã đông đúng cách',
        standardChoice: 'Để ngăn mát hoặc giữ nguyên túi kín ngâm nước mát 10–15 phút',
        poorQualitySign: 'Xả nước nóng trực tiếp hoặc dùng lò vi sóng quay lâu'
      },
      {
        factor: 'Bảo quản hàng tươi & cấp đông',
        standardChoice: 'Ngăn đá -18°C dùng ngon nhất trong 2–3 tháng',
        poorQualitySign: 'Rã đông rồi lại cấp đông lại nhiều lần'
      },
      {
        factor: 'Bảo quản cá khô rút xương',
        standardChoice: 'Túi hút chân không để ngăn mát 1 tháng hoặc ngăn đá 6 tháng',
        poorQualitySign: 'Để nhiệt độ phòng ẩm ướt sau khi mở túi'
      }
    ],
    relatedProductSlugs: [
      'ca-thu-phan-tuoi-cat-khoanh-giua',
      'ca-kho-rut-xuong-phoi-nang-tu-nhien',
      'be-be-non-dong-khay-vip-500g'
    ]
  }
];

export function isArticlesHubPath(pathname: string): boolean {
  const cleanPath = (pathname || '/').split('?')[0].split('#')[0];
  return /^\/cam-nang\/?$/.test(cleanPath);
}

export function getArticleRoutePath(article: Pick<SeoArticle, 'slug'> | string): string {
  const slug = typeof article === 'string' ? article : article.slug;
  return `/cam-nang/${slug}`;
}

export function extractArticleSlugFromPathname(pathname: string): string | null {
  const cleanPath = (pathname || '/').split('?')[0].split('#')[0];
  const match = cleanPath.match(/^\/cam-nang\/([^/]+)\/?$/);
  if (!match) return null;
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return match[1];
  }
}

export function findArticleBySlug(slug: string | null | undefined): SeoArticle | undefined {
  if (!slug) return undefined;
  return SEO_ARTICLES.find((a) => a.slug === slug);
}

/**
 * Chuẩn hóa URL & xử lý chuyển hướng 301 (Technical SEO):
 * - Bỏ dấu gạch chéo cuối (/san-pham/abc/ -> /san-pham/abc)
 * - Chuyển chữ hoa về chữ thường cho các đường dẫn trang web
 * - Chuyển hướng 301 đường dẫn cũ (/product/*, /products/*, /hai-san/* -> /san-pham/*; /danh-muc/all -> /; /blog, /tin-tuc -> /cam-nang)
 */
export function resolvePermanentRedirect(originalUrl: string): string | null {
  if (!originalUrl) return null;
  const qIndex = originalUrl.indexOf('?');
  const rawPath = qIndex >= 0 ? originalUrl.slice(0, qIndex) : originalUrl;
  const query = qIndex >= 0 ? originalUrl.slice(qIndex) : '';

  // Skip static files, API routes, Vite internal routes
  if (
    rawPath.startsWith('/api/') ||
    rawPath.startsWith('/assets/') ||
    rawPath.startsWith('/@') ||
    rawPath.startsWith('/src/') ||
    rawPath.startsWith('/node_modules/') ||
    /\.[a-z0-9]{2,6}$/i.test(rawPath)
  ) {
    return null;
  }

  let normalizedPath = rawPath.replace(/\/{2,}/g, '/');
  if (normalizedPath.length > 1 && normalizedPath.endsWith('/')) {
    normalizedPath = normalizedPath.slice(0, -1);
  }
  const lowerPath = normalizedPath.toLowerCase();

  let destinationPath = lowerPath;
  const legacyProductMatch = lowerPath.match(/^\/(?:product|products|hai-san)\/([^/]+)$/);
  const legacyBlogPostMatch = lowerPath.match(/^\/(?:blog|tin-tuc)\/([^/]+)$/);

  if (legacyProductMatch) {
    destinationPath = `/san-pham/${legacyProductMatch[1]}`;
  } else if (lowerPath === '/danh-muc/all' || lowerPath === '/san-pham') {
    destinationPath = '/';
  } else if (lowerPath === '/blog' || lowerPath === '/tin-tuc') {
    destinationPath = '/cam-nang';
  } else if (legacyBlogPostMatch) {
    destinationPath = `/cam-nang/${legacyBlogPostMatch[1]}`;
  }

  if (destinationPath !== rawPath) {
    return `${destinationPath}${query}`;
  }
  return null;
}

