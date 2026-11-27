# 🛠️ Senior Developer Specification & Technical Flow
**Project:** Smart Dolfin B2B Multi-Tenant Corporate Portal  
**Target Audience:** Lead / Senior Full-Stack Developer  
**Status:** Approved for Architectural Planning  

---

## 1. Stack Evaluation: Next.js vs. Decoupled Architecture

### Should we build this entirely in Next.js?
**Recommendation: YES — Next.js 14+ (App Router) as a unified full-stack application.**

#### Why Next.js Full-Stack is Ideal Here:
1. **Single Repository & Unified Types**: Data types for Products, Orders, and Users are shared between frontend forms (React Hook Form + Zod) and backend APIs without duplicate definitions.
2. **Server Actions & Route Handlers**: Mutations (approving an order, updating stock) can be executed securely server-side without needing a separate standalone Node.js server.
3. **Deployment Simplicity**: A single deploy on Vercel (or a small \$5/mo Docker VPS using Node.js standalone output) serves both UI and backend APIs.
4. **Fast Prototyping**: Standard shadcn/ui components (Radix primitives + Tailwind) give a corporate UI out-of-the-box.

#### Alternative (If Developer Prefers Decoupled):
If your team strictly prefers microservices or decoupled backends:
- **Frontend**: Vite + React + Tailwind CSS + TanStack Query.
- **Backend**: Node.js + Express.js or NestJS + Prisma.
- *Note:* This increases maintenance overhead (2 repos, 2 deployments, CORS setup), so Next.js unified full-stack is strongly recommended for this timeline.

---

## 2. Complete Technical Stack & Libraries

| Category | Primary Choice | Alternative | Package / Library |
| :--- | :--- | :--- | :--- |
| **Framework** | Next.js 14+ (App Router) | Vite + React + Express | `next`, `react`, `react-dom` |
| **Language** | TypeScript | — | `typescript`, `@types/node` |
| **Styling & UI** | Tailwind CSS + shadcn/ui | Chakra UI / Mantine | `tailwindcss`, `lucide-react`, `class-variance-authority` |
| **Form & Validation**| React Hook Form + Zod | Formik + Yup | `react-hook-form`, `@hookform/resolvers`, `zod` |
| **Database & ORM** | PostgreSQL + Prisma ORM | PostgreSQL + Drizzle | `@prisma/client`, `prisma` |
| **Authentication** | NextAuth.js (Auth.js v5) | Supabase Auth | `next-auth@beta`, `@auth/prisma-adapter` |
| **Transactional Email**| **Resend** + React Email | SendGrid | `resend`, `@react-email/components` |
| **Data Visualization**| Recharts or Tremor | Chart.js | `recharts` |
| **File Storage** | Supabase Storage / S3 | Cloudinary | `@aws-sdk/client-s3` |

---

## 3. Project Directory Structure (Next.js App Router)

```text
the-smartdolf-portal/
├── app/
│   ├── (auth)/                     # Auth layouts & pages
│   │   ├── login/page.tsx
│   │   ├── register/page.tsx       # Invite token registration
│   │   └── forgot-password/page.tsx
│   ├── (dashboard)/                # Authenticated layouts with role-based sidebars
│   │   ├── super-admin/            # Smart Dolfin staff only
│   │   │   ├── page.tsx            # Global metrics & graphs
│   │   │   ├── companies/          # Onboarding & client list
│   │   │   ├── inventory/          # Product CRUD & stock
│   │   │   └── orders/             # Master fulfillment desk
│   │   ├── company-admin/          # HR / Company Owner
│   │   │   ├── page.tsx            # Company spend graphs
│   │   │   ├── approvals/          # Pending order approval queue
│   │   │   ├── employees/          # Roster & invitations
│   │   │   └── settings/           # Company profile & billing info
│   │   └── employee/               # Corporate staff
│   │       ├── page.tsx            # Product catalog & filters
│   │       ├── cart/               # Checkout / Requisition submission
│   │       ├── orders/             # Personal order status & history
│   │       └── profile/page.tsx
│   ├── api/
│   │   ├── approvals/              # 1-click email action endpoint (GET/POST)
│   │   ├── webhooks/               # Resend/payment webhooks
│   │   └── auth/[...nextauth]/     # NextAuth handler
│   ├── layout.tsx
│   └── page.tsx                    # Landing / redirect to appropriate dashboard
├── components/
│   ├── ui/                         # shadcn/ui components (button, dialog, input, etc.)
│   ├── emails/                     # React Email templates (ApprovalRequestEmail, etc.)
│   ├── dashboard/                  # Chart cards, metrics cards, table layouts
│   └── catalog/                    # Filter sidebar, product card, search bar
├── lib/
│   ├── prisma.ts                   # Prisma client singleton
│   ├── auth.ts                     # NextAuth configuration & session helpers
│   ├── email.ts                    # Resend client & dispatch helper
│   ├── tokens.ts                   # HMAC signed token generator & verifier
│   └── utils.ts
├── prisma/
│   └── schema.prisma               # Multi-tenant database schema
└── public/
```

