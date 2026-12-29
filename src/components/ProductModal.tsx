import { useEffect, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import { formatPrice, type BakeryItem } from '../data/menu';
import { ResilientImage } from './ResilientImage';

interface ProductModalProps {
  item: BakeryItem | null;
  onClose: () => void;
  onAddMultipleToBag: (item: BakeryItem, quantity: number) => void;
}

export function ProductModal({ item, onClose, onAddMultipleToBag }: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [item]);

  useEffect(() => {
    if (!item) return;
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
  }, [item, onClose]);

  if (!item) return null;

  const lineTotal = formatPrice(item.price * quantity);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-deep-espresso/50 backdrop-blur-[2px] animate-overlay-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl border border-outline-variant bg-surface-container-lowest shadow-xl animate-modal-in grid grid-cols-1 md:grid-cols-12">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline-variant bg-surface/95 text-on-surface transition-colors hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <X className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
        </button>

        {/* Image column */}
        <div className="md:col-span-5 bg-surface-container aspect-square md:aspect-auto md:min-h-full overflow-hidden">
          <ResilientImage
            src={item.imageUrl}
            alt={item.imageAlt}
            fallbackTitle={item.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Details column */}
        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 text-body-sm text-on-surface-variant">
              <span>{item.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{item.weight}</span>
              {item.badge && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-primary font-medium">{item.badge}</span>
                </>
              )}
            </div>

            <div className="flex items-baseline justify-between gap-4 pr-6">
              <h2
                id="product-modal-title"
                className="font-headline text-headline-md font-medium text-on-surface text-balance"
              >
                {item.name}
              </h2>
              <span className="font-title text-title-lg font-semibold text-on-surface tabular-nums shrink-0">
                {formatPrice(item.price)}
              </span>
            </div>

            <p className="font-body text-body-md text-on-surface-variant">{item.tastingNotes}</p>

            <dl className="border-t border-outline-variant pt-4 flex flex-col gap-3 text-body-sm">
              <div className="flex flex-col gap-0.5">
                <dt className="font-label text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                  Fermentation
                </dt>
                <dd className="text-on-surface">{item.fermentation}</dd>
              </div>
              <div className="flex flex-col gap-0.5">
                <dt className="font-label text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                  Ingredients
                </dt>
                <dd className="text-on-surface">{item.ingredients}</dd>
              </div>
              <div className="flex flex-col gap-0.5">
                <dt className="font-label text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                  Allergens
                </dt>
                <dd className="text-on-surface">{item.allergens}</dd>
              </div>
            </dl>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-outline-variant">
            <div className="inline-flex items-center rounded-full border border-outline-variant bg-surface">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="inline-flex items-center justify-center w-10 h-10 text-on-surface hover:bg-surface-container rounded-l-full transition-colors disabled:opacity-40"
                disabled={quantity <= 1}
              >
                <Minus className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="w-8 text-center font-title text-title-md font-semibold tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                className="inline-flex items-center justify-center w-10 h-10 text-on-surface hover:bg-surface-container rounded-r-full transition-colors"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onAddMultipleToBag(item, quantity);
                onClose();
              }}
              className="flex-1 min-w-[180px] inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-6 py-3 font-label text-label-md font-semibold uppercase tracking-wider whitespace-nowrap transition-colors duration-200 hover:bg-terracotta-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              ADD TO BAG · <span className="ml-1 tabular-nums">{lineTotal}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
