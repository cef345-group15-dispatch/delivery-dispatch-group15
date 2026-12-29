# Software Requirements Specification (SRS)
**Project Title:** Delivery Dispatch Management System  
**Course:** CEF 345 — Software Development Tools (Group 15)  
**Target Area:** Buea, Cameroon  

---

## 1. Introduction

### 1.1 Purpose
This document defines what the Delivery Dispatch Management System must do and how it should behave. It serves as the main guide for our team when designing the database, drawing diagrams, building the user screens, writing backend code, and testing the system.

### 1.2 Background & Field Research Summary
Our requirements were shaped by studying real delivery operations in Buea rather than copying just one business:
- **Beirut Restaurant (Malingo Junction, Buea — Interview with Lem Melissa):** Relies on outside flyer-based riders called by phone, Mobile Money prepayment (around 1,000 XAF typical delivery fee), and WhatsApp/phone contacts instead of a database. Key lessons: support phone-call confirmation, low-data usage, and incident/refund logging.
- **D & G (Buea Courier Operator):** Takes orders via phone and WhatsApp, charges based on distance/complexity rather than weight, batches up to 7 multi-shop pickups along a route (e.g., Molyko toward Buea Town), and uses Excel for records. Key lessons: support zone/distance fees, multi-stop/batched pickups, and clean accounting records.
- **Digital Platforms in Buea (WAITER, Reeyo, ZeeGo, Timway):** Show the value of clear payment states (Prepaid vs. Cash on Delivery), handling both food and parcels, upfront zone rates, 4-digit delivery confirmation PINs, simple 4-step order tracking, and daily summary dashboards.

### 1.3 Problem Statement
Local delivery services in Buea often coordinate riders through scattered WhatsApp messages, phone calls, and manual notebooks or spreadsheets. Because streets lack house numbers and riders work across varying network conditions, teams face slow order assignment, unclear delivery statuses, trouble confirming drop-offs, and end-of-day cash or refund disputes.

### 1.4 Scope
The system provides a centralized web and mobile-friendly dispatch platform where dispatchers log orders, assign or swap riders, track delivery progress, record delays/refunds, and reconcile Cash-on-Delivery (COD) payments, while keeping phone-call backup workflows simple for riders with weak mobile data.

---

## 2. System Users (Stakeholders)

| User Role | What They Do in the System |
| :--- | :--- |
| **Dispatcher (Operations Staff)** | Logs new orders, checks zone fees, assigns or replaces riders, records phone confirmations, logs delays/refunds, and reconciles daily COD cash. |
| **Delivery Rider (Courier)** | Views assigned trips, updates delivery stages (`Picked Up`, `In Transit`, `Delivered`), enters the 4-digit delivery PIN, and reports delivery problems. |
| **Customer / Sender** | Provides pickup and drop-off landmarks, receives a tracking code, checks delivery progress, and shares the 4-digit PIN upon receiving the item. |
| **Agency / Business Owner** | Views daily order and revenue summaries, manages delivery zones and fees, manages user accounts, and reviews audit logs. |

---

## 3. Functional Requirements (What the System Must Do)

| ID | Requirement Name | Description | Source / Lesson |
| :--- | :--- | :--- | :--- |
| **FR-01** | **Order Creation** | The system shall let a dispatcher record a delivery order with sender name/phone, recipient name/phone, pickup landmark, drop-off landmark, item type (food or parcel), delivery zone, and fee in XAF. | Beirut, D & G, Reeyo |
| **FR-02** | **Unique Tracking ID** | The system shall automatically generate a unique tracking code (e.g., `DSP-2026-0001`) for every new order. | Timway, ZeeGo |
| **FR-03** | **Payment Type Recording** | The system shall record whether an order is **Prepaid** (e.g., Mobile Money) or **Cash-on-Delivery (COD)** before dispatch. | Beirut, WAITER |
| **FR-04** | **Validation Before Dispatch** | The system shall block saving or dispatching an order if mandatory contact details, landmarks, or payment status are missing. | Beirut |
| **FR-05** | **Zone & Fee Management** | The system shall let the owner/dispatcher manage Buea delivery zones (e.g., Molyko, Mile 17, Bonduma, Buea Town, Soppo, Muea) with default distance/complexity fees in XAF. | D & G, ZeeGo |
| **FR-06** | **Rider Directory & Status** | The system shall store rider names, phone numbers, preferred zones, and availability status (`Available`, `On Delivery`, `Off Duty`). | Beirut, D & G |
| **FR-07** | **Rider Assignment & Confirmation** | The system shall let a dispatcher assign an available rider to an order, record whether confirmation was done via app or phone call, and prevent assigning `Off Duty` riders. | Beirut |
| **FR-08** | **Multi-Order / Batched Trips** | The system shall allow one active rider to hold multiple assigned orders along a route (up to 7 stops) and let dispatchers mark priority orders. | D & G |
| **FR-09** | **Delivery Lifecycle Tracking** | The system shall track every order through clear stages: `Pending`, `Assigned`, `Picked Up`, `In Transit`, `Delivered`, and `Failed / Returned`. | Timway |
| **FR-10** | **4-Digit Delivery PIN Proof** | The system shall generate a 4-digit confirmation code for each order and require it (or dispatcher phone verification) before marking the order as `Delivered`. | ZeeGo, Beirut |
| **FR-11** | **Incidents, Swaps & Refunds** | The system shall let dispatchers or riders log delays/failures (traffic, bike breakdown, accident, damaged packaging), reassign a replacement rider, and record any customer refund. | Beirut |
| **FR-12** | **Repeat Customer Lookup** | The system shall save customer phone numbers and common landmarks so dispatchers can quickly reuse them on future orders. | Beirut, D & G |
| **FR-13** | **Search & Filtering** | The system shall let dispatchers filter orders by status, zone, or rider and search by tracking code or phone number. | Timway |
| **FR-14** | **COD Cash Reconciliation & Summary** | The system shall calculate total COD cash collected per rider per day, allow dispatchers to mark cash as `Remitted`, and show a daily summary of orders, revenue, and refunds. | D & G, WAITER, Timway |

