import {
  Company,
  INITIAL_PRODUCTS,
  Order,
  OrderItem,
  Product,
  SUPER_ADMIN_ACCOUNT,
  UserSession,
} from './mock-data';

const KEYS = {
  ACTIVE_USER: 'smartdolf_active_user',
  COMPANIES: 'smartdolf_companies',
  EMPLOYEES: 'smartdolf_company_employees',
  ORDERS: 'smartdolf_orders',
  PRODUCTS: 'smartdolf_products',
  CART: 'smartdolf_cart',
};

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function getActiveUser(): UserSession | null {
  if (typeof window === 'undefined') return null;
  return safeParse<UserSession | null>(localStorage.getItem(KEYS.ACTIVE_USER), null);
}

export function setActiveUser(user: UserSession | null): void {
  if (typeof window === 'undefined') return;
  if (!user) {
    localStorage.removeItem(KEYS.ACTIVE_USER);
  } else {
    localStorage.setItem(KEYS.ACTIVE_USER, JSON.stringify(user));
  }
  window.dispatchEvent(new Event('smartdolf_auth_change'));
}

export function getCompanies(): Company[] {
  if (typeof window === 'undefined') return [];
  return safeParse<Company[]>(localStorage.getItem(KEYS.COMPANIES), []);
}

export function saveCompanies(companies: Company[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(KEYS.COMPANIES, JSON.stringify(companies));
}

export function getEmployees(companyId?: string): UserSession[] {
  if (typeof window === 'undefined') return [];
  const all = safeParse<UserSession[]>(localStorage.getItem(KEYS.EMPLOYEES), []);
  if (!companyId) return all;
  return all.filter((e) => e.companyId === companyId);
}

export function saveEmployees(allEmployees: UserSession[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(KEYS.EMPLOYEES, JSON.stringify(allEmployees));
}

export function getOrders(companyId?: string): Order[] {
  if (typeof window === 'undefined') return [];
  const all = safeParse<Order[]>(localStorage.getItem(KEYS.ORDERS), []);
  if (!companyId) return all;
  return all.filter((o) => o.companyId === companyId);
}

export function saveOrders(orders: Order[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(KEYS.ORDERS, JSON.stringify(orders));
}

export function getProducts(): Product[] {
  if (typeof window === 'undefined') return INITIAL_PRODUCTS;
  return safeParse<Product[]>(localStorage.getItem(KEYS.PRODUCTS), INITIAL_PRODUCTS);
}

export function saveProducts(products: Product[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(products));
}

export function getCart(): OrderItem[] {
  if (typeof window === 'undefined') return [];
  return safeParse<OrderItem[]>(localStorage.getItem(KEYS.CART), []);
}

export function saveCart(items: OrderItem[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(KEYS.CART, JSON.stringify(items));
}

export function authenticateUser(
  emailInput: string,
  passwordInput: string
): { success: true; user: UserSession } | { success: false; error: string } {
  const email = emailInput.trim().toLowerCase();
  const password = passwordInput.trim();

  // 1. Check Super Admin
  if (email === SUPER_ADMIN_ACCOUNT.email.toLowerCase()) {
    if (password !== SUPER_ADMIN_ACCOUNT.password) {
      return { success: false, error: 'Incorrect password for Super Admin.' };
    }
    return { success: true, user: SUPER_ADMIN_ACCOUNT };
  }

  // 2. Check Company Admin accounts
  const companies = getCompanies();
  const matchedCompany = companies.find(
    (c) => c.contactEmail.trim().toLowerCase() === email
  );
  if (matchedCompany) {
    if (matchedCompany.status !== 'ACTIVE') {
      return {
        success: false,
        error: 'This company account is currently suspended. Contact Smart Dolfin.',
      };
    }
    if (password !== matchedCompany.initialPassword) {
      return { success: false, error: 'Incorrect password for this Company Admin account.' };
    }
    return {
      success: true,
      user: {
        id: `company-admin-${matchedCompany.id}`,
        name: matchedCompany.adminName,
        email: matchedCompany.contactEmail,
        role: 'COMPANY_ADMIN',
        companyId: matchedCompany.id,
        companyName: matchedCompany.name,
        department: 'Corporate HR & Administration',
        status: 'ACTIVE',
      },
    };
  }

  // 3. Check Employee accounts
  const employees = getEmployees();
  const matchedEmp = employees.find(
    (e) => e.email.trim().toLowerCase() === email
  );
  if (matchedEmp) {
    if (matchedEmp.status === 'DEACTIVATED') {
      return {
        success: false,
        error: 'Your employee account has been deactivated by your Company HR.',
      };
    }
    const empCompany = companies.find((c) => c.id === matchedEmp.companyId);
    if (empCompany && empCompany.status !== 'ACTIVE') {
      return {
        success: false,
        error: 'Your company portal is currently suspended.',
      };
    }
    if (password !== (matchedEmp.password || 'Worker@2026')) {
      return { success: false, error: 'Incorrect password for this employee account.' };
    }
    return { success: true, user: matchedEmp };
  }

  return {
    success: false,
    error: 'No account found with this email. Ask your Company HR or Smart Dolfin Admin to provision your account.',
  };
}
