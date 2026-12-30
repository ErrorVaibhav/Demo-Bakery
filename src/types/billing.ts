import { BAKERY_INFO, formatPrice, type BakeryItem } from '../data/menu';

export interface BagLineItem {
  item: BakeryItem;
  quantity: number;
}

export type PaymentMethodId = 'upi' | 'card' | 'netbanking' | 'pay_at_pickup';

export const ORDER_CHANNELS = [
  'Online Pre-Order (Web)',
  'Phone Reservation',
  'In-Store Advance Order',
] as const;

export type OrderChannel = (typeof ORDER_CHANNELS)[number];

export const PAYMENT_METHOD_LABELS: Record<PaymentMethodId, string> = {
  upi: 'UPI',
  card: 'Credit / Debit Card',
  netbanking: 'Net Banking',
  pay_at_pickup: 'Pay at Pickup',
};

export interface InvoiceLineItem {
  id: string;
  name: string;
  categoryLabel: string;
  weight: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface InvoiceRecord {
  invoiceNumber: string;
  orderNumber: string;
  orderedAtIso: string;
  orderChannel: OrderChannel;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  pickupDay: string;
  pickupSlot: string;
  pickupAddress: string;
  specialNotes?: string;
  paymentMethod: PaymentMethodId;
  paymentMethodLabel: string;
  paymentDetail: string;
  paymentStatus: 'Paid' | 'Pending — Pay at Pickup';
  transactionRef?: string;
  items: InvoiceLineItem[];
  subtotal: number;
  gstRate: number;
  gstAmount: number;
  total: number;
}

export const GST_RATE = 0.05;

export function computeBillTotals(subtotal: number) {
  const gstAmount = Math.round(subtotal * GST_RATE);
  const total = subtotal + gstAmount;
  return { subtotal, gstRate: GST_RATE, gstAmount, total };
}

export function getUpcomingBakeryDays(): string[] {
  const days: string[] = [];
  const cursor = new Date();
  cursor.setDate(cursor.getDate() + 1);
  const formatter = new Intl.DateTimeFormat('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  while (days.length < 5) {
    const dow = cursor.getDay();
    // Bakery is open Wednesday (3) through Sunday (0)
    if (dow === 0 || dow >= 3) {
      days.push(formatter.format(cursor));
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

export function formatOrderTimestamp(isoString: string): string {
  try {
    const date = new Date(isoString);
    return new Intl.DateTimeFormat('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(date);
  } catch {
    return isoString;
  }
}

export function buildReceiptText(invoice: InvoiceRecord): string {
  const divider = '--------------------------------------------------';
  const itemLines = invoice.items.map(
    (line) =>
      `${line.quantity}x ${line.name} (${formatPrice(line.unitPrice)} each)  —  ${formatPrice(
        line.lineTotal
      )}`
  );

  const lines = [
    `${BAKERY_INFO.name.toUpperCase()} — ARTISAN SOURDOUGH BAKERY`,
    BAKERY_INFO.address,
    BAKERY_INFO.hours,
    divider,
    `Invoice No:      ${invoice.invoiceNumber}`,
    `Order No:        ${invoice.orderNumber}`,
    `Time of Order:   ${formatOrderTimestamp(invoice.orderedAtIso)}`,
    `Order Channel:   ${invoice.orderChannel}`,
    `Status:          ${invoice.paymentStatus}`,
    divider,
    `Customer:        ${invoice.customerName}`,
    `Phone:           ${invoice.customerPhone}`,
    ...(invoice.customerEmail ? [`Email:           ${invoice.customerEmail}`] : []),
    `Pickup Window:   ${invoice.pickupDay}, ${invoice.pickupSlot}`,
    `Pickup Address:  ${invoice.pickupAddress}`,
    `Payment Method:  ${invoice.paymentMethodLabel} (${invoice.paymentDetail})`,
    ...(invoice.transactionRef ? [`Transaction Ref: ${invoice.transactionRef}`] : []),
    ...(invoice.specialNotes ? [`Notes:           ${invoice.specialNotes}`] : []),
    divider,
    'ITEMS',
    ...itemLines,
    divider,
    `Subtotal:        ${formatPrice(invoice.subtotal)}`,
    `Packaging:       Complimentary`,
    `GST (5%):        ${formatPrice(invoice.gstAmount)}`,
    `Total Amount:    ${formatPrice(invoice.total)}`,
    divider,
    'Please present this invoice number at the counter when picking up your bake.',
  ];

  return lines.join('\n');
}
