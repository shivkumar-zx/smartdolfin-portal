import scrapedData from './scraped-data.json';

export interface Category {
  id: string;
  name: string;
  slug: string;
  count: number;
}

export interface Product {
  id: string;
  sku: string;
  title: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  imageUrl: string;
  isPopular?: boolean;
}

export interface Company {
  id: string;
  name: string;
  slug: string;
  contactEmail: string;
  adminName: string;
  allowedDomain: string;
  initialPassword: string;
  employeeCount: number;
  totalSpend: number;
  status: 'ACTIVE' | 'SUSPENDED';
  createdAt: string;
}

export interface UserSession {
  id: string;
  name: string;
  email: string;
  role: 'SUPER_ADMIN' | 'COMPANY_ADMIN' | 'EMPLOYEE';
  companyId?: string;
  companyName?: string;
  department?: string;
  employeeBadgeId?: string;
  status?: 'ACTIVE' | 'DEACTIVATED';
  password?: string;
}

export interface OrderItem {
  productId: string;
  productTitle: string;
  quantity: number;
  unitPrice: number;
  imageUrl: string;
}

export interface Order {
  id: string;
  companyId: string;
  companyName: string;
  userId: string;
  userName: string;
  userEmail: string;
  userDepartment: string;
  items: OrderItem[];
  totalAmount: number;
  status: 'PENDING_APPROVAL' | 'APPROVED' | 'REJECTED' | 'PROCESSING' | 'DISPATCHED' | 'COMPLETED';
  notes?: string;
  createdAt: string;
  approvedAt?: string;
  rejectionReason?: string;
}

export const OFFICIAL_LOGO_URL =
  scrapedData.logo || 'https://thesmartdolfin.com/wp-content/uploads/2026/06/Smart-Dolphin-270x270-1.png';

export const INITIAL_CATEGORIES: Category[] = (scrapedData.categories as Category[]).filter(
  (c) => c.count > 0
);

export const INITIAL_PRODUCTS: Product[] = scrapedData.products as Product[];

// Master Super Admin account only (no dummy companies, employees, or orders)
export const SUPER_ADMIN_ACCOUNT: UserSession = {
  id: 'user-super-admin',
  name: 'Smart Dolfin Super Admin',
  email: 'admin@thesmartdolfin.com',
  role: 'SUPER_ADMIN',
  status: 'ACTIVE',
  password: 'SmartDolfin@2026',
};

export const INITIAL_COMPANIES: Company[] = [];
export const INITIAL_USERS: UserSession[] = [SUPER_ADMIN_ACCOUNT];
export const INITIAL_ORDERS: Order[] = [];
