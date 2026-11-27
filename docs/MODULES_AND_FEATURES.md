# Detailed Feature & Module Breakdown

This document outlines the detailed UI views, workflows, and technical functionalities across all three tiers of the system.

---

## 1. Super Admin Portal (Smart Dolfin Operations)

### 1.1 Master Dashboard
- **Key Metrics Cards**: Total Active Corporate Clients, Total Orders (This Month), Revenue / Gross Requisition Value, Pending Fulfillments.
- **Top Metrics Graphs**:
  - Requisition volume across companies (Bar chart).
  - Top 5 most ordered products (Pie / Donut chart).
  - Monthly growth trajectory (Line graph).
- **Recent Activity Feed**: Real-time log of approvals and new corporate sign-ups.

### 1.2 Corporate Client Management
- **Company Roster**: List all enrolled companies with status (`Active`, `Suspended`), employee count, total spend.
- **Onboard Company Modal**:
  - Company Legal Name, Slug/Domain.
  - Primary Contact / Company Admin Email & Full Name.
  - Upload Company Logo.
  - Auto-generate initial Admin Invite Link.
- **Company Detail Drawer**: View full roster of employees under that company and their historical orders.

### 1.3 Master Inventory & Catalog Management
- **Product CRUD**:
  - Product Name, SKU, Category (e.g. Apparel, Tech Accessories, Corporate Gifts, Office Supplies).
  - Cost Price (Internal) & B2B Selling Price.
  - Stock Level tracking with "Low Stock" indicators.
  - Rich Text Description & Multi-Image Uploader.
  - Toggle: Active / Archived.
- **Category Management**: Create, edit, and organize product categories.

### 1.4 Master Order & Fulfillment Desk
- Filter orders by Company, Status (`Pending Approval`, `Approved`, `Processing`, `Dispatched`, `Completed`), and Date.
- Action dropdown: Mark as `Processing`, `Dispatched` (with tracking number), or `Completed`.
- Export order history as CSV / Excel for accounting.

---

## 2. Company Admin Portal (Client HR / Company Owner)

### 2.1 Company Dashboard
- **Key Metrics Cards**: Total Orders Placed, Total Company Spend, Active Employees, Pending Approvals Count.
- **Spend & Usage Analytics**:
  - Monthly spending trend (Area chart).
  - Spending breakdown by department / category (Bar chart).
- **Quick Action**: "Review Pending Requests" badge with direct link to approvals.

### 2.2 Approval Center (The Core Workflow)
- **Pending Requisitions Table**:
  - Employee Name & Department.
  - Products Requested & Quantities.
  - Total Request Cost.
  - Submission Date.
- **Actions**:
  - **Approve**: 1-click instant approval -> Notifies Smart Dolfin and employee.
  - **Reject**: Opens modal to enter a rejection reason (e.g., *"Budget exhausted for Q3"*).

### 2.3 Employee Roster & Invitations
- List of all employees registered under the company.
- "Invite Employee" button:
  - Single invite via email.
  - Bulk invite via CSV upload (Email, Full Name, Department).
- Ability to deactivate or revoke access for departed employees.

### 2.4 Company Profile & Settings
- Update Company profile details, billing contact, and notification preferences.
- Security: Change password, view login history.

---

## 3. Employee Portal (End User / Staff)

### 3.1 Product Catalog & Storefront
- **Top Search Bar**: Live auto-suggest search by keyword, title, or SKU.
- **Multi-Filter Sidebar**:
  - Filter by Category (checkboxes).
  - Filter by Price Range (slider).
  - Filter by In-Stock availability.
  - Sort by: "Newest", "Price: Low to High", "Price: High to Low", "Popular".
- **Product Card**: High-res image, title, category tag, price, and "Add to Request" button.
- **Product Detail Modal**: Detailed description, specifications, image gallery, quantity selector.

### 3.2 Request Cart & Checkout
- Slide-over cart displaying selected items, quantities, and subtotal.
- Checkout screen:
  - Delivery address selection (Company Office vs. Home address, depending on company policy).
  - Optional note to HR Admin (e.g., *"Needed for upcoming marketing summit"*).
  - "Submit for Approval" button.

### 3.3 My Orders & Profile
- List of personal past requests with live status badges:
  - 🟡 `Pending HR Approval`
  - 🟢 `Approved by HR (Sent to Fulfillment)`
  - 🔴 `Rejected` (displays rejection reason)
  - 🔵 `Shipped` (includes tracking info)
- Profile page: Change password, update contact phone number.

