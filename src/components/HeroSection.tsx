import { HERO_MEDIA } from '../data/menu';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onExploreMenu: () => void;
  onPreOrderClick: () => void;
}

export function HeroSection({ onExploreMenu, onPreOrderClick }: HeroSectionProps) {
  return (
    <section id="story" className="w-full border-b border-outline-variant">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left column (cream background) */}
        <div className="lg:col-span-6 px-6 lg:px-page-margin py-12 lg:py-16 flex flex-col justify-between gap-10">
          <div className="flex flex-col items-start gap-6">
            {/* Subtle pill badge */}
            <span className="inline-flex items-center gap-2 rounded-full bg-surface-container border border-outline-variant px-4 py-1.5 text-on-surface-variant">
              <span className="font-label text-label-sm font-semibold uppercase tracking-widest">
                ARTISAN BAKERY · EST. 2024
              </span>
            </span>

            {/* Large calm serif headline */}
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg font-medium text-on-surface text-balance">
              Slow-fermented breads, baked before dawn.
            </h1>

            {/* 2-line descriptive subtext */}
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              Stone-milled regional grains, wild sourdough levain, and patient thirty-six-hour cold
              fermentation—shaped by hand for a blistered crust and tender crumb.
            </p>

            {/* Two rounded pill buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={onExploreMenu}
                className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-6 py-3 font-label text-label-lg font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-terracotta-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                EXPLORE TODAY&#39;S BAKE
              </button>

              <button
                type="button"
                onClick={onPreOrderClick}
                className="inline-flex items-center justify-center rounded-full bg-transparent text-on-surface border border-outline-variant px-6 py-3 font-label text-label-lg font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                PRE-ORDER FOR PICKUP
              </button>
            </div>
          </div>

          {/* Rounded horizontal close-up photo of golden artisan sourdough loaves */}
          <div className="w-full rounded-xl overflow-hidden border border-outline-variant bg-surface-container">
            <ResilientImage
              src={HERO_MEDIA.sourdoughLoaves.url}
              alt={HERO_MEDIA.sourdoughLoaves.alt}
              fallbackTitle="Fresh Sourdough Boules"
              className="w-full h-56 lg:h-64 object-cover"
            />
          </div>
        </div>

        {/* Right column: Tall edge-to-edge editorial photograph */}
        <div className="lg:col-span-6 relative min-h-[440px] lg:min-h-[760px] border-t lg:border-t-0 lg:border-l border-outline-variant bg-surface-container overflow-hidden">
          <ResilientImage
            src={HERO_MEDIA.buttercreamCake.url}
            alt={HERO_MEDIA.buttercreamCake.alt}
            fallbackTitle="Artisan Cake & Viennoiserie"
            className="w-full h-full object-cover"
          />
          <div className="absolute top-6 right-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-surface-container-lowest/95 backdrop-blur-sm border border-outline-variant px-4 py-2 text-on-surface">
              <span className="font-label text-label-sm font-semibold uppercase tracking-widest">
                BAKED FRESH DAILY · 100% SOURDOUGH
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
