# Recommended Tech Stack & Infrastructure

## 1. Why WordPress is Not Recommended for the Portal
While the main landing website `https://thesmartdolfin.com/` was built on WordPress, using WordPress for this multi-tenant B2B portal introduces serious drawbacks:
- **Plugin Bloat & Security**: Multi-tenancy on WordPress requires fragile multi-site or heavy membership plugins that struggle with complex approval logic and high customization.
- **Data Isolation Risks**: Multi-tenancy must guarantee that corporate client data is never leaked. Relational databases with Row-Level Security offer far superior guarantees.
- **Speed & UX**: A modern dashboard with real-time graphs, search filters, and immediate email triggers is much cleaner, faster, and more professional when built with a dedicated modern application stack.

---

## 2. The Recommended Full-Stack Architecture

| Tier | Technology | Purpose & Justification |
| :--- | :--- | :--- |
| **Frontend Framework** | **Next.js 14+ (App Router, React, TypeScript)** | High performance, server-side rendering for security, fast client navigation. |
| **Styling & UI Kit** | **Tailwind CSS + shadcn/ui** | Clean, minimalist, corporate-grade components (tables, dialogs, badges, sidebars, charts). |
| **State & Data Fetching** | **TanStack Query (React Query) / SWR** | Instant cache invalidation, seamless pagination, and smooth real-time filter updates. |
| **Backend & APIs** | **Next.js API Routes / Node.js Server Actions** | Co-located backend logic, zero boilerplate, strong type-safety end-to-end. |
| **Database** | **PostgreSQL (via Supabase or Neon)** | Rock-solid relational database supporting foreign keys, transactional integrity, and Row-Level Security. |
| **ORM / Query Builder** | **Prisma ORM** or **Drizzle ORM** | Schema migrations, auto-generated TypeScript types, and zero risk of raw SQL injection. |
| **Authentication & RBAC** | **NextAuth.js (Auth.js)** or **Supabase Auth** | Multi-role handling (SuperAdmin, CompanyAdmin, Employee), session management, password resets. |
| **Transactional Email** | **Resend** (paired with React Email) or **SendGrid** | High inbox delivery rates, modern HTML email templates with 1-click approval buttons. |
| **Charts & Visualization** | **Recharts** or **Tremor** | Interactive, elegant graphs (monthly spend, order volume, category breakdown). |
| **File / Media Storage** | **Cloudinary** or **AWS S3 / Supabase Storage** | Fast delivery and automated thumbnail resizing for inventory product photos. |
| **Hosting & CI/CD** | **Vercel** (App) + **Supabase / AWS** (DB) | Zero-downtime deployments, global edge network, automatic SSL certificates. |

---

## 3. Deployment & Environment Topology

```mermaid
flowchart TD
    DNS["Domain: portal.thesmartdolfin.com"] --> VERCEL["Vercel Edge Network"]
    
    subgraph APP_CONTAINER["Next.js Application Layer"]
        UI["React UI (shadcn/ui + Tailwind)"]
        API["API Routes & Server Actions"]
        AUTH["Auth Guards & Role Middleware"]
        UI <--> API
        API <--> AUTH
    end

    VERCEL --> APP_CONTAINER
    
    API <-->|Prisma ORM / Connection Pool| DB[(PostgreSQL Database)]
    API -->|Send Notifications & Tokens| EMAIL["Resend / SendGrid API"]
    API -->|Upload / Fetch Assets| S3["Object Storage (Images)"]
```

