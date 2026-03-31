# User Flows & Payment Logic Documentation

This document outlines the complete user journey for the Aiviio Masterclass registration and payment system.

## 1. The "Happy Path" (Successful Payment)

This flow occurs when a user successfully completes the payment.

1.  **Form Submission:**
    *   User fills out the form on the landing page (Name, Email, Phone, Course, etc.).
    *   User clicks **"Join Masterclass"**.
    *   Frontend validates inputs (email format, phone length).

2.  **Lead Creation (Background):**
    *   System sends data to Cloudflare Worker.
    *   Worker saves the lead to Database with status `'Pending'`.
    *   Worker sends **Email Alerts**:
        *   **To Admin:** "New Lead: [Name] ([Course])"
        *   **To User:** "We received your inquiry!"

3.  **Payment Initiation:**
    *   System calculates price (₹199 or ₹399).
    *   System creates a Razorpay Order ID.
    *   Razorpay Checkout Popup opens.

4.  **Payment Processing:**
    *   **Desktop:** User scans QR code or enters Card details.
    *   **Mobile:** User selects UPI App (GPay/PhonePe) or Card.
    *   User completes the payment at the bank/UPI app.

5.  **Payment Verification & Redirect:**
    *   **Scenario A (Popup Handling):**
        *   Razorpay verified payment locally.
        *   Frontend calls Worker to `verify_payment`.
        *   Worker updates Database status to `'Paid'`.
        *   User is redirected to `/thank-you`.
    *   **Scenario B (Mobile/Redirect Handling):**
        *   Razorpay redirects user's browser to the Worker URL (Callback).
        *   Worker verifies signature & updates Database status to `'Paid'`.
        *   Worker 302 Redirects user to `/thank-you`.

6.  **Success Page:**
    *   User sees "Payment Successful!" with a Green Checkmark.
    *   After **10 seconds**, user is auto-redirected back to Home (`/`).

---

## 2. The "Payment Failed" Path

This flow occurs if the bank declines the transaction or the payment fails technical validation.

1.  **Payment Declined by Bank:**
    *   **In Popup:** User sees "Payment Failed" inside the Razorpay popup. They can retry immediately.
    *   **Event Listener:** The website detects the failure (`payment.failed` event).
    *   **Feedback:** An error message "Payment failed. Please try again." appears below the submit button. Form stays populated for easy retry.

2.  **Critical Failure / Signature Mismatch:**
    *   If a payment *seems* successful but the digital signature verification fails (security check), the Worker rejects it.
    *   User is redirected to `/payment-failed`.
    *   User sees a Red "Payment Failed" page with "Try Again" and "Contact Support" buttons.

---

## 3. The "User Cancellation" Path

1.  **User Opens Checkout:**
    *   Razorpay popup appears.
2.  **User Closes Popup:**
    *   User clicks the "X" button on the popup without paying.
3.  **App Response:**
    *   The form detects the closure (`modal.ondismiss`).
    *   The "Submitting..." spinner stops.
    *   The "Join Masterclass" button becomes clickable again.
    *   No error message is shown; user remains on the same page.

---

## 4. Email Notifications

*   **Trigger:** Immediately upon valid Form Submission (before payment).
*   **Admin Email:** Received at `mahesh@aiviio.com`. Contains full lead details.
*   **Customer Email:** Received at user's email. Simple acknowledgement ("Thank you for reaching out...").

## 5. Database States

*   **Pending:** Lead created, payment not yet started or completed.
*   **Paid:** Payment successful and verified. `razorpay_payment_id` is saved.

---

## Troubleshooting Guide

*   **"No Payment Methods":** Check Razorpay Dashboard > Settings > Payment Configuration. ensure UPI/Cards are enabled.
*   **Error "Payment verification failed":** The Worker could not verify the signature sent by Razorpay. Check `RAZORPAY_KEY_SECRET` in `.env`.
*   **Hydration Error:** Ensure no `<Button>` is nested inside `<Link>` (Fixed).

