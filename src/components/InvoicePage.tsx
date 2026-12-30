import { ArrowLeft, Check, Download, Printer } from 'lucide-react';
import { BAKERY_INFO, formatPrice } from '../data/menu';
import {
  buildReceiptText,
  formatOrderTimestamp,
  type InvoiceRecord,
} from '../types/billing';

interface InvoicePageProps {
  invoice: InvoiceRecord;
  allInvoices: InvoiceRecord[];
  onSelectInvoice: (invoice: InvoiceRecord) => void;
  onBackToBakery: () => void;
}

export function InvoicePage({
  invoice,
  allInvoices,
  onSelectInvoice,
  onBackToBakery,
}: InvoicePageProps) {
  const handlePrint = () => {
    window.print();
  };

  const handleDownloadText = () => {
    const receipt = buildReceiptText(invoice);
    const blob = new Blob([receipt], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${invoice.invoiceNumber}.txt`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      {/* Top Toolbar (hidden when printing) */}
      <header className="no-print sticky top-0 z-30 w-full border-b border-outline-variant bg-surface/95 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToBakery}
            className="inline-flex items-center gap-2 font-label text-label-md font-semibold uppercase tracking-wider text-on-surface-variant hover:text-on-surface transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Bakery</span>
          </button>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleDownloadText}
              className="inline-flex items-center gap-2 rounded-full border border-outline-variant bg-surface-container-lowest px-4 py-2 font-label text-label-md font-semibold uppercase tracking-wider text-on-surface hover:bg-surface-container transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download</span>
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-5 py-2 font-label text-label-md font-semibold uppercase tracking-wider hover:bg-terracotta-hover transition-colors whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Print Invoice</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-10 lg:py-14 flex flex-col gap-6">
        {/* Confirmation banner (hidden when printing) */}
        <div className="no-print flex flex-wrap items-center justify-between gap-4 pb-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-primary text-on-primary shrink-0">
              <Check className="w-4 h-4" strokeWidth={2.3} aria-hidden="true" />
            </span>
            <div>
              <h1 className="font-headline text-headline-md font-medium text-on-surface">
                Order confirmed &amp; invoiced
              </h1>
              <p className="font-body text-body-sm text-on-surface-variant">
                Present invoice <span className="font-semibold text-on-surface tabular-nums">{invoice.invoiceNumber}</span> when collecting your bake.
              </p>
            </div>
          </div>

          {allInvoices.length > 1 && (
            <label className="flex items-center gap-2 text-body-sm text-on-surface-variant">
              <span className="whitespace-nowrap">Switch invoice:</span>
              <select
                value={invoice.invoiceNumber}
                onChange={(e) => {
                  const found = allInvoices.find((entry) => entry.invoiceNumber === e.target.value);
                  if (found) onSelectInvoice(found);
                }}
                className="rounded-full border border-outline-variant bg-surface-container-lowest px-3.5 py-1.5 font-body text-body-sm text-on-surface outline-none focus:border-primary"
              >
                {allInvoices.map((entry) => (
                  <option key={entry.invoiceNumber} value={entry.invoiceNumber}>
                    {entry.invoiceNumber} · {formatPrice(entry.total)}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>

        {/* Printable Invoice Sheet */}
        <article className="invoice-sheet rounded-xl border border-outline-variant bg-surface-container-lowest p-8 sm:p-12 flex flex-col gap-8">
          {/* Letterhead */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 border-b border-outline-variant pb-8">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2.5 text-on-surface">
                <svg
                  width="24"
                  height="24"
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
                <span className="font-label text-label-lg font-semibold uppercase tracking-widest">
                  BAKER&#39;S LOAF
                </span>
              </div>
              <p className="font-body text-body-sm text-on-surface-variant">{BAKERY_INFO.address}</p>
              <p className="font-body text-body-sm text-on-surface-variant">{BAKERY_INFO.hours}</p>
            </div>

            <div className="sm:text-right flex flex-col gap-1">
              <span className="font-label text-label-sm font-semibold uppercase tracking-widest text-primary">
                TAX INVOICE
              </span>
              <p className="font-title text-title-lg font-semibold text-on-surface tabular-nums">
                {invoice.invoiceNumber}
              </p>
              <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                Order #{invoice.orderNumber} · {invoice.paymentStatus}
              </p>
            </div>
          </div>

          {/* Metadata Grid */}
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5 border-b border-outline-variant pb-8 text-body-sm">
            <div className="flex flex-col gap-0.5">
              <dt className="font-label text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                Billed To
              </dt>
              <dd className="font-semibold text-on-surface">{invoice.customerName}</dd>
              <dd className="text-on-surface-variant tabular-nums">{invoice.customerPhone}</dd>
              {invoice.customerEmail && (
                <dd className="text-on-surface-variant">{invoice.customerEmail}</dd>
              )}
            </div>

            <div className="flex flex-col gap-0.5">
              <dt className="font-label text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                Time of Order
              </dt>
              <dd className="text-on-surface tabular-nums">
                {formatOrderTimestamp(invoice.orderedAtIso)}
              </dd>
              <dt className="mt-2 font-label text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                How Order Was Placed
              </dt>
              <dd className="text-on-surface">{invoice.orderChannel}</dd>
            </div>

            <div className="flex flex-col gap-0.5">
              <dt className="font-label text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                Pickup Schedule
              </dt>
              <dd className="font-semibold text-on-surface">{invoice.pickupDay}</dd>
              <dd className="text-on-surface tabular-nums">{invoice.pickupSlot}</dd>
              <dt className="mt-2 font-label text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
                Payment Method
              </dt>
              <dd className="text-on-surface">{invoice.paymentMethodLabel}</dd>
              <dd className="text-on-surface-variant">{invoice.paymentDetail}</dd>
              {invoice.transactionRef && (
                <dd className="text-on-surface-variant tabular-nums">
                  Ref: {invoice.transactionRef}
                </dd>
              )}
            </div>
          </dl>

          {/* Itemized Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant text-on-surface-variant font-label text-label-sm font-semibold uppercase tracking-wider">
                  <th className="py-3 pr-4">Item</th>
                  <th className="py-3 px-4 text-right whitespace-nowrap">Unit Price</th>
                  <th className="py-3 px-4 text-right whitespace-nowrap">Qty</th>
                  <th className="py-3 pl-4 text-right whitespace-nowrap">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant text-body-md">
                {invoice.items.map((line) => (
                  <tr key={line.id}>
                    <td className="py-4 pr-4">
                      <p className="font-medium text-on-surface">{line.name}</p>
                      <p className="text-body-sm text-on-surface-variant">
                        {line.categoryLabel} · {line.weight}
                      </p>
                    </td>
                    <td className="py-4 px-4 text-right text-on-surface-variant tabular-nums whitespace-nowrap">
                      {formatPrice(line.unitPrice)}
                    </td>
                    <td className="py-4 px-4 text-right text-on-surface tabular-nums whitespace-nowrap">
                      {line.quantity}
                    </td>
                    <td className="py-4 pl-4 text-right font-semibold text-on-surface tabular-nums whitespace-nowrap">
                      {formatPrice(line.lineTotal)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals & Notes */}
          <div className="flex flex-col md:flex-row justify-between gap-8 border-t border-outline-variant pt-6">
            <div className="max-w-sm flex flex-col gap-2 text-body-sm text-on-surface-variant">
              {invoice.specialNotes && (
                <div>
                  <p className="font-label text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant mb-1">
                    Baking / Pickup Notes
                  </p>
                  <p className="text-on-surface">{invoice.specialNotes}</p>
                </div>
              )}
              <p className="pt-1">
                Please collect your order at {invoice.pickupAddress} during your reserved window.
                Freshly baked sourdough is held for 2 hours past the pickup slot.
              </p>
            </div>

            <dl className="w-full md:w-72 flex flex-col gap-2.5 text-body-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-on-surface-variant">Subtotal</dt>
                <dd className="text-on-surface tabular-nums">{formatPrice(invoice.subtotal)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-on-surface-variant">Packaging &amp; Care</dt>
                <dd className="text-on-surface">Complimentary</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-on-surface-variant">GST (5%)</dt>
                <dd className="text-on-surface tabular-nums">{formatPrice(invoice.gstAmount)}</dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-outline-variant pt-3 mt-1 text-title-lg">
                <dt className="font-semibold text-on-surface">
                  {invoice.paymentStatus === 'Paid' ? 'Total Paid' : 'Amount Due'}
                </dt>
                <dd className="font-semibold text-on-surface tabular-nums">
                  {formatPrice(invoice.total)}
                </dd>
              </div>
            </dl>
          </div>
        </article>

        {/* Bottom Action Row (hidden when printing) */}
        <div className="no-print flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            type="button"
            onClick={onBackToBakery}
            className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-8 py-3 font-label text-label-md font-semibold uppercase tracking-wider hover:bg-terracotta-hover transition-colors"
          >
            Return to Storefront
          </button>
        </div>
      </main>
    </div>
  );
}
