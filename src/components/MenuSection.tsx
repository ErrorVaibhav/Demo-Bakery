import { Check } from 'lucide-react';
import { CATEGORIES, formatPrice, type BakeryItem, type CategoryId } from '../data/menu';
import { ResilientImage } from './ResilientImage';

interface MenuSectionProps {
  items: BakeryItem[];
  activeCategory: CategoryId;
  onCategoryChange: (category: CategoryId) => void;
  onAddToBag: (item: BakeryItem) => void;
  onSelectItem: (item: BakeryItem) => void;
  recentlyAddedId: string | null;
}

export function MenuSection({
  items,
  activeCategory,
  onCategoryChange,
  onAddToBag,
  onSelectItem,
  recentlyAddedId,
}: MenuSectionProps) {
  const filteredItems =
    activeCategory === 'all' ? items : items.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="w-full py-16 lg:py-section border-b border-outline-variant scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-page-margin flex flex-col gap-10">
        {/* Section header + category filter pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-sm font-semibold uppercase tracking-widest text-on-surface-variant">
              TODAY&#39;S MENU
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg font-medium text-on-surface">
              FRESH FROM THE OVEN
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Bake categories"
            className="flex flex-wrap items-center gap-2.5"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onCategoryChange(category.id)}
                  className={`inline-flex items-center justify-center rounded-full px-5 py-2 font-label text-label-md font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    isActive
                      ? 'bg-primary text-on-primary hover:bg-terracotta-hover'
                      : 'bg-transparent text-on-surface border border-outline-variant hover:bg-surface-container'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4-column card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {filteredItems.map((item) => {
            const isAdded = recentlyAddedId === item.id;
            return (
              <article
                key={item.id}
                className="group rounded-md bg-surface-container-lowest border border-outline-variant p-4 flex flex-col justify-between gap-4 h-full transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="flex flex-col gap-3.5">
                  <button
                    type="button"
                    onClick={() => onSelectItem(item)}
                    aria-label={`View details for ${item.name}`}
                    className="block aspect-square w-full rounded-[12px] bg-surface-container overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <ResilientImage
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      fallbackTitle={item.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  </button>

                  <header className="flex items-baseline justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectItem(item)}
                      className="text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm"
                    >
                      <h3 className="font-title text-title-md font-semibold text-on-surface text-balance group-hover:text-primary transition-colors duration-200">
                        {item.name}
                      </h3>
                    </button>
                    <p className="font-title text-title-md font-semibold text-on-surface tabular-nums shrink-0">
                      {formatPrice(item.price)}
                    </p>
                  </header>

                  <p className="font-body text-body-sm text-on-surface-variant">
                    {item.shortDescription}
                  </p>
                </div>

                <footer className="pt-1">
                  <button
                    type="button"
                    onClick={() => onAddToBag(item)}
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-full py-2.5 px-4 font-label text-label-md font-semibold uppercase tracking-wider whitespace-nowrap transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      isAdded
                        ? 'bg-primary text-on-primary border border-primary'
                        : 'border border-outline-variant bg-surface text-on-surface hover:bg-surface-container'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-3.5 h-3.5" strokeWidth={2.2} aria-hidden="true" />
                        <span>ADDED TO BAG</span>
                      </>
                    ) : (
                      <span>PRE-ORDER</span>
                    )}
                  </button>
                </footer>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
