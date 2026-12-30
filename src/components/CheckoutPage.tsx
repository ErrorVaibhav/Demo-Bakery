import { useMemo, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  Building2,
  Check,
  CreditCard,
  Lock,
  MapPin,
  Minus,
  Plus,
  Smartphone,
  Store,
  Trash2,
} from 'lucide-react';
import { BAKERY_INFO, PICKUP_SLOTS, formatPrice } from '../data/menu';
import {
  ORDER_CHANNELS,
  PAYMENT_METHOD_LABELS,
  computeBillTotals,
  getUpcomingBakeryDays,
  type BagLineItem,
  type InvoiceRecord,
  type OrderChannel,
  type PaymentMethodId,
} from '../types/billing';
import { ResilientImage } from './ResilientImage';

interface CheckoutPageProps {
  items: BagLineItem[];
  onBack: () => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onCompleteOrder: (invoice: InvoiceRecord) => void;
}

const UPI_APPS = ['Google Pay', 'PhonePe', 'Paytm'] as const;
const BANKS = ['HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Axis Bank', 'Kotak Mahindra Bank'] as const;

function formatCardNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

function formatExpiry(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

export function CheckoutPage({
  items,
  onBack,
  onUpdateQuantity,
  onRemoveItem,
  onCompleteOrder,
}: CheckoutPageProps) {
  const bakeryDays = useMemo(() => getUpcomingBakeryDays(), []);

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [pickupDay, setPickupDay] = useState(bakeryDays[0]);
  const [pickupSlot, setPickupSlot] = useState<string>(PICKUP_SLOTS[1]);
  const [orderChannel, setOrderChannel] = useState<OrderChannel>(ORDER_CHANNELS[0]);
  const [specialNotes, setSpecialNotes] = useState('');

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>('upi');
  const [upiApp, setUpiApp] = useState<string>(UPI_APPS[0]);
  const [upiId, setUpiId] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [selectedBank, setSelectedBank] = useState<string>(BANKS[0]);

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const rawSubtotal = items.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0);
  const totals = computeBillTotals(rawSubtotal);
  const totalCount = items.reduce((sum, entry) => sum + entry.quantity, 0);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (items.length === 0) return;

    if (!customerName.trim() || !customerPhone.trim()) {
      setErrorMessage('Please enter your full name and phone number to continue.');
      return;
    }

    let paymentDetail = 'Pay by Cash, UPI, or Card at counter';
    let paymentStatus: InvoiceRecord['paymentStatus'] = 'Pending — Pay at Pickup';
    let transactionRef: string | undefined;

    if (paymentMethod === 'upi') {
      const cleanedUpi = upiId.trim();
      if (!cleanedUpi || !cleanedUpi.includes('@')) {
        setErrorMessage('Please enter a valid UPI ID (for example, name@okhdfcbank).');
        return;
      }
      paymentDetail = `${upiApp} · ${cleanedUpi}`;
      paymentStatus = 'Paid';
      transactionRef = `UPI${Date.now().toString().slice(-8)}`;
    } else if (paymentMethod === 'card') {
      const digits = cardNumber.replace(/\D/g, '');
      if (!cardName.trim() || digits.length < 12 || cardExpiry.length < 5 || cardCvv.length < 3) {
        setErrorMessage('Please complete all card details (card number, expiry MM/YY, and CVV).');
        return;
      }
      paymentDetail = `Card ending in ${digits.slice(-4)}`;
      paymentStatus = 'Paid';
      transactionRef = `TXN${Date.now().toString().slice(-8)}`;
    } else if (paymentMethod === 'netbanking') {
      paymentDetail = selectedBank;
      paymentStatus = 'Paid';
      transactionRef = `NB${Date.now().toString().slice(-8)}`;
    }

    setErrorMessage(null);
    setIsSubmitting(true);

    const sequence = Math.floor(1000 + Math.random() * 9000);
    const invoice: InvoiceRecord = {
      invoiceNumber: `INV-BL-${sequence}`,
      orderNumber: `BL-${sequence}`,
      orderedAtIso: new Date().toISOString(),
      orderChannel,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      customerEmail: customerEmail.trim() || undefined,
      pickupDay,
      pickupSlot,
      pickupAddress: BAKERY_INFO.address,
      specialNotes: specialNotes.trim() || undefined,
      paymentMethod,
      paymentMethodLabel: PAYMENT_METHOD_LABELS[paymentMethod],
      paymentDetail,
      paymentStatus,
      transactionRef,
      items: items.map(({ item, quantity }) => ({
        id: item.id,
        name: item.name,
        categoryLabel: item.categoryLabel,
        weight: item.weight,
        unitPrice: item.price,
        quantity,
        lineTotal: item.price * quantity,
      })),
      subtotal: totals.subtotal,
      gstRate: totals.gstRate,
      gstAmount: totals.gstAmount,
      total: totals.total,
    };

    window.setTimeout(() => {
      setIsSubmitting(false);
      onCompleteOrder(invoice);
    }, 350);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      {/* Dedicated Checkout Header */}
      <header className="sticky top-0 z-30 w-full border-b border-outline-variant bg-surface/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-page-margin py-4 flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 font-label text-label-md font-semibold uppercase tracking-wider text-on-surface-variant hover:text-on-surface transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Bakery</span>
          </button>

          <span className="font-label text-label-lg font-semibold uppercase tracking-widest text-on-surface whitespace-nowrap shrink-0">
            BAKER&#39;S LOAF
          </span>

          <span className="inline-flex items-center gap-1.5 text-body-sm text-on-surface-variant whitespace-nowrap shrink-0">
            <Lock className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
            <span className="hidden sm:inline">Checkout &amp; Billing</span>
          </span>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-6 lg:px-page-margin py-10 lg:py-14">
        {items.length === 0 ? (
          <div className="max-w-lg mx-auto my-12 rounded-xl border border-outline-variant bg-surface-container-lowest p-10 text-center flex flex-col items-center gap-4">
            <h1 className="font-headline text-headline-md font-medium text-on-surface">
              Your checkout bag is empty
            </h1>
            <p className="font-body text-body-md text-on-surface-variant">
              Add freshly baked sourdough loaves or pastries before proceeding to billing.
            </p>
            <button
              type="button"
              onClick={onBack}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-7 py-3 font-label text-label-md font-semibold uppercase tracking-wider hover:bg-terracotta-hover transition-colors"
            >
              Browse Today&#39;s Bake
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm font-semibold uppercase tracking-widest text-primary">
                BILLING &amp; PICKUP
              </span>
              <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg font-medium text-on-surface">
                Complete your pre-order
              </h1>
            </div>

            <form
              id="checkout-billing-form"
              onSubmit={handleSubmit}
              noValidate
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* Left Column: Customer, Pickup & Payment */}
              <div className="lg:col-span-7 flex flex-col gap-8">
                {/* 1. Customer Details */}
                <section className="rounded-xl border border-outline-variant bg-surface-container-lowest p-6 sm:p-8 flex flex-col gap-5">
                  <h2 className="font-headline text-headline-sm font-medium text-on-surface">
                    01. Customer Details
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                        Full Name *
                      </span>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Aarav Mehta"
                        className="w-full rounded-[12px] border border-outline-variant bg-surface px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                      />
                    </label>

                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                        Phone Number *
                      </span>
                      <input
                        type="tel"
                        required
                        inputMode="tel"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full rounded-[12px] border border-outline-variant bg-surface px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                      />
                    </label>

                    <label className="sm:col-span-2 flex flex-col gap-1.5">
                      <span className="font-label text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                        Email Address (Optional, printed on invoice)
                      </span>
                      <input
                        type="email"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        placeholder="aarav@example.com"
                        className="w-full rounded-[12px] border border-outline-variant bg-surface px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                      />
                    </label>
                  </div>
                </section>

                {/* 2. Pickup & Order Channel */}
                <section className="rounded-xl border border-outline-variant bg-surface-container-lowest p-6 sm:p-8 flex flex-col gap-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="font-headline text-headline-sm font-medium text-on-surface">
                      02. Pickup Schedule
                    </h2>
                    <span className="inline-flex items-center gap-1.5 text-body-sm text-on-surface-variant">
                      <MapPin className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                      <span>{BAKERY_INFO.address}</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                        Pickup Day
                      </span>
                      <select
                        value={pickupDay}
                        onChange={(e) => setPickupDay(e.target.value)}
                        className="w-full rounded-[12px] border border-outline-variant bg-surface px-4 py-3 font-body text-body-md text-on-surface outline-none focus:border-primary focus:ring-1 focus:ring-primary"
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
                        Pickup Time Window
                      </span>
                      <select
                        value={pickupSlot}
                        onChange={(e) => setPickupSlot(e.target.value)}
                        className="w-full rounded-[12px] border border-outline-variant bg-surface px-4 py-3 font-body text-body-md text-on-surface outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                      >
                        {PICKUP_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="sm:col-span-2 flex flex-col gap-1.5">
                      <span className="font-label text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                        Order Placed Via
                      </span>
                      <select
                        value={orderChannel}
                        onChange={(e) => setOrderChannel(e.target.value as OrderChannel)}
                        className="w-full rounded-[12px] border border-outline-variant bg-surface px-4 py-3 font-body text-body-md text-on-surface outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                      >
                        {ORDER_CHANNELS.map((channel) => (
                          <option key={channel} value={channel}>
                            {channel}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="sm:col-span-2 flex flex-col gap-1.5">
                      <span className="font-label text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                        Slicing or Pickup Notes (Optional)
                      </span>
                      <input
                        type="text"
                        value={specialNotes}
                        onChange={(e) => setSpecialNotes(e.target.value)}
                        placeholder="e.g., Please slice the sourdough loaf thick, pack pastries separately"
                        className="w-full rounded-[12px] border border-outline-variant bg-surface px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                      />
                    </label>
                  </div>
                </section>

                {/* 3. Payment Method */}
                <section className="rounded-xl border border-outline-variant bg-surface-container-lowest p-6 sm:p-8 flex flex-col gap-5">
                  <div className="flex flex-col gap-1">
                    <h2 className="font-headline text-headline-sm font-medium text-on-surface">
                      03. Payment Method
                    </h2>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      Select how you would like to pay for your pickup order. Online payments are
                      simulated for billing preview—no real money is charged.
                    </p>
                  </div>

                  {/* Payment Option Selector */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-label="Payment method">
                    {(
                      [
                        { id: 'upi', label: 'UPI', desc: 'Google Pay, PhonePe, Paytm', Icon: Smartphone },
                        { id: 'card', label: 'Credit / Debit Card', desc: 'Visa, Mastercard, RuPay', Icon: CreditCard },
                        { id: 'netbanking', label: 'Net Banking', desc: 'Major Indian banks', Icon: Building2 },
                        { id: 'pay_at_pickup', label: 'Pay at Pickup', desc: 'Cash, UPI or card at counter', Icon: Store },
                      ] as const
                    ).map(({ id, label, desc, Icon }) => {
                      const active = paymentMethod === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => {
                            setPaymentMethod(id);
                            setErrorMessage(null);
                          }}
                          className={`text-left rounded-[12px] border p-4 flex items-start gap-3 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                            active
                              ? 'border-primary bg-primary-container/40'
                              : 'border-outline-variant bg-surface hover:bg-surface-container'
                          }`}
                        >
                          <Icon
                            className={`w-5 h-5 mt-0.5 shrink-0 ${active ? 'text-primary' : 'text-on-surface-variant'}`}
                            strokeWidth={1.6}
                            aria-hidden="true"
                          />
                          <span className="flex flex-col gap-0.5 min-w-0">
                            <span className="font-title text-body-md font-semibold text-on-surface flex items-center gap-2">
                              {label}
                              {active && <Check className="w-3.5 h-3.5 text-primary" strokeWidth={2.5} aria-hidden="true" />}
                            </span>
                            <span className="font-body text-body-sm text-on-surface-variant">
                              {desc}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Conditional Payment Fields */}
                  <div className="border-t border-outline-variant pt-5">
                    {paymentMethod === 'upi' && (
                      <div className="flex flex-col gap-4">
                        <div className="flex flex-wrap items-center gap-2">
                          {UPI_APPS.map((app) => {
                            const selected = upiApp === app;
                            return (
                              <button
                                key={app}
                                type="button"
                                onClick={() => setUpiApp(app)}
                                className={`rounded-full px-4 py-1.5 font-label text-label-md font-semibold whitespace-nowrap transition-colors ${
                                  selected
                                    ? 'bg-primary text-on-primary'
                                    : 'border border-outline-variant bg-surface text-on-surface hover:bg-surface-container'
                                }`}
                              >
                                {app}
                              </button>
                            );
                          })}
                        </div>
                        <label className="flex flex-col gap-1.5">
                          <span className="font-label text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                            UPI ID *
                          </span>
                          <input
                            type="text"
                            value={upiId}
                            onChange={(e) => setUpiId(e.target.value)}
                            placeholder="yourname@okhdfcbank"
                            className="w-full rounded-[12px] border border-outline-variant bg-surface px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                          />
                        </label>
                      </div>
                    )}

                    {paymentMethod === 'card' && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <label className="sm:col-span-2 flex flex-col gap-1.5">
                          <span className="font-label text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                            Name on Card *
                          </span>
                          <input
                            type="text"
                            value={cardName}
                            onChange={(e) => setCardName(e.target.value)}
                            placeholder="Aarav Mehta"
                            className="w-full rounded-[12px] border border-outline-variant bg-surface px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                          />
                        </label>

                        <label className="sm:col-span-2 flex flex-col gap-1.5">
                          <span className="font-label text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                            Card Number *
                          </span>
                          <input
                            type="text"
                            inputMode="numeric"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                            placeholder="4532 1900 8821 4242"
                            className="w-full rounded-[12px] border border-outline-variant bg-surface px-4 py-3 font-body text-body-md text-on-surface tabular-nums placeholder:text-on-surface-variant/60 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                          />
                        </label>

                        <label className="flex flex-col gap-1.5">
                          <span className="font-label text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                            Expiry (MM/YY) *
                          </span>
                          <input
                            type="text"
                            inputMode="numeric"
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                            placeholder="08/29"
                            className="w-full rounded-[12px] border border-outline-variant bg-surface px-4 py-3 font-body text-body-md text-on-surface tabular-nums placeholder:text-on-surface-variant/60 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                          />
                        </label>

                        <label className="flex flex-col gap-1.5">
                          <span className="font-label text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                            CVV *
                          </span>
                          <input
                            type="password"
                            inputMode="numeric"
                            maxLength={4}
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                            placeholder="•••"
                            className="w-full rounded-[12px] border border-outline-variant bg-surface px-4 py-3 font-body text-body-md text-on-surface tabular-nums placeholder:text-on-surface-variant/60 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                          />
                        </label>
                      </div>
                    )}

                    {paymentMethod === 'netbanking' && (
                      <label className="flex flex-col gap-1.5">
                        <span className="font-label text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                          Select Your Bank
                        </span>
                        <select
                          value={selectedBank}
                          onChange={(e) => setSelectedBank(e.target.value)}
                          className="w-full rounded-[12px] border border-outline-variant bg-surface px-4 py-3 font-body text-body-md text-on-surface outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                        >
                          {BANKS.map((bank) => (
                            <option key={bank} value={bank}>
                              {bank}
                            </option>
                          ))}
                        </select>
                      </label>
                    )}

                    {paymentMethod === 'pay_at_pickup' && (
                      <p className="font-body text-body-sm text-on-surface-variant">
                        Your bakes will be held under your name during your chosen pickup window.
                        You may settle the invoice via cash, UPI, or card at the bakery counter.
                      </p>
                    )}
                  </div>

                  {errorMessage && (
                    <p className="font-body text-body-sm text-primary" role="alert">
                      {errorMessage}
                    </p>
                  )}
                </section>
              </div>

              {/* Right Column: Sticky Order Summary */}
              <aside className="lg:col-span-5 lg:sticky lg:top-24 rounded-xl border border-outline-variant bg-surface-container-lowest p-6 sm:p-8 flex flex-col gap-6">
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="font-headline text-headline-sm font-medium text-on-surface">
                    Order Summary
                  </h2>
                  <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                    {totalCount} {totalCount === 1 ? 'item' : 'items'}
                  </span>
                </div>

                <ul className="divide-y divide-outline-variant border-y border-outline-variant max-h-[360px] overflow-y-auto pr-1">
                  {items.map(({ item, quantity }) => (
                    <li key={item.id} className="py-4 flex items-center gap-3.5">
                      <div className="w-14 h-14 rounded-[10px] overflow-hidden border border-outline-variant bg-surface-container shrink-0">
                        <ResilientImage
                          src={item.imageUrl}
                          alt={item.imageAlt}
                          fallbackTitle={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col gap-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="font-title text-body-md font-semibold text-on-surface truncate">
                            {item.name}
                          </h3>
                          <span className="font-title text-body-md font-semibold text-on-surface tabular-nums shrink-0">
                            {formatPrice(item.price * quantity)}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-2">
                          <div className="inline-flex items-center rounded-full border border-outline-variant bg-surface">
                            <button
                              type="button"
                              aria-label={`Decrease ${item.name} quantity`}
                              onClick={() => onUpdateQuantity(item.id, -1)}
                              className="inline-flex items-center justify-center w-6 h-6 text-on-surface hover:bg-surface-container rounded-l-full"
                            >
                              <Minus className="w-3 h-3" aria-hidden="true" />
                            </button>
                            <span className="w-6 text-center text-body-sm tabular-nums">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase ${item.name} quantity`}
                              onClick={() => onUpdateQuantity(item.id, 1)}
                              className="inline-flex items-center justify-center w-6 h-6 text-on-surface hover:bg-surface-container rounded-r-full"
                            >
                              <Plus className="w-3 h-3" aria-hidden="true" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            aria-label={`Remove ${item.name}`}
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

                <dl className="flex flex-col gap-2.5 text-body-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-on-surface-variant">Subtotal</dt>
                    <dd className="text-on-surface tabular-nums">{formatPrice(totals.subtotal)}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-on-surface-variant">Packaging &amp; Care</dt>
                    <dd className="text-on-surface">Complimentary</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-on-surface-variant">GST (5%)</dt>
                    <dd className="text-on-surface tabular-nums">{formatPrice(totals.gstAmount)}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-outline-variant pt-3 mt-1 text-title-md">
                    <dt className="font-semibold text-on-surface">Total Payable</dt>
                    <dd className="font-semibold text-on-surface tabular-nums">
                      {formatPrice(totals.total)}
                    </dd>
                  </div>
                </dl>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-6 py-3.5 font-label text-label-lg font-semibold uppercase tracking-wider transition-colors duration-200 hover:bg-terracotta-hover disabled:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {isSubmitting
                    ? 'GENERATING INVOICE…'
                    : paymentMethod === 'pay_at_pickup'
                    ? `CONFIRM PICKUP · ${formatPrice(totals.total)}`
                    : `PAY ${formatPrice(totals.total)} & GET INVOICE`}
                </button>
              </aside>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}
