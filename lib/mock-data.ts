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

export const INITIAL_CATEGORIES: Category[] = [
  { id: 'cat-1', name: 'Corporate Apparel', slug: 'apparel', count: 8 },
  { id: 'cat-2', name: 'Tech & Electronics', slug: 'tech', count: 6 },
  { id: 'cat-3', name: 'Executive Drinkware', slug: 'drinkware', count: 5 },
  { id: 'cat-4', name: 'Notebooks & Stationery', slug: 'stationery', count: 7 },
  { id: 'cat-5', name: 'Wellness & Welcome Kits', slug: 'kits', count: 4 },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    sku: 'SD-APP-01',
    title: 'Smart Dolfin Premium Embroidered Polo',
    description: 'High-thread-count breathable cotton corporate polo with reinforced collar and custom embroidery branding.',
    price: 1499,
    stock: 250,
    category: 'Corporate Apparel',
    imageUrl: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&auto=format&fit=crop&q=80',
    isPopular: true,
  },
  {
    id: 'prod-2',
    sku: 'SD-APP-02',
    title: 'Executive Weatherproof Bomber Jacket',
    description: 'Water-resistant micro-fleece lined jacket engineered for daily office commutes and international travel.',
    price: 3499,
    stock: 120,
    category: 'Corporate Apparel',
    imageUrl: 'https://images.unsplash.com/photo-1544441893-675973e31985?w=600&auto=format&fit=crop&q=80',
    isPopular: true,
  },
  {
    id: 'prod-3',
    sku: 'SD-ECH-01',
    title: 'Smart Dolfin Active Noise Cancelling Headphones',
    description: 'Studio-quality wireless ANC headphones with 40-hour battery life and dual-device connectivity.',
    price: 4999,
    stock: 85,
    category: 'Tech & Electronics',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80',
    isPopular: true,
  },
  {
    id: 'prod-4',
    sku: 'SD-ECH-02',
    title: 'MagSafe 10,000mAh Fast-Charging Power Bank',
    description: 'Slim metallic magnetic wireless charger with digital LED power percentage display.',
    price: 2199,
    stock: 310,
    category: 'Tech & Electronics',
    imageUrl: 'https://images.unsplash.com/photo-1609592426508-3a95c9603058?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 'prod-5',
    sku: 'SD-DRK-01',
    title: 'Temperature-Retaining Matte Steel Flask (750ml)',
    description: 'Double-walled vacuum insulated flask keeping beverages hot for 18h or chilled for 24h.',
    price: 999,
    stock: 450,
    category: 'Executive Drinkware',
    imageUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&auto=format&fit=crop&q=80',
    isPopular: true,
  },
  {
    id: 'prod-6',
    sku: 'SD-STA-01',
    title: 'Hardbound Vegan Leather Planner & Executive Pen Set',
    description: 'Handcrafted undated goal-tracking journal with 100gsm acid-free ivory paper and rollerball pen.',
    price: 1299,
    stock: 180,
    category: 'Notebooks & Stationery',
    imageUrl: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 'prod-7',
    sku: 'SD-KIT-01',
    title: 'Corporate Day-One Welcome Onboarding Box',
    description: 'Complete employee kit including branded notebook, steel tumbler, tech pouch, and hoodie in a magnetic gift box.',
    price: 5499,
    stock: 60,
    category: 'Wellness & Welcome Kits',
    imageUrl: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600&auto=format&fit=crop&q=80',
    isPopular: true,
  },
  {
    id: 'prod-8',
    sku: 'SD-APP-03',
    title: 'Organic Cotton Crewneck Sweatshirt',
    description: 'Relaxed fit French terry fleece sweatshirt tailored for modern startup office culture.',
    price: 1899,
    stock: 200,
    category: 'Corporate Apparel',
    imageUrl: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600&auto=format&fit=crop&q=80',
  }
];