---

## 4. Deep-Dive: Email Delivery & 1-Click Approval System
*(Critical: Answering "Make sure mail work")*

### 4.1 DNS Configuration (Guaranteeing 99%+ Inbox Delivery)
To ensure emails never hit Spam/Junk:
1. Set up **Resend** or **SendGrid** with custom sending domain: `mail.thesmartdolfin.com` or `thesmartdolfin.com`.
2. Add the following DNS records to the domain registrar:
   - **SPF**: `v=spf1 include:resend.com ~all`
   - **DKIM**: 3x CNAME records provided by Resend dashboard.
   - **DMARC**: TXT record: `v=DMARC1; p=none; rua=mailto:dmarc-reports@thesmartdolfin.com`.

---

### 4.2 Cryptographically Signed 1-Click Approval Flow

```mermaid
sequenceDiagram
    autonumber
    participant App as Next.js Server Actions
    participant DB as PostgreSQL
    participant Email as Resend API
    actor HR as Company Admin Email Inbox
    participant ApprovalAPI as /api/approvals

    App->>DB: Create Order (Status = PENDING_APPROVAL)
    App->>App: Generate HMAC-SHA256 Token<br/>(orderId + companyId + secret + expiresAt)
    App->>DB: Save hashed token in ApprovalToken table
    App->>Email: Send "Approval Needed" email to HR with signed URL
    Email->>HR: Receives email with [Approve] and [Reject] buttons
    
    HR->>ApprovalAPI: Clicks "Approve" (GET /api/approvals?token=XYZ&action=approve)
    ApprovalAPI->>DB: Verify token exists, not expired, and not already used
    
    alt Token is valid
        ApprovalAPI->>DB: UPDATE Order SET status = 'APPROVED'
        ApprovalAPI->>DB: Mark token as USED
        ApprovalAPI->>DB: Log action in ApprovalAudit table
        ApprovalAPI->>Email: Send confirmation to Employee & Super Admin
        ApprovalAPI-->>HR: Render HTML Success Page: "Order #XYZ Approved Successfully"
    else Token expired or already processed
        ApprovalAPI-->>HR: Render HTML Alert: "This order has already been processed or link expired."
    end
```

### 4.3 Implementation Code Snippet for Token Verification:
```typescript
// lib/tokens.ts
import crypto from 'crypto';

const SECRET_KEY = process.env.APPROVAL_SECRET_KEY!;

export function generateApprovalToken(orderId: string, companyId: string): string {
  const payload = `${orderId}:${companyId}:${Date.now() + 7 * 24 * 60 * 60 * 1000}`; // 7-day validity
  const hmac = crypto.createHmac('sha256', SECRET_KEY).update(payload).digest('hex');
  return Buffer.from(`${payload}:${hmac}`).toString('base64url');
}

export function verifyApprovalToken(token: string): { isValid: boolean; orderId?: string } {
  try {
    const decoded = Buffer.from(token, 'base64url').toString('utf-8');
    const [orderId, companyId, expiresAt, signature] = decoded.split(':');
    
    if (Date.now() > Number(expiresAt)) return { isValid: false }; // Expired
    
    const expectedHmac = crypto.createHmac('sha256', SECRET_KEY).update(`${orderId}:${companyId}:${expiresAt}`).digest('hex');
    if (signature !== expectedHmac) return { isValid: false }; // Tampered

    return { isValid: true, orderId };
  } catch {
    return { isValid: false };
  }
}
```

---

## 5. Multi-Tenant Database Schema (`prisma/schema.prisma`)

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

