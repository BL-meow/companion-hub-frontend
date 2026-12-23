# Companion Hub – navigation map (screens, paths, and access)

## Screens, paths, and access

| Path | Screen | Access |
| --- | --- | --- |
| `/` | Root | Public (redirects to `/companions`) |
| `/login` | Login | Public |
| `/register` | Register / Create Account | Public |
| `/companions` | My Companions (List) | Requires sign-in; signed-out → `/login` |
| `/companions/new` | Create Companion | Requires sign-in; signed-out → `/login` |
| `/companions/:id` | Companion Details | Requires sign-in; signed-out → `/login` |
| `/companions/:id/edit` | Edit Companion | Requires sign-in; signed-out → `/login` |
| `/profile` | Profile | Requires sign-in; signed-out → `/login` |
| `*` | Not Found (404) | Public (not found) |

## Entry paths

- **Screen:** `/companions`
  - **Entry from:**
    - `/` (redirect)
    - `/login` (after successful login)
    - `/register` (after successful registration)
    - `/companions/:id` (clicking "Back to My Companions")
    - `/companions/:id/edit` (clicking "Back" or "Cancel" if coming from the list)
    - `/companions/new` (clicking "Back" or "Cancel")
    - `/profile` (clicking "Back to My Companions")
    - `*` (clicking "Back to My Companions" on the 404 screen)
    - Direct URL visit (if signed in)

- **Screen:** `/companions/:id`
  - **Entry from:**
    - `/companions` (clicking a companion card in the list)
    - `/companions/new` (redirect after successfully creating a new companion)
    - `/companions/:id/edit` (redirect after saving edits, or clicking "Cancel" / "Back to Details")
    - Direct URL visit to `/companions/:id` (if signed in)

## Actions (outgoing navigation)

- **Screen:** `/companions`
  - **Actions to:**
    - `/companions/new` (click "Add Companion")
    - `/companions/:id` (click a companion card in the list)
    - `/profile` (click Profile link/icon in navigation)
    - `/login` (click "Log Out", signing the user out)


    - **Screen:** `/login`
  - **Entry from:**
    - Any protected route when signed out (`/companions`, `/companions/new`, `/companions/:id`, `/companions/:id/edit`, `/profile` → redirect)
    - `/register` (clicking "Already have an account? Log in")
    - `/profile` or `/companions` (clicking "Log Out")
    - `*` (clicking "Go to Log In" when signed out)
    - Direct URL visit to `/login`

- **Screen:** `/login`
  - **Actions to:**
    - `/companions` (submit valid login form and authenticate)
    - `/register` (click "Don't have an account? Sign up")

- **Screen:** `/companions/new`
  - **Entry from:**
    - `/companions` (clicking the "Add Companion" button)
    - Direct URL visit to `/companions/new` (if signed in)
  - **Actions to:**
    - `/companions/:id` (redirect after successfully creating a new companion)
    - `/companions` (clicking "Cancel" or "Back to My Companions")

- **Screen:** `/companions/:id/edit`
  - **Entry from:**
    - `/companions/:id` (clicking the "Edit" button)
    - Direct URL visit to `/companions/:id/edit` (if signed in)
  - **Actions to:**
    - `/companions/:id` (redirect after saving edits, or clicking "Cancel" / "Back to Details")
    - `/companions` (clicking "Back to My Companions" if navigating directly back to the list)

- **Screen:** `/profile`
  - **Entry from:**
    - `/companions` (clicking the Profile link/icon in navigation)
    - Direct URL visit to `/profile` (if signed in)
  - **Actions to:**
    - `/companions` (clicking "Back to My Companions")
    - `/login` (clicking "Log Out", signing the user out)

- **Screen:** `*` (Not Found / 404)
  - **Entry from:**
    - Any unrecognized or invalid URL path
  - **Actions to:**
    - `/companions` (clicking "Back to My Companions")
    - `/login` (clicking "Go to Log In" if signed out)