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
  employeeCount: number;
  totalSpend: number;
  status: 'ACTIVE' | 'SUSPENDED';
}

export interface UserSession {
  id: string;
  name: string;
  email: string;
  role: 'SUPER_ADMIN' | 'COMPANY_ADMIN' | 'EMPLOYEE';
  companyId?: string;
  companyName?: string;
  department?: string;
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

export const OFFICIAL_LOGO_URL = scrapedData.logo || 'https://thesmartdolfin.com/wp-content/uploads/2026/06/Smart-Dolphin-270x270-1.png';

export const INITIAL_CATEGORIES: Category[] = (scrapedData.categories as Category[]).filter(c => c.count > 0);

export const INITIAL_PRODUCTS: Product[] = scrapedData.products as Product[];

export const INITIAL_COMPANIES: Company[] = [
  {
    id: 'comp-1',
    name: 'Adani Logistics & Ports Ltd',
    slug: 'adani-logistics',
    contactEmail: 'safety.hr@adani.com',
    employeeCount: 420,
    totalSpend: 845000,
    status: 'ACTIVE',
  },
  {
    id: 'comp-2',
    name: 'Larsen & Toubro Heavy Eng.',
    slug: 'lt-engineering',
    contactEmail: 'procurement@lntecc.com',
    employeeCount: 260,
    totalSpend: 512000,
    status: 'ACTIVE',
  },
  {
    id: 'comp-3',
    name: 'Tata Steel Marine Operations',
    slug: 'tata-steel-marine',
    contactEmail: 'admin@tatasteel.com',
    employeeCount: 175,
    totalSpend: 345000,
    status: 'ACTIVE',
  }
];

export const INITIAL_USERS: UserSession[] = [
  {
    id: 'user-super',
    name: 'Smart Dolfin Master Admin',
    email: 'admin@thesmartdolfin.com',
    role: 'SUPER_ADMIN',
  },
  {
    id: 'user-hr-adani',
    name: 'Rajesh Nair (HSE & HR Head)',
    email: 'safety.hr@adani.com',
    role: 'COMPANY_ADMIN',
    companyId: 'comp-1',
    companyName: 'Adani Logistics & Ports Ltd',
    department: 'Health, Safety & Environment',
  },
  {
    id: 'user-emp-1',
    name: 'Suresh Patil (Dock Supervisor)',
    email: 'suresh.p@adani.com',
    role: 'EMPLOYEE',
    companyId: 'comp-1',
    companyName: 'Adani Logistics & Ports Ltd',
    department: 'Port Operations',
  },
  {
    id: 'user-emp-2',
    name: 'Pooja Iyer (Safety Officer)',
    email: 'pooja.i@adani.com',
    role: 'EMPLOYEE',
    companyId: 'comp-1',
    companyName: 'Adani Logistics & Ports Ltd',
    department: 'Site Inspection',
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-9021',
    companyId: 'comp-1',
    companyName: 'Adani Logistics & Ports Ltd',
    userId: 'user-emp-1',
    userName: 'Suresh Patil (Dock Supervisor)',
    userEmail: 'suresh.p@adani.com',
    userDepartment: 'Port Operations',
    totalAmount: 4397,
    status: 'PENDING_APPROVAL',
    notes: 'Urgent quarterly PPE requisition for dock workers in Zone 4.',
    createdAt: '2026-11-26T10:30:00Z',
    items: [
      {
        productId: INITIAL_PRODUCTS[0]?.id || 'sd-2562',
        productTitle: INITIAL_PRODUCTS[0]?.title || 'Smart Daily–GL',
        quantity: 2,
        unitPrice: INITIAL_PRODUCTS[0]?.price || 799,
        imageUrl: INITIAL_PRODUCTS[0]?.imageUrl || '',
      },
      {
        productId: INITIAL_PRODUCTS[4]?.id || 'sd-2550',
        productTitle: INITIAL_PRODUCTS[4]?.title || 'Smart Forge-SH-BL',
        quantity: 1,
        unitPrice: INITIAL_PRODUCTS[4]?.price || 2799,
        imageUrl: INITIAL_PRODUCTS[4]?.imageUrl || '',
      }
    ]
  },
  {
    id: 'ORD-8942',
    companyId: 'comp-1',
    companyName: 'Adani Logistics & Ports Ltd',
    userId: 'user-emp-2',
    userName: 'Pooja Iyer (Safety Officer)',
    userEmail: 'pooja.i@adani.com',
    userDepartment: 'Site Inspection',
    totalAmount: 3998,
    status: 'APPROVED',
    notes: 'High-visibility safety coveralls for terminal inspection team.',
    createdAt: '2026-11-24T14:15:00Z',
    approvedAt: '2026-11-24T16:00:00Z',
    items: [
      {
        productId: INITIAL_PRODUCTS[1]?.id || 'sd-2561',
        productTitle: INITIAL_PRODUCTS[1]?.title || 'Smart Lite–GL/BL',
        quantity: 2,
        unitPrice: INITIAL_PRODUCTS[1]?.price || 1999,
        imageUrl: INITIAL_PRODUCTS[1]?.imageUrl || '',
      }
    ]
  },
  {
    id: 'ORD-8711',
    companyId: 'comp-2',
    companyName: 'Larsen & Toubro Heavy Eng.',
    userId: 'user-lt-1',
    userName: 'Vikram Mehta',
    userEmail: 'vikram.m@lntecc.com',
    userDepartment: 'Fabrication Yard',
    totalAmount: 5499,
    status: 'DISPATCHED',
    createdAt: '2026-11-20T09:00:00Z',
    approvedAt: '2026-11-20T11:30:00Z',
    items: [
      {
        productId: INITIAL_PRODUCTS[2]?.id || 'sd-2560',
        productTitle: INITIAL_PRODUCTS[2]?.title || 'Smart Grip-GL',
        quantity: 5,
        unitPrice: INITIAL_PRODUCTS[2]?.price || 1099,
        imageUrl: INITIAL_PRODUCTS[2]?.imageUrl || '',
      }
    ]
  }
];
