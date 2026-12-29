import { useMemo, useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
import {
  CAKE_FLAVORS,
  CAKE_SIZES,
  HERO_MEDIA,
  formatPrice,
  type CakeFlavor,
} from '../data/menu';
import { ResilientImage } from './ResilientImage';

interface SavedInquiry {
  reference: string;
  name: string;
  phone: string;
  pickupDate: string;
  sizeLabel: string;
  flavor: CakeFlavor;
  notes: string;
  startingPrice: number;
}

const STORAGE_KEY = 'bakers-loaf-cake-inquiries';

function getMinDateString(): string {
  const date = new Date();
  date.setDate(date.getDate() + 3);
  return date.toISOString().split('T')[0];
}

export function CustomCakeSection() {
  const minDate = useMemo(() => getMinDateString(), []);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [pickupDate, setPickupDate] = useState(minDate);
  const [sizeValue, setSizeValue] = useState(CAKE_SIZES[0].value);
  const [flavor, setFlavor] = useState<CakeFlavor>('Vanilla');
  const [notes, setNotes] = useState('');
  const [submittedInquiry, setSubmittedInquiry] = useState<SavedInquiry | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const selectedSize = CAKE_SIZES.find((option) => option.value === sizeValue) ?? CAKE_SIZES[0];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName || !trimmedPhone || !pickupDate) {
      setErrorMessage('Please enter your name, phone number, and desired pickup date.');
      return;
    }

    setErrorMessage(null);

    const inquiry: SavedInquiry = {
      reference: `CK-${Math.floor(1000 + Math.random() * 9000)}`,
      name: trimmedName,
      phone: trimmedPhone,
      pickupDate,
      sizeLabel: selectedSize.label,
      flavor,
      notes: notes.trim(),
      startingPrice: selectedSize.startingPrice,
    };

    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      localStorage.setItem(STORAGE_KEY, JSON.stringify([inquiry, ...existing].slice(0, 10)));
    } catch {
      // Ignore storage quota issues gracefully
    }

    setSubmittedInquiry(inquiry);
  };

  const handleReset = () => {
    setSubmittedInquiry(null);
    setName('');
    setPhone('');
    setPickupDate(minDate);
    setSizeValue(CAKE_SIZES[0].value);
    setFlavor('Vanilla');
    setNotes('');
    setErrorMessage(null);
  };

  return (
    <section id="custom-orders" className="w-full py-16 lg:py-section bg-surface-container scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-page-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-xl overflow-hidden border border-outline-variant bg-surface-container-lowest items-stretch">
          {/* Left column: Warm rustic photograph of a layered berry naked cake with serif overlay */}
          <div className="lg:col-span-5 relative min-h-[400px] lg:min-h-[580px] bg-inverse-surface overflow-hidden">
            <ResilientImage
              src={HERO_MEDIA.customBerryCake.url}
              alt={HERO_MEDIA.customBerryCake.alt}
              fallbackTitle="Custom Celebration Cakes"
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface via-inverse-surface/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8 lg:p-10 flex flex-col gap-3">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg font-medium text-inverse-on-surface text-balance">
                LET&#39;S BAKE SOMETHING MEMORABLE.
              </h2>
              <p className="font-body text-body-md text-inverse-on-surface/90 max-w-prose text-pretty">
                Seasonal celebration cakes crafted with organic cream, cultured butter, and orchard
                fruit for weddings and intimate gatherings.
              </p>
            </div>
          </div>

          {/* Right column: Clean bordered inquiry form ("DREAM UP A CUSTOM CAKE") */}
          <div className="lg:col-span-7 p-8 lg:p-12 flex flex-col justify-center gap-8">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-sm font-semibold uppercase tracking-widest text-primary">
                CUSTOM CELEBRATIONS
              </span>
              <h3 className="font-headline text-headline-md font-medium text-on-surface">
                DREAM UP A CUSTOM CAKE
              </h3>
            </div>

            {submittedInquiry ? (
              <div className="rounded-xl border border-outline-variant bg-surface p-6 sm:p-8 flex flex-col gap-5">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-on-primary shrink-0">
                    <Check className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
                  </span>
                  <div className="flex flex-col gap-1">
                    <h4 className="font-title text-title-lg font-semibold text-on-surface">
                      Inquiry received — Ref {submittedInquiry.reference}
                    </h4>
                    <p className="font-body text-body-md text-on-surface-variant">
                      Thank you, {submittedInquiry.name}. Our pastry team will reply to{' '}
                      {submittedInquiry.phone} within 24 hours to finalize design details.
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-outline-variant pt-5 text-body-sm">
                  <div>
                    <dt className="font-label text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                      Pickup Date
                    </dt>
                    <dd className="mt-0.5 text-on-surface tabular-nums">
                      {submittedInquiry.pickupDate}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-label text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                      Flavor
                    </dt>
                    <dd className="mt-0.5 text-on-surface">{submittedInquiry.flavor}</dd>
                  </div>
                  <div>
                    <dt className="font-label text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                      Size
                    </dt>
                    <dd className="mt-0.5 text-on-surface">{submittedInquiry.sizeLabel}</dd>
                  </div>
                  <div>
                    <dt className="font-label text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                      Starting Estimate
                    </dt>
                    <dd className="mt-0.5 text-on-surface tabular-nums">
                      From {formatPrice(submittedInquiry.startingPrice)}
                    </dd>
                  </div>
                  {submittedInquiry.notes && (
                    <div className="sm:col-span-2">
                      <dt className="font-label text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                        Dietary &amp; Finish Notes
                      </dt>
                      <dd className="mt-0.5 text-on-surface">{submittedInquiry.notes}</dd>
                    </div>
                  )}
                </dl>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface px-6 py-2.5 font-label text-label-md font-semibold uppercase tracking-wider transition-colors hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    SUBMIT ANOTHER INQUIRY
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5" noValidate>
                {/* Your Name */}
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                    Your Name
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Clara Vance"
                    className="w-full rounded-[12px] border border-outline-variant bg-surface px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </label>

                {/* WhatsApp / Phone */}
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                    WhatsApp / Phone
                  </span>
                  <input
                    type="tel"
                    required
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(555) 234-8910"
                    className="w-full rounded-[12px] border border-outline-variant bg-surface px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </label>

                {/* Pickup Date */}
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                    Pickup Date
                  </span>
                  <input
                    type="date"
                    required
                    min={minDate}
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    className="w-full rounded-[12px] border border-outline-variant bg-surface px-4 py-3 font-body text-body-md text-on-surface tabular-nums outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </label>

                {/* Servings / Size */}
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                    Servings / Size
                  </span>
                  <select
                    value={sizeValue}
                    onChange={(e) => setSizeValue(e.target.value)}
                    className="w-full rounded-[12px] border border-outline-variant bg-surface px-4 py-3 font-body text-body-md text-on-surface outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  >
                    {CAKE_SIZES.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>

                {/* Flavor selector pills */}
                <div className="md:col-span-2 flex flex-col gap-2">
                  <span className="font-label text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                    Flavor
                  </span>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {CAKE_FLAVORS.map((flavorOption) => {
                      const isActive = flavor === flavorOption;
                      return (
                        <button
                          key={flavorOption}
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => setFlavor(flavorOption)}
                          className={`inline-flex items-center justify-center rounded-full px-4 py-2 font-label text-label-md font-semibold whitespace-nowrap transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                            isActive
                              ? 'bg-primary text-on-primary'
                              : 'bg-transparent text-on-surface border border-outline-variant hover:bg-surface-container'
                          }`}
                        >
                          {flavorOption}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Dietary Notes */}
                <label className="md:col-span-2 flex flex-col gap-1.5">
                  <span className="font-label text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                    Dietary Notes
                  </span>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Nut-free, low sugar, or floral finish preferences"
                    className="w-full rounded-[12px] border border-outline-variant bg-surface px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </label>

                {errorMessage && (
                  <p className="md:col-span-2 font-body text-body-sm text-primary" role="alert">
                    {errorMessage}
                  </p>
                )}

                {/* Submit button */}
                <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-8 py-3.5 font-label text-label-lg font-semibold uppercase tracking-wider whitespace-nowrap transition-colors duration-200 hover:bg-terracotta-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    SEND INQUIRY
                  </button>
                  <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                    Starting from {formatPrice(selectedSize.startingPrice)} · 72-hour notice requested
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
