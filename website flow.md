# CareNEarn Website Flow

This document defines the core user flow and access rules for the CareNEarn website. All UI changes must adhere to this flow.

---

## 1. End-User (Unauthenticated / Guest) Access

- **View-Only Access:** End users can only **view** all pages across the website, **except** for the **Contact Us** page.
- **Contact Us Page Exception:** On the **Contact Us** page, unauthenticated users are allowed to fill out the Contact Us form and submit it.
- **Action Prompt on Other Pages:** If an unauthenticated user attempts to perform any action on any page other than the **Contact Us** page:
  - The user must be prompted to **Register**, along with a prompt/option that if they have already signed up, they can **Login**.
  - Upon agreeing to register, the user is navigated to the **Register** page.

---

## 2. Registration & Login Flow

- **Post-Registration Redirect:** When a user completes registration on the **Register** page, they must **automatically be navigated to the Login page**.

---

## 3. User Profiles

- After logging in, depending on the user's profile, a user can be:
  - **Care Giver**
  - **Care Receiver**
  - **Both** (Care Giver and Care Receiver)

---

## 4. Care Giver Flow — Find Opportunity Page

- **Service Details Form:** If the user is a **Care Giver** (including users with the **Both** profile), they will use the **Find Opportunity** page.
- **Purpose:** The **Find Opportunity** page acts as a form where the Care Giver fills in all information regarding the services they provide.
- **Save & Edit:** The Care Giver must be able to:
  - **Save** the filled form details.
  - **Edit** those saved details in the future.
