import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import type { CategoryId } from '../data/menu';

interface HeaderProps {
  bagCount: number;
  onOpenBag: () => void;
  onNavigateCategory: (category: CategoryId) => void;
}

export function Header({ bagCount, onOpenBag, onNavigateCategory }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleCategoryLink = (category: CategoryId) => {
    setMobileMenuOpen(false);
    onNavigateCategory(category);
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-outline-variant bg-surface/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 lg:px-page-margin py-4 lg:py-5 flex items-center justify-between gap-6">
        {/* Left: Minimal wheat/loaf line-icon + BAKER'S LOAF wordmark */}
        <a
          href="#story"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setMobileMenuOpen(false);
          }}
          className="inline-flex items-center gap-3 text-on-surface whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 28 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="text-primary shrink-0"
          >
            <path
              d="M5 18C5 12.4772 9.47715 8 15 8H19C21.7614 8 24 10.2386 24 13V18C24 19.6569 22.6569 21 21 21H8C6.34315 21 5 19.6569 5 18Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M11 11.5L13 15.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M15.5 11.5L17.5 15.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M20 12L21.5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <span className="font-label text-label-lg font-semibold uppercase tracking-widest text-on-surface whitespace-nowrap shrink-0">
            BAKER&#39;S LOAF
          </span>
        </a>

        {/* Center: Clean text links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8">
          <button
            type="button"
            onClick={() => handleCategoryLink('loaves')}
            className="font-label text-label-md font-semibold uppercase tracking-widest text-on-surface-variant hover:text-on-surface transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            OUR BREADS
          </button>
          <button
            type="button"
            onClick={() => handleCategoryLink('viennoiserie')}
            className="font-label text-label-md font-semibold uppercase tracking-widest text-on-surface-variant hover:text-on-surface transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            PASTRIES
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('story')}
            className="font-label text-label-md font-semibold uppercase tracking-widest text-on-surface-variant hover:text-on-surface transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            OUR STORY
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('custom-orders')}
            className="font-label text-label-md font-semibold uppercase tracking-widest text-on-surface-variant hover:text-on-surface transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            CUSTOM ORDERS
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('visit')}
            className="font-label text-label-md font-semibold uppercase tracking-widest text-on-surface-variant hover:text-on-surface transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            VISIT US
          </button>
        </nav>

        {/* Right: Solid terracotta pill button + minimal bag icon */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => scrollToSection('menu')}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-5 py-2.5 font-label text-label-md font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-terracotta-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            PRE-ORDER FOR PICKUP
          </button>

          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`Open pickup bag (${bagCount} items)`}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant bg-surface text-on-surface shrink-0 transition-colors duration-200 hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.6} aria-hidden="true" />
            {bagCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-primary text-on-primary font-label text-[11px] font-semibold flex items-center justify-center tabular-nums">
                {bagCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant bg-surface text-on-surface shrink-0 transition-colors duration-200 hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {mobileMenuOpen ? (
              <X className="w-[18px] h-[18px]" strokeWidth={1.7} aria-hidden="true" />
            ) : (
              <Menu className="w-[18px] h-[18px]" strokeWidth={1.7} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Nav */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-outline-variant bg-surface px-6 py-5 flex flex-col gap-3"
        >
          <button
            type="button"
            onClick={() => handleCategoryLink('loaves')}
            className="text-left py-2 font-label text-label-md font-semibold uppercase tracking-widest text-on-surface-variant hover:text-on-surface"
          >
            OUR BREADS
          </button>
          <button
            type="button"
            onClick={() => handleCategoryLink('viennoiserie')}
            className="text-left py-2 font-label text-label-md font-semibold uppercase tracking-widest text-on-surface-variant hover:text-on-surface"
          >
            PASTRIES
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('story')}
            className="text-left py-2 font-label text-label-md font-semibold uppercase tracking-widest text-on-surface-variant hover:text-on-surface"
          >
            OUR STORY
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('custom-orders')}
            className="text-left py-2 font-label text-label-md font-semibold uppercase tracking-widest text-on-surface-variant hover:text-on-surface"
          >
            CUSTOM ORDERS
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('visit')}
            className="text-left py-2 font-label text-label-md font-semibold uppercase tracking-widest text-on-surface-variant hover:text-on-surface"
          >
            VISIT US
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('menu')}
            className="mt-2 w-full inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-5 py-3 font-label text-label-md font-semibold uppercase tracking-wider hover:bg-terracotta-hover transition-colors"
          >
            PRE-ORDER FOR PICKUP
          </button>
        </nav>
      )}
    </header>
  );
}
