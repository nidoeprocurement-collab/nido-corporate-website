import type {
  CartItem,
  CatalogueItem,
  DemoVendor,
  FinanceRecord,
  InventoryRecord,
  OrderLineItem,
  VendorOffer,
} from '../types/demo';

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function computeAvailableStock(record: Pick<InventoryRecord, 'physical' | 'reserved'>): number {
  return Math.max(0, record.physical - record.reserved);
}

export function computeCartTotals(
  cart: CartItem[],
  catalogue: CatalogueItem[],
  offers: VendorOffer[],
  vendors: DemoVendor[]
): {
  lines: OrderLineItem[];
  subtotal: number;
  taxAmount: number;
  total: number;
  itemCount: number;
} {
  const lines: OrderLineItem[] = [];

  for (const entry of cart) {
    const item = catalogue.find((c) => c.id === entry.itemId);
    const offer = offers.find((o) => o.itemId === entry.itemId && o.vendorId === entry.vendorId);
    const vendor = vendors.find((v) => v.id === entry.vendorId);
    if (!item || !offer || !vendor || entry.quantity <= 0) continue;

    const lineSubtotal = offer.unitPrice * entry.quantity;
    const lineTax = Math.round((lineSubtotal * item.taxRate) / 100);
    const lineTotal = lineSubtotal + lineTax;

    lines.push({
      itemId: item.id,
      sku: item.sku,
      itemName: item.name,
      category: item.category,
      vendorId: vendor.id,
      vendorName: vendor.name,
      quantity: entry.quantity,
      unitPrice: offer.unitPrice,
      taxRate: item.taxRate,
      lineSubtotal,
      lineTax,
      lineTotal,
    });
  }

  const subtotal = lines.reduce((sum, l) => sum + l.lineSubtotal, 0);
  const taxAmount = lines.reduce((sum, l) => sum + l.lineTax, 0);
  const total = subtotal + taxAmount;
  const itemCount = lines.reduce((sum, l) => sum + l.quantity, 0);

  return { lines, subtotal, taxAmount, total, itemCount };
}

export function computeFinanceSummary(records: FinanceRecord[]) {
  const vendorBillsTotal = records
    .filter((r) => r.type === 'Vendor Bill')
    .reduce((sum, r) => sum + r.amount, 0);

  const clientInvoicesTotal = records
    .filter((r) => r.type === 'Client Invoice')
    .reduce((sum, r) => sum + r.amount, 0);

  const adjustmentsTotal = records
    .filter((r) => r.type === 'Debit Note' || r.type === 'Credit Note')
    .reduce((sum, r) => sum + r.amount, 0);

  const totalPaid = records.reduce((sum, r) => sum + r.paidAmount, 0);
  const totalOutstanding = records
    .filter((r) => r.type === 'Vendor Bill' || r.type === 'Client Invoice')
    .reduce((sum, r) => sum + Math.max(0, r.amount - r.paidAmount), 0);

  return {
    vendorBillsTotal,
    clientInvoicesTotal,
    adjustmentsTotal,
    totalPaid,
    totalOutstanding,
  };
}

