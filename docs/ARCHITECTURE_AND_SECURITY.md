# System Architecture & Multi-Tenant Security

## 1. Multi-Tenancy Architecture Design

To ensure **absolute isolation** between different corporate clients (Company A cannot see Company B under any circumstances), the system employs **Logical Multi-Tenancy with Row-Level Security (RLS)** in PostgreSQL.

```mermaid
flowchart LR
    subgraph ClientRequests["Incoming Traffic"]
        ReqA["User from Company A<br/>(JWT: tenant_id = 'comp_1')"]
        ReqB["User from Company B<br/>(JWT: tenant_id = 'comp_2')"]
    end

    subgraph SecurityMiddleware["API Security & Middleware Layer"]
        Guard["Tenant Context Guard<br/>Injects & Validates tenant_id"]
    end

    subgraph Database["PostgreSQL (Multi-Tenant with RLS)"]
        TableUsers["Users Table"]
        TableOrders["Orders Table"]
        TableRequisitions["Requisitions Table"]
    end

    ReqA --> Guard
    ReqB --> Guard
    Guard -->|WHERE tenant_id = 'comp_1'| Database
    Guard -->|WHERE tenant_id = 'comp_2'| Database
```

### Why Logical Multi-Tenancy (Shared DB + Scoped Tenant ID)?
1. **Cost Efficient**: You do not need to spin up separate databases or separate servers for each new company onboarded.
2. **Centralized Super Admin**: Smart Dolfin can view cross-company inventory depletion and master orders without executing distributed cross-database joins.
3. **Ironclad Protection**: Database Row-Level Security guarantees that even if a frontend developer writes a faulty SQL query, the database itself denies access to rows belonging to other `tenant_id`s.

---

## 2. Database Schema Design (Entity Relationship Diagram)

```mermaid
erDiagram
    COMPANIES ||--o{ USERS : "employs"
    COMPANIES ||--o{ ORDERS : "owns"
    USERS ||--o{ ORDERS : "places"
    ORDERS ||--|{ ORDER_ITEMS : "contains"
    PRODUCTS ||--o{ ORDER_ITEMS : "references"
    CATEGORIES ||--o{ PRODUCTS : "groups"
    ORDERS ||--o| APPROVAL_LOGS : "audited by"

    COMPANIES {
        uuid id PK
        string name
        string slug UK
        string logo_url
        string contact_email
        string status "ACTIVE | SUSPENDED"
        timestamp created_at
    }

    USERS {
        uuid id PK
        uuid company_id FK
        string full_name
        string email UK
        string password_hash
        enum role "SUPER_ADMIN | COMPANY_ADMIN | EMPLOYEE"
        string department
        boolean is_active
        timestamp created_at
    }

    CATEGORIES {
        uuid id PK
        string name
        string slug UK
        string icon_url
    }

    PRODUCTS {
        uuid id PK
        uuid category_id FK
        string sku UK
        string title
        text description
        decimal unit_price
        integer stock_quantity
        string image_url
        boolean is_available
    }

    ORDERS {
        uuid id PK
        uuid company_id FK
        uuid user_id FK
        decimal total_amount
        enum status "PENDING_APPROVAL | APPROVED | REJECTED | PROCESSING | DELIVERED"
        uuid approved_by FK
        timestamp approved_at
        timestamp created_at
    }

    ORDER_ITEMS {
        uuid id PK
        uuid order_id FK
        uuid product_id FK
        integer quantity
        decimal unit_price
        decimal subtotal
    }

    APPROVAL_LOGS {
        uuid id PK
        uuid order_id FK
        uuid admin_id FK
        string action "APPROVED | REJECTED"
        string reason
        string ip_address
        timestamp timestamp
    }
```

---

## 3. Security & Access Control Matrix

| Feature / Resource | Super Admin (Smart Dolfin) | Company Admin (HR / Owner) | Employee |
| :--- | :---: | :---: | :---: |
| **Manage Master Catalog & Pricing** | ✅ Full Access | ❌ Read Only | ❌ Read Only |
| **Onboard New Companies** | ✅ Full Access | ❌ No Access | ❌ No Access |
| **Invite & Manage Employees** | ✅ Full Access | ✅ Own Company Only | ❌ No Access |
| **Place Purchase Request** | ❌ N/A | ❌ N/A | ✅ Can Order |
| **Approve / Reject Orders** | ❌ (Receives Final) | ✅ Own Company Only | ❌ No Access |
| **View Analytics & Spend Graphs** | ✅ Global Metrics | ✅ Own Company Only | ❌ Personal History Only |
| **Fulfill Orders & Issue Invoices** | ✅ Full Access | ❌ No Access | ❌ No Access |

---

## 4. Authentication & Invitation Flow
- **Magic Link / Secure Invite**: Company Admin enters employee emails (e.g. `john@acmecorp.com`).
- The system generates an encrypted, time-limited token (`/register?token=XYZ...`).
- When the employee clicks the link, they are automatically linked to `company_id = Acme Corp` and prompted to set their password.
- Passwords are encrypted using **Argon2id** or **bcrypt** (minimum 12 salt rounds).
- All sessions are secured with HTTP-Only, Secure, SameSite JWT or server-side sessions.

