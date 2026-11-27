# Smart Dolfin - B2B Corporate Employee Portal
## Project Documentation & Architecture Blueprint

Welcome to the central documentation for the **Smart Dolfin Corporate Portal** system. This repository contains all architectural plans, role definitions, security models, workflows, tech stack evaluations, and client-ready estimates.

---

### 📑 Documentation Index

#### ⭐ Core Project Deliverables (Requested by Client & Lead Dev)
- [🎯 Client Meeting Pitch Guide (Next.js Expert Talking Points)](file:///c:/Users/Zero%20Designs/Desktop/The%20Smartdolf/docs/CLIENT_MEETING_PITCH_GUIDE.md)
  - Exact scripts and power phrases to sound like a senior software architect.
  - How to handle client objections (WordPress vs Next.js, scaling, maintenance).
- [📄 Client Proposal (Simple Text - Plain English & INR ₹)](file:///c:/Users/Zero%20Designs/Desktop/The%20Smartdolf/CLIENT_PROPOSAL_SIMPLE.txt)
  - Clean, copy-paste ready plain text for WhatsApp, Email, or Word.
  - All pricing in **Indian Rupees (INR ₹)**.
  - Explains how their **current Hostinger setup** is utilized with ₹0 extra hosting cost to start.
- [📄 Client Proposal & Cost Estimation (Markdown Report)](file:///c:/Users/Zero%20Designs/Desktop/The%20Smartdolf/docs/CLIENT_PROPOSAL_AND_COSTING.md)
  - Detailed proposal report with full breakdown.
- [🛠️ Senior Developer Specification & Technical Flow](file:///c:/Users/Zero%20Designs/Desktop/The%20Smartdolf/docs/SENIOR_DEVELOPER_SPEC_AND_FLOW.md)
  - Technical justification for Next.js 14 App Router full-stack.
  - Step-by-step 1-click email approval implementation (HMAC tokens, DNS records, anti-tamper).
  - Complete Prisma schema, directory architecture, and 5-sprint developer checklist.

---

#### 📚 Detailed Architectural Reference Documents
1. [Project Overview & Core Concept](file:///c:/Users/Zero%20Designs/Desktop/The%20Smartdolf/docs/PROJECT_OVERVIEW.md)
2. [System Architecture & Multi-Tenant Security](file:///c:/Users/Zero%20Designs/Desktop/The%20Smartdolf/docs/ARCHITECTURE_AND_SECURITY.md)
3. [Order & Approval Workflow Engine](file:///c:/Users/Zero%20Designs/Desktop/The%20Smartdolf/docs/WORKFLOW_AND_APPROVALS.md)
4. [Technical Stack & Infrastructure](file:///c:/Users/Zero%20Designs/Desktop/The%20Smartdolf/docs/TECH_STACK_AND_TOOLS.md)
5. [Detailed Feature & Module Breakdown](file:///c:/Users/Zero%20Designs/Desktop/The%20Smartdolf/docs/MODULES_AND_FEATURES.md)
6. [Timeline, Hours Breakdown & Client Cost Proposal](file:///c:/Users/Zero%20Designs/Desktop/The%20Smartdolf/docs/TIMELINE_HOURS_AND_COSTING.md)

---

### 🎯 High-Level Architecture Flowchart

```mermaid
flowchart TD
    subgraph SD_LAYER["Smart Dolfin Operations (Super Admin)"]
        SD["Smart Dolfin Super Admin"]
        INV["Master Inventory & Pricing"]
        FULFILL["Order Fulfillment & B2B Invoicing"]
        SD --> INV
        FULFILL --> SD
    end

    subgraph TENANT_A["Company A (e.g. Acme Corp)"]
        CA_A["Company Admin (HR / Owner)"]
        EMP_A1["Employee 1"]
        EMP_A2["Employee 2"]
        CA_A -->|Invite & Manage| EMP_A1
        CA_A -->|Invite & Manage| EMP_A2
    end

    subgraph TENANT_B["Company B (e.g. Globex Inc)"]
        CA_B["Company Admin (HR / Owner)"]
        EMP_B1["Employee 1"]
        CA_B -->|Invite & Manage| EMP_B1
    end

    INV -.->|Catalog Access| EMP_A1
    INV -.->|Catalog Access| EMP_A2
    INV -.->|Catalog Access| EMP_B1

    EMP_A1 -->|1. Submit Purchase Request| CA_A
    CA_A -->|2. Approve Request via Email or Portal| FULFILL

    EMP_B1 -->|1. Submit Purchase Request| CA_B
    CA_B -->|2. Approve Request via Email or Portal| FULFILL

    style TENANT_A fill:#f0f9ff,stroke:#0284c7,stroke-width:2px
    style TENANT_B fill:#fefce8,stroke:#ca8a04,stroke-width:2px
    style SD_LAYER fill:#f0fdf4,stroke:#16a34a,stroke-width:2px
```