---

## 4. Non-Functional Requirements (How the System Should Behave)

| ID | Category | Description |
| :--- | :--- | :--- |
| **NFR-01** | **Offline Resilience & Sync** | The interface shall keep recently loaded orders and contacts readable during brief internet drops and sync updates cleanly without duplicate records when connection returns. |
| **NFR-02** | **Low Data & Call Fallback** | Standard API requests and status updates shall remain lightweight (< 50 KB per update), and every delivery shall still be completable by the dispatcher if a rider has no mobile data and calls by phone. |
| **NFR-03** | **Mobile Compatibility** | Rider and tracking pages shall work smoothly on Android mobile browsers with screen widths starting from `360 px`. |
| **NFR-04** | **Usability & Speed** | A dispatcher shall be able to log a new order and assign a rider in under 45 seconds. |
| **NFR-05** | **Security & Access Control** | Passwords shall be securely hashed, and only authenticated dispatchers or owners shall be allowed to edit fees, approve refunds, or mark COD cash as remitted. |
| **NFR-06** | **Audit Trail** | Every status change, rider reassignment, refund, and cash remittance shall automatically record the user ID and timestamp. |

---

## 5. Core Use Cases

### UC-01: Create and Validate a Delivery Order
- **Actor:** Dispatcher
- **Precondition:** Dispatcher is logged into the system.
- **Main Flow:**
  1. Dispatcher clicks **New Order** and enters (or selects) sender and recipient details, pickup/drop-off landmarks, item type, zone, fee (XAF), and payment type (`Prepaid` or `COD`).
  2. System checks all required fields, creates a unique tracking code and 4-digit delivery PIN, saves the order as `Pending`, and logs the creation event.
- **Alternative Flow:** If required fields or payment type are missing, the system highlights the error and does not save the order.
- **Requirements Covered:** FR-01, FR-02, FR-03, FR-04, FR-05, FR-12, NFR-04.

### UC-02: Assign or Reassign a Rider
- **Actor:** Dispatcher
- **Precondition:** At least one order is `Pending` (or needs a replacement rider).
- **Main Flow:**
  1. Dispatcher opens the order and views active riders matching the zone/route.
  2. Dispatcher confirms availability (via app or direct phone call) and clicks **Assign**.
  3. System links the rider to the order, updates order status to `Assigned`, and logs the assignment.
- **Alternative Flow:** If a breakdown, traffic delay, or accident occurs mid-trip, the dispatcher logs the incident reason and assigns a replacement rider.
- **Requirements Covered:** FR-06, FR-07, FR-08, FR-11, NFR-02, NFR-06.

### UC-03: Track, Complete, or Close an Order & Reconcile Cash
- **Actor:** Delivery Rider, Dispatcher, Customer
- **Precondition:** Order status is `Assigned`, `Picked Up` or `In Transit`.
- **Main Flow:**
  1. Rider (or dispatcher on the rider's behalf) updates status to `Picked Up` and `In Transit`.
  2. Customer checks progress using the tracking code and shares the 4-digit PIN at drop-off.
  3. Rider enters the 4-digit PIN; system verifies it and sets status to `Delivered`.
  4. At shift end, dispatcher reviews each rider's COD total and marks it `Remitted`.
- **Alternative Flow:** If the package is damaged or the recipient is unreachable, the order is marked `Failed / Returned` with a mandatory reason and optional refund record.
- **Requirements Covered:** FR-09, FR-10, FR-11, FR-13, FR-14, NFR-01, NFR-03, NFR-05, NFR-06.

---

## 6. MoSCoW Prioritization & Project Scope

| Priority | Requirements Included |
| :--- | :--- |
| **Must Have (Core MVP)** | FR-01 to FR-10, FR-13, NFR-02, NFR-03, NFR-05, NFR-06 |
| **Should Have** | FR-11 (Incidents/Refunds), FR-12 (Repeat Customers), FR-14 (COD Reconciliation & Daily Summary), NFR-01 (Offline cache/sync), NFR-04 |
| **Could Have** | CSV/Excel export of daily orders and COD remittances; top-client loyalty tagging |
| **Won't Have (Out of Scope)** | Live GPS map tracking SDKs, built-in MTN MoMo / Orange Money payment checkout, full restaurant kitchen/inventory management |