## 6. Edge Cases & Hypothetical Flows

These flows act as safety nets for "unhappy" or unusual paths.

### A. The "Silent Success" (Tab Closed Early)
*   **Scenario:** User completes payment on mobile/bank page but **closes the browser tab** immediately before being redirected back to Aiviio or `/thank-you`.
*   **Result:** The frontend never sees the success. The user might think it failed.
*   **Recovery:** The **Razorpay Webhook** (`payment.captured`) fires in the background -> hits Cloudflare Worker -> Updates DB to `'Paid'`.
*   **Outcome:** Admin sees "Paid". User unknowingly paid. Admin can manually email the user.

### B. Network Drop During Submission
*   **Scenario:** User clicks "Join Masterclass", but internet disconnected 1 second prior.
*   **Result:** The `fetch` request throws a network error.
*   **Outcome:** The UI catches the error and displays: *"Failed to process. Please try again."*. The form data remains safe so the user doesn't have to retype.

### C. Direct URL Access (The "Cheat" Attempt)
*   **Scenario:** User types `https://aiviio.com/thank-you` directly into the browser without paying.
*   **Result:** The page loads and shows "Payment Successful!".
*   **Note:** Since this is a static marketing site, the `/thank-you` page is just visual feedback. It does **not** grant access to a secured dashboard or content automatically. Access is granted via the *Email* triggered by the backend, which never fires in this case. So, "cheating" the UI gives them nothing.

### D. Double Payment Prevention
*   **Scenario:** User clicks "Pay", popup opens. User reloads page. User fills form again. User pays.
*   **Result:** Each form submission creates a *new* unique Lead ID.
*   **Outcome:** Requires Admin to spot duplicate names/emails in DB. The system treats them as two separate purchases.

### E. The "Refund" Flow (Manual)
*   **Scenario:** User pays successfully but requests a refund via email.
*   **Action:** Admin logs into Razorpay Dashboard -> Search Transaction -> Click "Refund".
*   **System Update:** The Website DB will remain 'Paid' unless manually updated, as webhooks for refunds are not currently listening to update the 'status' column (future feature).

## 7. Simple Explanation (Deep Dive)

Here is exactly how the system works in simple terms, step-by-step.

### A. The Core Concepts (Analogies)

1.  **The API (The Messenger/Waiter):**
    *   Think of the **Frontend** (Website) as you, sitting at a table.
    *   Think of the **Backend** (Worker) as the Kitchen.
    *   You don't go into the kitchen yourself. You wave at the **Waiter (API)** and say "Here is my order". The Waiter runs to the kitchen, gives the order, and comes back with a "Ticket Number" (Order ID). This ensures the kitchen knows exactly what to cook.

2.  **The Signature (The Digital Wax Seal):**
    *   When you pay, Razorpay gives you a receipt. But how do we know you didn't print a fake receipt at home?
    *   **The Signature** is like a **wax seal** on an envelope stamped by the Bank.
    *   Only the Bank (Razorpay) and the Kitchen (Worker) have the stamp.
    *   If you hand the Worker a receipt with a broken or fake seal, the Worker knows it's fake and rejects it. This is `HMAC SHA256 Verification`.

3.  **The Webhook (The Backup Phone Call):**
    *   Imagine you pay, but before you can show the receipt, your phone dies (Tab Closed).
    *   The **Webhook** is the Bank calling the Kitchen directly on a separate phone line saying: *"Hey, Order #123 just paid ₹199."*
    *   Even if you disappeared, the Kitchen updates its records because the Bank confirmed it directly.

---

### B. The Detailed Operation Flow (How We Store Everything)

Here is the exact lifecycle of data in your database:

