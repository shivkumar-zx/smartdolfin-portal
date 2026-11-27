# Project Timeline, Hours Breakdown & Cost Proposal

This document is formatted so you can extract sections directly into a formal proposal or quotation for your client (**Smart Dolfin**).

---

## 1. Development Hours Breakdown by Module

| # | Module / Deliverable | Scope of Work | Estimated Hours |
| :-: | :--- | :--- | :-: |
| **1** | **Architecture, Database & Multi-Tenancy** | Database schema setup in PostgreSQL, Prisma ORM integration, Row-Level Security (RLS) policies to ensure strict company data isolation. | 20 – 24 hrs |
| **2** | **Authentication & Role-Based Access Control** | NextAuth setup with 3 distinct roles (Super Admin, Company Admin, Employee). Secure email invite token engine, password reset flows. | 22 – 28 hrs |
| **3** | **Master Inventory & Catalog Engine** | Super Admin CRUD for products & categories. Image upload pipeline. Employee storefront with category filters, dynamic search, and stock tracking. | 28 – 35 hrs |
| **4** | **Requisition & Dual-Channel Approval Engine** | Employee cart & checkout request submission. Signed 1-click email approval tokens (Resend/SendGrid) + in-app HR approval/rejection modal with audit logs. | 32 – 40 hrs |
| **5** | **Dashboards, Analytics & Reporting** | Recharts/Tremor dashboard for Super Admin (global spend, top items) and Company Admin (monthly spend, department breakdown). | 20 – 25 hrs |
| **6** | **Fulfillment Desk & Notifications** | Super Admin order status updater (`Processing` -> `Shipped` -> `Delivered`). Automated transactional email alerts to employees and HR. | 16 – 20 hrs |
| **7** | **Quality Assurance, Security Audit & Launch** | Cross-tenant security vulnerability testing, edge-case validation, responsiveness check on mobile/tablet, DNS and Vercel production deployment. | 18 – 22 hrs |
| **TOTAL** | | **Comprehensive MVP Build** | **156 – 194 Hours** |

---

## 2. Project Delivery Roadmap (6-Week Timeline)

```mermaid
gantt
    title Smart Dolfin B2B Portal Delivery Schedule
    dateFormat  YYYY-MM-DD
    section Week 1
    DB Architecture & Multi-Tenant Setup     :active, w1, 2026-12-01, 7d
    section Week 2
    Authentication & Company Onboarding      :w2, 2026-12-08, 7d
    section Week 3
    Catalog, Inventory & Filtering System    :w3, 2026-12-15, 7d
    section Week 4
    Requisition & Dual Approval Engine       :w4, 2026-12-22, 7d
    section Week 5
    Dashboards, Analytics & Fulfillment Desk :w5, 2026-12-29, 7d
    section Week 6
    QA, Security Testing & Production Launch :w6, 2027-01-05, 7d
```

---

## 3. Client Cost Quotation Packages

When presenting pricing to your client, provide tiered options so they can choose their level of investment:

### Option A: Standard MVP Package (Recommended)
*Includes all core modules listed in the breakdown (Roles, Catalog, Multi-tenancy, Approval Engine, Basic Dashboards).*
- **Timeline**: 5 – 6 Weeks
- **Quoted Price**: **\$4,200 – \$5,500 USD** (or equivalent in your local currency: ~₹3,50,000 – ₹4,50,000 INR)
- **Payment Milestones**:
  - 30% Advance on project kickoff.
  - 30% Upon completion of Catalog & Authentication (Week 3).
  - 30% Upon completion of Approval Engine & Dashboards (Week 5).
  - 10% Upon final deployment, security handover, and training (Week 6).

---

### Option B: Advanced / Enterprise Package
*Includes everything in the MVP PLUS:*
- Custom per-company discounted pricing (Company A sees 10% off, Company B sees 20% off).
- Monthly employee spending allowances / budget caps set by HR.
- Automated branded PDF invoice generation upon order completion.
- CSV bulk employee import tool for HR.
- **Timeline**: 7 – 8 Weeks
- **Quoted Price**: **\$6,500 – \$8,500 USD** (or equivalent in your local currency: ~₹5,50,000 – ₹7,000,000 INR).

---

## 4. Post-Launch Maintenance & Support (Retainer)
Offer an ongoing monthly support package:
- **Price**: **\$200 – \$350 / month**
- **Inclusions**:
  - Server & database uptime monitoring.
  - Transactional email delivery monitoring.
  - Weekly database backups.
  - Up to 5 hours/month of minor UI tweaks, bug fixes, or administrative support.

