import React, { useState, useEffect, useCallback } from 'react';
import {
  CartItem,
  calculateCartTotals,
  buildZaloOrderMessage,
  STORE_PHONE,
  STORE_PHONE_DISPLAY,
  STORE_ZALO_URL,
  STORE_FACEBOOK_URL,
  STORE_ADDRESS
} from '../lib/store-logic';
import { ResilientImage } from './ResilientImage';

interface CartDrawerProps {
  isOpen: boolean;
  cart: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: number, delta: number) => void;
  onClearCart: () => void;
  onShowToast: (msg: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  cart,
  onClose,
  onUpdateQty,
  onClearCart,
  onShowToast
}) => {
  const [showQuotePreview, setShowQuotePreview] = useState(false);
  const [copiedZalo, setCopiedZalo] = useState(false);

  const totals = calculateCartTotals(cart);
  const quoteMessage = cart.length > 0 ? buildZaloOrderMessage(cart) : '';

  const handleClose = useCallback(() => {
    onClose();
    setTimeout(() => {
      setShowQuotePreview(false);
    }, 250);
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleClose]);

  const handleCopyZaloOrder = () => {
    if (cart.length === 0) {
      onShowToast(
        `Giỏ hàng đang trống — hãy chọn hải sản hoặc gọi Zalo ${STORE_PHONE_DISPLAY}!`
      );
      return;
    }
    const msg = buildZaloOrderMessage(cart);
    navigator.clipboard?.writeText(msg).catch(() => {});
    setCopiedZalo(true);
    setShowQuotePreview(true);
    onShowToast(
      'Đã sao chép danh sách món! Mở Zalo và dán gửi Yến Hải để nhận video & báo giá ngay.'
    );
    setTimeout(() => setCopiedZalo(false), 3000);
  };

  return (
    <div
      id="cartDrawerBackdrop"
      className={`fixed inset-0 z-50 bg-black/60 transition-opacity duration-300 ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        id="cartDrawerPanel"
        role="dialog"
        aria-modal="true"
        aria-label="Giỏ hàng Hải Sản Yến Hải"
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Drawer Header */}
        <div className="p-4 sm:p-5 border-b border-light-outline-variant flex items-center justify-between bg-light-surface-container">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-light-primary text-[24px]">
              shopping_bag
            </span>
            <h2 className="font-title text-title-md font-bold text-light-primary">
              Giỏ Hàng Hải Sản (<span id="cartDrawerCount">{totals.totalItems}</span>)
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {cart.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  onClearCart();
                  setShowQuotePreview(false);
                  onShowToast('Đã làm trống giỏ hàng.');
                }}
                className="text-xs font-label text-light-on-surface/60 hover:text-accent underline cursor-pointer"
              >
                Xóa tất cả
              </button>
            )}
            <button
              type="button"
              onClick={handleClose}
              aria-label="Đóng giỏ hàng"
              className="w-8 h-8 rounded-full hover:bg-light-outline-variant flex items-center justify-center text-light-primary cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>
        </div>

        {/* Direct Fishery Guarantee Banner */}
        <div className="px-4 py-2.5 bg-emerald-50 border-b border-emerald-200 text-body-sm text-emerald-900">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-fresh-green text-[20px]">
              verified
            </span>
            <span>
              Vựa biển <strong>{STORE_ADDRESS}</strong> • Báo giá gốc tận bến qua Hotline/Zalo <strong>{STORE_PHONE_DISPLAY}</strong>
            </span>
          </div>
        </div>

        {/* Cart Items List */}
        <div
          id="cartItemList"
          className="flex-1 overflow-y-auto p-4 sm:p-5 divide-y divide-light-outline-variant"
        >
          {cart.length === 0 ? (
            <div className="py-14 text-center text-light-on-surface/60 space-y-3">
              <div className="w-16 h-16 rounded-full bg-light-surface-container mx-auto flex items-center justify-center text-light-outline">
                <span className="material-symbols-outlined text-[36px]">
                  shopping_bag
                </span>
              </div>
              <div>
                <p className="font-headline text-title-sm font-bold text-light-primary">
                  Giỏ hàng của bạn đang trống
                </p>
                <p className="mt-1 font-body text-body-sm text-light-on-surface/60 max-w-xs mx-auto">
                  Hãy chọn các mặt hàng hải sản tươi ngon tại vựa hoặc gọi trực tiếp Hotline/Zalo{' '}
                  <strong>{STORE_PHONE_DISPLAY}</strong> để được tư vấn nhanh nhất.
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="mt-2 px-5 py-2.5 rounded-DEFAULT bg-light-primary text-white text-label-sm font-label font-bold cursor-pointer"
              >
                Chọn hải sản ngay
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="py-3.5 flex items-center gap-3">
                <div className="w-16 h-16 rounded-md bg-light-surface-container flex-shrink-0 overflow-hidden border border-light-outline-variant">
                  <ResilientImage
                    src={item.img}
                    alt={item.name}
                    title={`${item.name} - Hải Sản Yến Hải`}
                    width={64}
                    height={64}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-title text-title-sm font-semibold text-light-primary truncate">
                    {item.name}
                  </h4>
                  {item.prepNote && (
                    <p className="text-[11px] text-emerald-700 font-medium truncate">
                      ✓ {item.prepNote}
                    </p>
                  )}
                  <p className="font-body text-body-sm text-light-on-surface/60">
                    Đơn vị: {item.unit.replace('/', '').trim()}
                  </p>
                  <span className="font-headline text-label-md font-bold text-accent">
                    Giá: Liên hệ
                  </span>
                </div>
                <div className="flex items-center border border-light-outline-variant rounded-md bg-light-surface-container">
                  <button
                    type="button"
                    onClick={() => onUpdateQty(item.id, -1)}
                    aria-label={`Giảm số lượng ${item.name}`}
                    className="px-2.5 py-1 text-body-sm hover:bg-light-outline-variant cursor-pointer font-bold"
                  >
                    -
                  </button>
                  <span className="px-2.5 text-label-sm font-bold text-light-primary tabular-nums">
                    {item.qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => onUpdateQty(item.id, 1)}
                    aria-label={`Tăng số lượng ${item.name}`}
                    className="px-2.5 py-1 text-body-sm hover:bg-light-outline-variant cursor-pointer font-bold"
                  >
                    +
                  </button>
                </div>
              </div>
            ))
          )}

          {/* Quick Quote Summary & Direct Zalo Send Panel */}
          {showQuotePreview && cart.length > 0 && (
            <div
              id="cartQuoteSummaryBox"
              role="region"
              aria-label="Danh sách hải sản cần báo giá qua Zalo"
              className="mt-4 p-4 rounded-lg bg-sky-50 border border-sky-200 text-sky-950 space-y-2.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-ocean-blue text-[20px] shrink-0">
                    assignment_turned_in
                  </span>
                  <h3 className="font-headline text-title-sm font-bold text-light-primary">
                    Đã sao chép danh sách gửi Zalo
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowQuotePreview(false)}
                  aria-label="Ẩn bảng xem trước danh sách báo giá"
                  className="text-xs font-label text-light-on-surface/60 hover:text-light-primary cursor-pointer"
                >
                  Ẩn
                </button>
              </div>
              <pre className="p-2.5 rounded bg-white border border-sky-200/80 text-[11px] font-body text-light-on-surface whitespace-pre-wrap leading-relaxed max-h-36 overflow-y-auto">
                {quoteMessage}
              </pre>
              <div className="flex items-center gap-2 pt-0.5">
                <a
                  href={STORE_ZALO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 px-3 rounded-DEFAULT bg-ocean-blue hover:bg-ocean-blue/90 text-white font-label text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px]">
                    open_in_new
                  </span>
                  <span>Mở Zalo Dán &amp; Gửi Ngay</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyZaloOrder}
                  className="py-2 px-3 rounded-DEFAULT bg-white hover:bg-sky-100 border border-sky-300 text-ocean-blue font-label text-xs font-bold cursor-pointer transition-colors"
                >
                  {copiedZalo ? 'Đã chép!' : 'Chép lại'}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="p-4 sm:p-5 border-t border-light-outline-variant bg-light-surface-container space-y-4">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-body-sm text-light-on-surface/70">
              <span>Số lượng món đã chọn:</span>
              <span
                id="cartSubtotal"
                className="font-headline text-label-md font-semibold text-light-primary tabular-nums"
              >
                {totals.totalItems} phần
              </span>
            </div>
            <div className="flex items-baseline justify-between pt-2 border-t border-light-outline-variant">
              <span className="font-headline text-title-md font-bold text-light-primary">
                Báo giá đơn hàng:
              </span>
              <span
                id="cartGrandTotal"
                className="font-headline text-headline-md font-extrabold text-accent"
              >
                Giá: Liên hệ
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <button
              type="button"
              onClick={handleCopyZaloOrder}
              className="w-full py-3 rounded-DEFAULT bg-accent hover:bg-accent-hover text-white font-label text-label-md font-bold flex items-center justify-center gap-2 cursor-pointer shadow-sm transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">
                {copiedZalo ? 'check_circle' : 'content_paste_go'}
              </span>
              <span>
                {copiedZalo
                  ? 'Đã Chép Danh Sách — Bấm Mở Zalo Ngay'
                  : 'Gửi Danh Sách Báo Giá Qua Zalo'}
              </span>
            </button>

            <div className="grid grid-cols-2 gap-2">
              <a
                href={`tel:${STORE_PHONE}`}
                className="py-2.5 px-2 rounded-DEFAULT bg-fresh-green hover:bg-fresh-green/90 text-white font-label text-label-sm font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">
                  call
                </span>
                <span>Gọi {STORE_PHONE_DISPLAY}</span>
              </a>
              <a
                href={STORE_ZALO_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  if (cart.length > 0) handleCopyZaloOrder();
                }}
                className="py-2.5 px-2 rounded-DEFAULT bg-ocean-blue hover:bg-ocean-blue/90 text-white font-label text-label-sm font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">
                  chat
                </span>
                <span>{copiedZalo ? 'Đã chép giỏ Zalo!' : 'Chat Zalo Báo Giá'}</span>
              </a>
            </div>

            <a
              href={STORE_FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2 px-3 rounded-DEFAULT bg-[#1877F2] hover:bg-[#1877F2]/90 text-white font-label text-label-sm font-semibold flex items-center justify-center gap-1.5 transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">
                thumb_up
              </span>
              <span>Nhắn tin qua Facebook Hải Sản Yến Hải</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
