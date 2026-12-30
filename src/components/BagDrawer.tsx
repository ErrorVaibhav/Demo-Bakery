import { useEffect } from 'react';
import { ArrowRight, FileText, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatPrice } from '../data/menu';
import {
  computeBillTotals,
  formatOrderTimestamp,
  type BagLineItem,
  type InvoiceRecord,
} from '../types/billing';
import { ResilientImage } from './ResilientImage';

interface BagDrawerProps {
  isOpen: boolean;
  items: BagLineItem[];
  invoices: InvoiceRecord[];
  onClose: () => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onProceedToCheckout: () => void;
  onViewInvoice: (invoice: InvoiceRecord) => void;
}

export function BagDrawer({
  isOpen,
  items,
  invoices,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  onViewInvoice,
}: BagDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const rawSubtotal = items.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0);
  const totals = computeBillTotals(rawSubtotal);
  const totalCount = items.reduce((sum, entry) => sum + entry.quantity, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-deep-espresso/45 backdrop-blur-[2px] animate-overlay-in"
      role="dialog"
      aria-modal="true"
      aria-label="Pickup bag"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside className="relative w-full max-w-md h-full bg-surface border-l border-outline-variant shadow-2xl flex flex-col animate-drawer-in">
        {/* Drawer Header */}
        <div className="px-6 py-5 border-b border-outline-variant flex items-center justify-between gap-4 bg-surface-container-lowest">
          <div className="flex items-center gap-2.5">
            <h2 className="font-headline text-headline-sm font-medium text-on-surface">
              Pickup Bag
            </h2>
            {totalCount > 0 && (
              <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                · {totalCount} {totalCount === 1 ? 'item' : 'items'}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close pickup bag"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline-variant text-on-surface hover:bg-surface-container transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <X className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center py-10 gap-4">
              <div className="w-14 h-14 rounded-full bg-surface-container border border-outline-variant flex items-center justify-center text-on-surface-variant">
                <ShoppingBag className="w-6 h-6" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1.5 max-w-xs">
                <h3 className="font-headline text-headline-sm font-medium text-on-surface">
                  Your pickup bag is empty
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Reserve warm sourdough boules, laminated croissants, and seasonal tarts before
                  they sell out.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="mt-2 inline-flex items-center justify-center rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface px-6 py-2.5 font-label text-label-md font-semibold uppercase tracking-wider hover:bg-surface-container transition-colors"
              >
                BROWSE TODAY&#39;S BAKE
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-outline-variant border-b border-outline-variant">
              {items.map(({ item, quantity }) => (
                <li key={item.id} className="py-4 first:pt-0 flex items-center gap-4">
                  <div className="w-16 h-16 rounded-[10px] overflow-hidden border border-outline-variant bg-surface-container shrink-0">
                    <ResilientImage
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      fallbackTitle={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col gap-1.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-title text-body-md font-semibold text-on-surface truncate">
                        {item.name}
                      </h3>
                      <span className="font-title text-body-md font-semibold text-on-surface tabular-nums shrink-0">
                        {formatPrice(item.price * quantity)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex items-center rounded-full border border-outline-variant bg-surface-container-lowest">
                        <button
                          type="button"
                          aria-label={`Decrease ${item.name} quantity`}
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="inline-flex items-center justify-center w-7 h-7 text-on-surface hover:bg-surface-container rounded-l-full transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="w-7 text-center text-body-sm font-medium tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase ${item.name} quantity`}
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="inline-flex items-center justify-center w-7 h-7 text-on-surface hover:bg-surface-container rounded-r-full transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <button
                        type="button"
                        aria-label={`Remove ${item.name} from bag`}
                        onClick={() => onRemoveItem(item.id)}
                        className="inline-flex items-center gap-1 text-body-sm text-on-surface-variant hover:text-primary transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {/* Recent Invoices (always accessible once an order has been placed) */}
          {invoices.length > 0 && (
            <div className="flex flex-col gap-3 pt-2">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-label text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                  Recent Invoices
                </h3>
                <span className="text-body-sm text-on-surface-variant tabular-nums">
                  {invoices.length}
                </span>
              </div>

              <ul className="flex flex-col gap-2">
                {invoices.slice(0, 5).map((inv) => (
                  <li key={inv.invoiceNumber}>
                    <button
                      type="button"
                      onClick={() => onViewInvoice(inv)}
                      className="w-full text-left rounded-[12px] border border-outline-variant bg-surface-container-lowest px-4 py-3 flex items-center justify-between gap-3 hover:bg-surface-container transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <FileText className="w-4 h-4 text-primary shrink-0" strokeWidth={1.6} aria-hidden="true" />
                        <div className="flex flex-col min-w-0">
                          <span className="font-title text-body-sm font-semibold text-on-surface tabular-nums truncate">
                            {inv.invoiceNumber}
                          </span>
                          <span className="text-[12px] text-on-surface-variant truncate tabular-nums">
                            {formatOrderTimestamp(inv.orderedAtIso)} · {inv.paymentMethodLabel}
                          </span>
                        </div>
                      </div>
                      <span className="font-title text-body-sm font-semibold text-on-surface tabular-nums shrink-0">
                        {formatPrice(inv.total)}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Sticky Footer when bag has items */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-outline-variant bg-surface-container-lowest flex flex-col gap-4">
            <dl className="flex flex-col gap-1.5 text-body-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-on-surface-variant">Subtotal</dt>
                <dd className="text-on-surface tabular-nums">{formatPrice(totals.subtotal)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-on-surface-variant">Estimated GST (5%)</dt>
                <dd className="text-on-surface tabular-nums">{formatPrice(totals.gstAmount)}</dd>
              </div>
              <div className="flex justify-between gap-4 pt-2 border-t border-outline-variant text-title-md">
                <dt className="font-semibold text-on-surface">Total</dt>
                <dd className="font-semibold text-on-surface tabular-nums">
                  {formatPrice(totals.total)}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={onProceedToCheckout}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3.5 font-label text-label-lg font-semibold uppercase tracking-wider transition-colors duration-200 hover:bg-terracotta-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span>PROCEED TO CHECKOUT</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
