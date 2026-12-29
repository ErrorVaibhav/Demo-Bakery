import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Check, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { BAKERY_INFO, PICKUP_SLOTS, formatPrice, type BakeryItem } from '../data/menu';
import { ResilientImage } from './ResilientImage';

export interface BagLineItem {
  item: BakeryItem;
  quantity: number;
}

export interface ConfirmedOrder {
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  pickupDay: string;
  pickupSlot: string;
  total: number;
  itemCount: number;
}

interface BagDrawerProps {
  isOpen: boolean;
  items: BagLineItem[];
  lastOrder: ConfirmedOrder | null;
  onClose: () => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onConfirmOrder: (order: ConfirmedOrder) => void;
  onClearLastOrder: () => void;
}

function getUpcomingBakeryDays(): string[] {
  const days: string[] = [];
  const cursor = new Date();
  cursor.setDate(cursor.getDate() + 1);
  const formatter = new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  while (days.length < 4) {
    const dow = cursor.getDay();
    // Bakery is open Wednesday (3) through Sunday (0)
    if (dow === 0 || dow >= 3) {
      days.push(formatter.format(cursor));
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

export function BagDrawer({
  isOpen,
  items,
  lastOrder,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onConfirmOrder,
  onClearLastOrder,
}: BagDrawerProps) {
  const bakeryDays = useMemo(() => getUpcomingBakeryDays(), []);

  const [pickupDay, setPickupDay] = useState(bakeryDays[0]);
  const [pickupSlot, setPickupSlot] = useState<string>(PICKUP_SLOTS[1]);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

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

  const subtotal = items.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0);
  const totalCount = items.reduce((sum, entry) => sum + entry.quantity, 0);

  const handleCheckout = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) {
      setErrorMessage('Please enter your name and phone number for pickup confirmation.');
      return;
    }
    setErrorMessage(null);
    onConfirmOrder({
      orderNumber: `BL-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      pickupDay,
      pickupSlot,
      total: subtotal,
      itemCount: totalCount,
    });
    setCustomerName('');
    setCustomerPhone('');
  };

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
          {lastOrder ? (
            <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-6 flex flex-col gap-5">
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-primary text-on-primary shrink-0">
                  <Check className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-title text-title-lg font-semibold text-on-surface">
                    Pre-order reserved
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Order <span className="font-semibold text-on-surface tabular-nums">#{lastOrder.orderNumber}</span>{' '}
                    is saved for {lastOrder.customerName}. Pay at the counter during pickup.
                  </p>
                </div>
              </div>

              <dl className="border-t border-outline-variant pt-4 grid grid-cols-1 gap-3 text-body-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-on-surface-variant">Pickup Window</dt>
                  <dd className="text-on-surface font-medium text-right">
                    {lastOrder.pickupDay}, {lastOrder.pickupSlot}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-on-surface-variant">Bakery Location</dt>
                  <dd className="text-on-surface text-right">{BAKERY_INFO.address}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-on-surface-variant">Items Reserved</dt>
                  <dd className="text-on-surface tabular-nums">{lastOrder.itemCount}</dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-outline-variant pt-3">
                  <dt className="font-semibold text-on-surface">Due at Pickup</dt>
                  <dd className="font-semibold text-on-surface tabular-nums">
                    {formatPrice(lastOrder.total)}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => {
                  onClearLastOrder();
                  onClose();
                }}
                className="w-full inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-6 py-3 font-label text-label-md font-semibold uppercase tracking-wider hover:bg-terracotta-hover transition-colors"
              >
                CONTINUE BROWSING
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-12 gap-4">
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
            <>
              {/* Item list */}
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

              {/* Pickup form */}
              <form id="pickup-checkout-form" onSubmit={handleCheckout} className="flex flex-col gap-4" noValidate>
                <div className="grid grid-cols-1 gap-3.5">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                      Pickup Day
                    </span>
                    <select
                      value={pickupDay}
                      onChange={(e) => setPickupDay(e.target.value)}
                      className="w-full rounded-[12px] border border-outline-variant bg-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-on-surface outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    >
                      {bakeryDays.map((day) => (
                        <option key={day} value={day}>
                          {day}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                      Pickup Window
                    </span>
                    <select
                      value={pickupSlot}
                      onChange={(e) => setPickupSlot(e.target.value)}
                      className="w-full rounded-[12px] border border-outline-variant bg-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-on-surface outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    >
                      {PICKUP_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                      Your Name
                    </span>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Clara Vance"
                      className="w-full rounded-[12px] border border-outline-variant bg-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                      Phone Number
                    </span>
                    <input
                      type="tel"
                      required
                      inputMode="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="(555) 234-8910"
                      className="w-full rounded-[12px] border border-outline-variant bg-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                  </label>
                </div>

                {errorMessage && (
                  <p className="font-body text-body-sm text-primary" role="alert">
                    {errorMessage}
                  </p>
                )}
              </form>
            </>
          )}
        </div>

        {/* Sticky Footer when bag has items */}
        {!lastOrder && items.length > 0 && (
          <div className="px-6 py-5 border-t border-outline-variant bg-surface-container-lowest flex flex-col gap-4">
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-body text-body-md text-on-surface-variant">
                Subtotal · Pay at pickup
              </span>
              <span className="font-title text-title-lg font-semibold text-on-surface tabular-nums">
                {formatPrice(subtotal)}
              </span>
            </div>

            <button
              type="submit"
              form="pickup-checkout-form"
              className="w-full inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-6 py-3.5 font-label text-label-lg font-semibold uppercase tracking-wider transition-colors duration-200 hover:bg-terracotta-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              RESERVE FOR PICKUP
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