enum Role {
  SUPER_ADMIN
  COMPANY_ADMIN
  EMPLOYEE
}

enum OrderStatus {
  PENDING_APPROVAL
  APPROVED
  REJECTED
  PROCESSING
  DISPATCHED
  COMPLETED
}

model Company {
  id           String    @id @default(uuid())
  name         String
  slug         String    @unique
  logoUrl      String?
  contactEmail String
  isActive     Boolean   @default(true)
  createdAt    DateTime  @default(now())
  
  users        User[]
  orders       Order[]
}

model User {
  id           String    @id @default(uuid())
  companyId    String?
  company      Company?  @relation(fields: [companyId], references: [id])
  name         String
  email        String    @unique
  passwordHash String
  role         Role      @default(EMPLOYEE)
  department   String?
  createdAt    DateTime  @default(now())
  
  orders       Order[]
}

model Category {
  id        String    @id @default(uuid())
  name      String    @unique
  slug      String    @unique
  products  Product[]
}

model Product {
  id          String      @id @default(uuid())
  categoryId  String
  category    Category    @relation(fields: [categoryId], references: [id])
  sku         String      @unique
  title       String
  description String
  price       Decimal     @db.Decimal(10, 2)
  stock       Int         @default(0)
  imageUrl    String
  isActive    Boolean     @default(true)
  createdAt   DateTime    @default(now())
  
  orderItems  OrderItem[]
}

model Order {
  id          String      @id @default(uuid())
  companyId   String
  company     Company     @relation(fields: [companyId], references: [id])
  userId      String
  user        User        @relation(fields: [userId], references: [id])
  totalAmount Decimal     @db.Decimal(10, 2)
  status      OrderStatus @default(PENDING_APPROVAL)
  notes       String?
  createdAt   DateTime    @default(now())
  
  items       OrderItem[]
  approval    ApprovalLog?
}

model OrderItem {
  id        String   @id @default(uuid())
  orderId   String
  order     Order    @relation(fields: [orderId], references: [id])
  productId String
  product   Product  @relation(fields: [productId], references: [id])
  quantity  Int
  unitPrice Decimal  @db.Decimal(10, 2)
}

model ApprovalLog {
  id         String   @id @default(uuid())
  orderId    String   @unique
  order      Order    @relation(fields: [orderId], references: [id])
  action     String   // "APPROVED" or "REJECTED"
  adminEmail String
  reason     String?
  ipAddress  String?
  createdAt  DateTime @default(now())
}
```

---

## 6. Development Phasing & Sprint Checklist

### Sprint 1: Infrastructure & Auth (Days 1–7)
- [ ] Initialize Next.js 14 project with Tailwind + shadcn/ui.
- [ ] Setup PostgreSQL database on Supabase/Neon and run initial Prisma migrations.
- [ ] Implement NextAuth.js credentials provider + JWT role-based session callback.
- [ ] Build middleware to route `/super-admin/*`, `/company-admin/*`, and `/employee/*` by role.

### Sprint 2: Master Inventory & Company Onboarding (Days 8–15)
- [ ] Super Admin CRUD for Products, Categories, and image upload.
- [ ] Company onboarding form with invite link generation.
- [ ] Employee registration via invite token.

### Sprint 3: Storefront & Requisition Cart (Days 16–22)
- [ ] Employee catalog view with category checkboxes, search input, and stock status.
- [ ] Cart drawer and checkout submission creating `PENDING_APPROVAL` order.

### Sprint 4: The Approval Engine & Email Setup (Days 23–30)
- [ ] Configure Resend DNS on `thesmartdolfin.com` (SPF/DKIM/DMARC).
- [ ] Build React Email template with dynamic product list and Approve/Reject CTA buttons.
- [ ] Build `/api/approvals` endpoint with HMAC validation and status updater.
- [ ] Build HR Dashboard "Pending Approvals" screen for in-app approval.

### Sprint 5: Dashboards, Fulfillment & Final QA (Days 31–38)
- [ ] Integrate Recharts for Super Admin & Company Admin analytics.
- [ ] Build Super Admin order fulfillment status updater (`Processing` ➔ `Dispatched`).
- [ ] End-to-end security penetration test: verify cross-tenant data leak impossibility.
- [ ] Production deployment on Vercel.