export const INITIAL_COMPANIES: Company[] = [
  {
    id: 'comp-1',
    name: 'Acme Tech Solutions',
    slug: 'acme-tech',
    contactEmail: 'hr@acmetech.io',
    employeeCount: 142,
    totalSpend: 485000,
    status: 'ACTIVE',
  },
  {
    id: 'comp-2',
    name: 'Globex Financial',
    slug: 'globex',
    contactEmail: 'procurement@globex.com',
    employeeCount: 88,
    totalSpend: 312000,
    status: 'ACTIVE',
  },
  {
    id: 'comp-3',
    name: 'Vertex Media Labs',
    slug: 'vertex-media',
    contactEmail: 'admin@vertexmedia.co',
    employeeCount: 45,
    totalSpend: 165000,
    status: 'ACTIVE',
  }
];

export const INITIAL_USERS: UserSession[] = [
  {
    id: 'user-super',
    name: 'Smart Dolfin Ops Admin',
    email: 'admin@thesmartdolfin.com',
    role: 'SUPER_ADMIN',
  },
  {
    id: 'user-hr-acme',
    name: 'Priya Sharma (HR Lead)',
    email: 'priya@acmetech.io',
    role: 'COMPANY_ADMIN',
    companyId: 'comp-1',
    companyName: 'Acme Tech Solutions',
    department: 'Human Resources',
  },
  {
    id: 'user-emp-1',
    name: 'Rohan Mehta',
    email: 'rohan.m@acmetech.io',
    role: 'EMPLOYEE',
    companyId: 'comp-1',
    companyName: 'Acme Tech Solutions',
    department: 'Engineering',
  },
  {
    id: 'user-emp-2',
    name: 'Ananya Verma',
    email: 'ananya.v@acmetech.io',
    role: 'EMPLOYEE',
    companyId: 'comp-1',
    companyName: 'Acme Tech Solutions',
    department: 'Product & Design',
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-9021',
    companyId: 'comp-1',
    companyName: 'Acme Tech Solutions',
    userId: 'user-emp-1',
    userName: 'Rohan Mehta',
    userEmail: 'rohan.m@acmetech.io',
    userDepartment: 'Engineering',
    totalAmount: 6498,
    status: 'PENDING_APPROVAL',
    notes: 'Approved hardware refresh & remote accessories.',
    createdAt: '2026-11-26T10:30:00Z',
    items: [
      {
        productId: 'prod-3',
        productTitle: 'Smart Dolfin Active Noise Cancelling Headphones',
        quantity: 1,
        unitPrice: 4999,
        imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80',
      },
      {
        productId: 'prod-1',
        productTitle: 'Smart Dolfin Premium Embroidered Polo',
        quantity: 1,
        unitPrice: 1499,
        imageUrl: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&auto=format&fit=crop&q=80',
      }
    ]
  },
  {
    id: 'ORD-8942',
    companyId: 'comp-1',
    companyName: 'Acme Tech Solutions',
    userId: 'user-emp-2',
    userName: 'Ananya Verma',
    userEmail: 'ananya.v@acmetech.io',
    userDepartment: 'Product & Design',
    totalAmount: 2298,
    status: 'APPROVED',
    notes: 'Design team quarterly merchandise allocation.',
    createdAt: '2026-11-24T14:15:00Z',
    approvedAt: '2026-11-24T16:00:00Z',
    items: [
      {
        productId: 'prod-5',
        productTitle: 'Temperature-Retaining Matte Steel Flask (750ml)',
        quantity: 1,
        unitPrice: 999,
        imageUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&auto=format&fit=crop&q=80',
      },
      {
        productId: 'prod-6',
        productTitle: 'Hardbound Vegan Leather Planner & Executive Pen Set',
        quantity: 1,
        unitPrice: 1299,
        imageUrl: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&auto=format&fit=crop&q=80',
      }
    ]
  },
  {
    id: 'ORD-8711',
    companyId: 'comp-2',
    companyName: 'Globex Financial',
    userId: 'user-globex-1',
    userName: 'Vikram Joshi',
    userEmail: 'vikram.j@globex.com',
    userDepartment: 'Wealth Management',
    totalAmount: 5499,
    status: 'DISPATCHED',
    createdAt: '2026-11-20T09:00:00Z',
    approvedAt: '2026-11-20T11:30:00Z',
    items: [
      {
        productId: 'prod-7',
        productTitle: 'Corporate Day-One Welcome Onboarding Box',
        quantity: 1,
        unitPrice: 5499,
        imageUrl: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600&auto=format&fit=crop&q=80',
      }
    ]
  }
];