#### Step 1: User Submit (The "Pending" Entry)
*   **User Action:** Clicks "Join Masterclass".
*   **Backend Operation:** `INSERT INTO inquiries`.
*   **Stored Data (Full Schema):**
    *   `id`: 101 (Auto-generated Lead ID)
    *   `firstname`: "John Doe"
    *   `email`: "john@example.com"
    *   `phone`: "+919999999999"
    *   `skill_level`: "Intermediate"
    *   `role`: "Software Engineer"
    *   `subject`: "New Inquiry for Course: GenAI"
    *   `message`: "User selected the course: GenAI"
    *   `status`: **'Pending'** (This is crucial. We know they *want* to pay, but haven't yet).

#### Step 2: Payment Start (The "Order" Handshake)
*   **User Action:** Popup opens.
*   **Backend Operation:** The Worker asks Razorpay to create an Order for Lead #101.
*   **Stored Data:** Nothing changes in DB yet, but the Browser now holds `order_id_555`.

#### Step 3: Payment Success (The Client Confirmation)
*   **User Action:** Enters UPI PIN. Success!
*   **Backend Operation:** The Browser sends the `payment_id`, `order_id`, and `signature` to the Worker.
*   **Worker Action:**
    1.  Calculates the "Wax Seal" locally.
    2.  Compares it with the `signature` from the User.
    3.  **Matches?** -> Execute `UPDATE inquiries`.
*   **Stored Data (Updated):**
    *   `id`: 101, `status`: **'Paid'**
    *   `razorpay_payment_id`: "pay_888"
    *   `razorpay_order_id`: "order_555"
    *   `razorpay_signature`: "a1b2c3d4..." (The Digital Seal proof)
    *   `paid_at`: "2024-05-20 10:00:00"

#### Step 4: The Webhook (The "Silent" Confirmation)
*   *Note: This runs in parallel, usually 1-2 seconds after Step 3.*
*   **Razorpay Server:** Hits your Worker URL with a special secure message.
*   **Worker Action:**
    1.  Verifies the "Webhook Secret" (Another security seal).
    2.  Reads the `leadId` from the payment notes.
    3.  Executes `UPDATE inquiries` (Again).
*   **Why Update Again?**
    *   It's safe. It effectively "double-confirms" the payment.
    *   If Step 3 failed (User closed tab), this Step 4 ensures the DB still turns to **'Paid'**.

### Summary
We allow the user to tell us they paid (Step 3), but we verify it with a mathematical seal. If the user disappears, the bank calls us directly (Step 4) to ensure no payment is missed.

## 8. File-by-File Code Breakdown

Here is the specific explanation of the three core files you asked about.

### 1. `src/hooks/useContactForm.ts` (The Main Brain)
*   **Role:** This is the **Active** logic used on your Landing Page. It handles the "Submit -> Save Lead -> Pay -> Verify" superset flow.
*   **Key Features:**
    *   **State Management:** Holds Form Data (Name, Email, etc.) and UI states (Submitting, Error, Success).
    *   **Lead Capture:** First, calls the Worker to save the user as a "Lead" in the database (`INSERT`).
    *   **Payment Integration:** Only *after* the lead is saved, it initializes Razorpay.
    *   **Worker Communication:** It talks exclusively to your **Cloudflare Worker** (`NEXT_PUBLIC_API_URL`).
    *   **Sanitization:** Cleans phone numbers before sending to Razorpay.

### 2. `codetodeploy.js` (The Server / Cloudflare Worker)
*   **Role:** This is your **Backend API** running on the Edge. It replaces the need for a traditional Node.js server.
*   **Key Responsibilities:**
    *   **Database:** Talks to D1 (`env.DB`) to Insert Leads and Update Statuses.
    *   **Secrets:** Holds your Razorpay Keys securely (Env vars).
    *   **Logic:**
        *   `create_order`: Talks to Razorpay API to generate Order IDs.
        *   `verify_payment`: Performs the HMAC SHA256 Signature check.
        *   `webhook`: Listens for "silent" success signals from Razorpay.
        *   `redirect`: Handles 302 redirects for mobile payments.
    *   **Email:** Sends alerts via Resend API.

