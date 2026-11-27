# Order & Approval Workflow Engine

## 1. Overview
The most crucial business process in this portal is the **Requisition & Approval Pipeline**. Employees cannot directly order and charge Smart Dolfin without their company's authorization.

---

## 2. Order Lifecycle State Machine

```mermaid
stateDiagram-v2
    [*] --> DRAFT : Employee adds items to cart
    DRAFT --> PENDING_APPROVAL : Employee submits request
    
    state PENDING_APPROVAL {
        [*] --> EmailDispatched
        EmailDispatched --> WaitingForAdminAction
    }

    PENDING_APPROVAL --> APPROVED : HR/Owner approves (Email or Portal)
    PENDING_APPROVAL --> REJECTED : HR/Owner rejects (with reason)
    
    REJECTED --> [*] : Employee notified via Email

    APPROVED --> PROCESSING : Routed to Smart Dolfin Super Admin
    PROCESSING --> SHIPPED : Smart Dolfin dispatches products
    SHIPPED --> DELIVERED : Order received by Company
    DELIVERED --> [*]
```

---

## 3. End-to-End Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor Employee as Corporate Employee
    actor HR as Company Admin (HR / Owner)
    participant Portal as Smart Dolfin Web App
    participant EmailService as Email Dispatcher (Resend/SendGrid)
    actor SuperAdmin as Smart Dolfin Operations

    Employee->>Portal: Selects products & clicks "Submit Purchase Request"
    Portal->>Portal: Creates Order (Status: PENDING_APPROVAL)
    Portal->>Portal: Generates signed 1-click HMAC approval token
    Portal->>EmailService: Send notification to HR Admin with Approve/Reject buttons
    Portal-->>Employee: Confirms order submission (shows pending status)
    
    alt Approval via Email (1-Click)
        EmailService->>HR: Delivers email with order details & action buttons
        HR->>Portal: Clicks "Approve Order" link in email
        Portal->>Portal: Validates secure token & marks Order as APPROVED
    else Approval via Dashboard
        HR->>Portal: Logs into Company Admin Dashboard
        HR->>Portal: Navigates to "Pending Approvals" & clicks "Approve"
        Portal->>Portal: Marks Order as APPROVED
    end

    Portal->>EmailService: Send approval confirmation to Employee
    Portal->>SuperAdmin: Alert Super Admin: "New Approved Order Ready for Fulfillment"
    SuperAdmin->>Portal: Updates status to "Processing" -> "Dispatched"
    SuperAdmin->>HR: Sends B2B corporate monthly/per-order invoice
```

---

## 4. Secure 1-Click Email Approval Mechanism
To make it effortless for busy HR managers or business owners who do not want to log in every time:
1. **Signed Action URL**: The email contains a link with a cryptographically signed HMAC token:
   ```text
   https://portal.thesmartdolfin.com/api/approvals?action=approve&orderId=ORD-9821&token=3b8f1a8e9...
   ```
2. **One-Time Use**: Once clicked, the token is invalidated in the database so it cannot be clicked twice.
3. **Audit Trail**: Every action logs the IP address, timestamp, and user agent for security and compliance.
4. **Reject with Reason**: If HR clicks "Reject", they are directed to a lightweight page where they can enter an optional reason (e.g. *"Exceeds monthly allowance"*), which is sent directly to the employee.

