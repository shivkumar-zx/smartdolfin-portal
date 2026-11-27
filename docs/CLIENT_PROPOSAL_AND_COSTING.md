# 📄 Client Proposal & Cost Estimation
**Project:** Smart Dolfin B2B Corporate Employee Portal  
**Prepared For:** Smart Dolfin Management  
**Prepared By:** Development & Architecture Team  
**Date:** November 2026  

---

## 1. Executive Summary
Smart Dolfin has established a strong digital presence at `https://thesmartdolfin.com/`. To scale corporate sales, this project introduces a dedicated **B2B Corporate Portal**. 

This portal enables Smart Dolfin to partner with corporate clients (enterprises, companies, agencies) and offer their employees an exclusive platform to request or purchase products. Company HR/Management retains full oversight through an **instant email & dashboard approval workflow**, ensuring no order reaches Smart Dolfin without company authorization.

---

## 2. What Your Client Gets (Deliverables & Features)

### 🏢 For Partner Companies (Their HR & Business Owners)
- **Private Company Portal**: A dedicated workspace completely isolated from other companies. Company A will never see Company B's employees, orders, or data.
- **1-Click Email Approval**: When an employee selects products, HR receives an email with order details and single-click **"Approve"** or **"Reject"** buttons. No complicated logins required to approve an urgent request!
- **Company Management Dashboard**: HR can view monthly spending, list of approved orders, and invite/remove employees with one click.

### 👥 For Corporate Employees
- **Exclusive Product Catalog**: Clean storefront with category filtering, instant keyword search, and stock visibility.
- **Request / Requisition Cart**: Employees select approved items and submit for HR review with an optional note or justification.
- **Order Tracking & Personal History**: Live status updates (`Pending HR Approval` ➔ `Approved` ➔ `Dispatched by Smart Dolfin`).

### 👑 For Smart Dolfin Team (Super Admin)
- **Central Master Inventory**: Add/edit products, stock counts, categories, and B2B pricing.
- **Corporate Client Directory**: Onboard new client companies and generate onboarding links in seconds.
- **Consolidated Fulfillment Desk**: All approved orders from all companies land in one clean order desk for dispatch and billing.
- **Executive Analytics**: Live graphs showing total monthly order value, top-selling items, and company requisition activity.

---

## 3. Clear Breakdown of Hosting & Running Costs
*(You do not need to buy expensive, complicated servers! We have designed this to run with near-zero or very low upfront monthly costs.)*

### 💡 Starting / Launch Tier (Virtually Free or Minimal)
During initial launch and user testing, the system can operate on generous cloud developer tiers:

| Service | Provider | Starting Cost | What it covers |
| :--- | :--- | :---: | :--- |
| **Portal Web Hosting** | Vercel | **$0 / mo** | Global edge network, automatic SSL security certificate, high speed. |
| **Database & Auth** | Supabase (PostgreSQL) | **$0 / mo** | Up to 500 MB database and 50,000 active users. |
| **Email Delivery System** | Resend / SendGrid | **$0 / mo** | Up to 3,000 transactional emails/month (more than enough for initial launch). |
| **Subdomain Setup** | Your Existing Domain | **$0** | Runs on `portal.thesmartdolfin.com` using your existing domain. |
| **Total Monthly Server Cost at Launch** | | **$0 / month** | **No expensive server bills required to start!** |

---

### 🚀 Production Scaling Tier (When Handling High Volume)
When multiple corporate clients are active and hundreds of orders are flowing weekly:

| Service | Provider | Monthly Cost | Capacity |
| :--- | :--- | :---: | :--- |
| **Application Hosting** | Vercel Pro | **$20 / mo** | High bandwidth, dedicated team support, commercial SLA. |
| **Database Storage** | Supabase Pro | **$25 / mo** | 8 GB storage, daily automated backups, 7-day point-in-time recovery. |
| **Email Delivery (Bulk)** | Resend Pro | **$20 / mo** | 50,000 emails/month with dedicated delivery reputation. |
| **Estimated Total Ongoing Cost** | | **~$45 – $65 / mo** | Completely covers dozens of companies and thousands of employees. |

---

## 4. Development Investment & Packages

### Package A: Core MVP (Recommended for Fast Launch)
*Covers the complete 3-role portal, inventory catalog with filters, 1-click email approvals, dashboards, and security isolation.*
- **Delivery Timeline**: 5 to 6 Weeks
- **One-Time Development Fee**: **$4,500 USD** (or local currency equivalent)
- **Payment Structure**:
  - **30% Advance** to start development.
  - **30% Milestone 1** (Catalog, Multi-Company Authentication, and UI ready for review).
  - **30% Milestone 2** (Email approval flow, checkout, and admin dashboards complete).
  - **10% Final Launch** (Production deployment on `portal.thesmartdolfin.com`, testing, and team training).

### Package B: Advanced Corporate Package
*Includes all MVP features PLUS company-specific discount pricing tiers, monthly employee spending allowances, and automated branded PDF invoice generation.*
- **Delivery Timeline**: 7 to 8 Weeks
- **One-Time Development Fee**: **$6,800 USD**

---

## 5. Ongoing Maintenance & Support Retainer (Optional)
To keep the system running smoothly post-launch:
- **Fee**: **$200 / month**
- **Includes**:
  - Monthly database backups and health monitoring.
  - Transactional email delivery and DNS verification monitoring.
  - Bug fixes and minor visual or copy adjustments (up to 5 hours/month).
  - Priority developer availability for questions.

