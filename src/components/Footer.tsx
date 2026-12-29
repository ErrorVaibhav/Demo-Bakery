import { ArrowUpRight } from 'lucide-react';
import { BAKERY_INFO } from '../data/menu';

export function Footer() {
  return (
    <footer id="visit" className="w-full bg-inverse-surface text-inverse-on-surface py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-page-margin flex flex-col items-center text-center gap-8">
        <div className="flex flex-col items-center gap-2">
          <span className="font-label text-label-sm font-semibold uppercase tracking-widest text-inverse-on-surface/75">
            VISIT THE BAKERY
          </span>
          <p className="font-body text-body-lg text-inverse-on-surface">{BAKERY_INFO.hours}</p>
          <p className="font-body text-body-md text-inverse-on-surface/80">{BAKERY_INFO.address}</p>
          <a
            href={BAKERY_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1.5 font-label text-label-md font-semibold uppercase tracking-widest text-inverse-on-surface underline underline-offset-4 hover:text-primary-container transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-container"
          >
            <span>VIEW ON GOOGLE MAPS</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.7} aria-hidden="true" />
          </a>
        </div>

        <div className="w-full border-t border-inverse-on-surface/15 pt-10 flex flex-col items-center gap-3">
          <p className="font-headline text-display-lg-mobile lg:text-display-lg font-medium tracking-widest text-inverse-on-surface/50 uppercase">
            BAKER&#39;S LOAF
          </p>
          <p className="font-body text-body-sm text-inverse-on-surface/60">
            {BAKERY_INFO.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
