export type DemoTab =
  | 'dashboard'
  | 'catalogue'
  | 'vendors'
  | 'clients'
  | 'shop'
  | 'cart'
  | 'orders'
  | 'approvals'
  | 'purchase-orders'
  | 'inventory'
  | 'finance'
  | 'reports';

export interface CatalogueItem {
  id: string;
  sku: 'LAP-001' | 'PRN-001' | 'NET-001' | 'FUR-001' | 'UPS-001' | 'CCTV-001';
  name: string;
  category: 'IT Hardware' | 'Networking' | 'Office Furniture' | 'Power & Security';
  unit: string;
  taxRate: number; // percentage e.g. 18
  specSummary: string;
}

export interface DemoVendor {
  id: string;
  name: string;
  city: string;
  paymentTerms: string;
  rating: string;
  specialty: string;
}

export interface VendorOffer {
  id: string;
  itemId: string;
  vendorId: string;
  unitPrice: number;
  moq: number;
  leadTimeDays: number;
  stockAvailable: number;
}

export interface DemoClient {
  id: string;
  name: string;
  industry: string;
  city: string;
  costCenter: string;
}

export interface CartItem {
  itemId: string;
  vendorId: string;
  quantity: number;
}

export interface OrderLineItem {
  itemId: string;
  sku: string;
  itemName: string;
  category: string;
  vendorId: string;
  vendorName: string;
  quantity: number;
  unitPrice: number;
  taxRate: number;
  lineSubtotal: number;
  lineTax: number;
  lineTotal: number;
}

export type OrderStatus = 'Pending Approval' | 'Approved' | 'Rejected';

export interface DemoOrder {
  id: string;
  orderNumber: string;
  clientId: string;
  clientName: string;
  status: OrderStatus;
  createdAt: string;
  items: OrderLineItem[];
  subtotal: number;
  taxAmount: number;
  total: number;
  decisionNote?: string;
}

export type PurchaseOrderStatus = 'Issued' | 'Received';

export interface DemoPurchaseOrder {
  id: string;
  poNumber: string;
  orderNumber: string;
  vendorId: string;
  vendorName: string;
  clientName: string;
  status: PurchaseOrderStatus;
  createdAt: string;
  items: OrderLineItem[];
  subtotal: number;
  taxAmount: number;
  total: number;
}

export interface InventoryRecord {
  itemId: string;
  sku: string;
  name: string;
  category: string;
  physical: number;
  reserved: number;
  received: number;
  delivered: number;
  rejected: number;
  damaged: number;
}

export type FinanceDocType = 'Vendor Bill' | 'Client Invoice' | 'Debit Note' | 'Credit Note';
export type FinanceStatus = 'Open' | 'Partial' | 'Settled';

export interface FinanceRecord {
  id: string;
  docNumber: string;
  type: FinanceDocType;
  partyName: string;
  reference: string;
  amount: number;
  paidAmount: number;
  status: FinanceStatus;
  date: string;
}

export interface DemoState {
  cart: CartItem[];
  orders: DemoOrder[];
  purchaseOrders: DemoPurchaseOrder[];
  inventory: InventoryRecord[];
  finance: FinanceRecord[];
  nextOrderSeq: number;
  nextPoSeq: number;
  nextFinanceSeq: number;
  selectedClientId: string;
}

