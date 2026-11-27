# Project Overview: Smart Dolfin B2B Corporate Portal

## 1. Background & Context
Smart Dolfin (`https://thesmartdolfin.com/`) currently operates as a brand/e-commerce presence. They now want to expand their business into a **B2B Corporate Procurement & Employee Benefits Portal**.

Instead of selling only direct-to-consumer, Smart Dolfin will partner with corporate clients (other companies). These corporate clients want to give their employees an exclusive perk/procurement portal to purchase or request Smart Dolfin products.

---

## 2. The Core Problem & Solution

### The Challenge
- Corporate employers want to allow their employees to select and purchase products, but the company’s HR or business owner needs strict control over approvals and spending.
- The company needs a private space where their employees can browse, order, and submit requests without seeing other companies' transactions or data.
- Once approved by the company's HR/management, the orders must immediately flow to Smart Dolfin's team for bulk fulfillment and B2B invoicing.

### The Solution: Multi-Tenant Corporate Portal
A white-label capable, multi-tenant portal that isolates every corporate client into their own secure "workspace", while centralizing master inventory and order fulfillment under Smart Dolfin's Super Admin control.

---

## 3. User Roles & Hierarchies

```mermaid
graph TD
    SA["Super Admin (Smart Dolfin)"] -->|Creates & Configures| CA["Company Admin (HR / Company Owner)"]
    CA -->|Invites & Approves| EM["Employee (Corporate Staff)"]
    
    subgraph Permissions
        direction TB
        P_SA["Super Admin:<br/>• Manage Master Catalog<br/>• Onboard Companies<br/>• View All Fulfilled Orders<br/>• Revenue & Global Analytics"]
        P_CA["Company Admin:<br/>• Manage Company Profile<br/>• Invite & Verify Employees<br/>• Review & Approve Purchase Requests<br/>• Company Spend Analytics"]
        P_EM["Employee:<br/>• Browse Catalog & Filter<br/>• Place Purchase Requests<br/>• View Personal Order History<br/>• Edit Personal Profile"]
    end

    SA -.- P_SA
    CA -.- P_CA
    EM -.- P_EM
```

---

## 4. Key Business Value
- **Zero Confusion for Clients**: Companies get a clean, branded dashboard where HR can approve requests in seconds.
- **Hands-off Automation for Smart Dolfin**: No manual phone calls or messy WhatsApp orders; every requisition is systematically recorded and approved before fulfillment.
- **Repeat B2B Revenue**: Locking corporate clients into a seamless portal guarantees ongoing bulk reorders and employee engagement.

