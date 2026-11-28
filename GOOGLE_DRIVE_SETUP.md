# Turn on Google Drive backup (one-time setup, ~20 min)

After this, every phone backs up **automatically once a day** (whenever there is internet) into the user's own
Google Drive, folder **SelviSySTech Backups**. Each daily backup is **kept for 1 year**.
A new phone can bring everything back with **"Restore from Google Drive"** and log in with the same Gmail ID + password.

The app only gets permission to **its own backup files** (Google "drive.file" permission) — it cannot see anything else in the user's Drive.

---

## Step 1 — Get your app's fingerprint (SHA-1)
1. Push the new code to GitHub (Step 6 below can also be done first) → **Actions** → open the latest **Build Android APK** run.
2. Click the step **"Show the signing fingerprint (SHA-1) for Google Cloud"**.
3. Copy the value after `SHA1:` — it looks like `44:89:81:FF:6E:D1:…:FA:CE`.

## Step 2 — Create a Google Cloud project
1. Open **console.cloud.google.com** and sign in with your Google account (the company account is best).
2. Top bar → project picker → **New project** → Name: `SelviSySTech` → **Create** → make sure it is selected.

## Step 3 — Turn on the Google Drive API
**☰ Menu → APIs & Services → Library** → search **Google Drive API** → open it → **Enable**.

## Step 4 — Sign-in screen (consent screen)
1. **☰ Menu → APIs & Services → OAuth consent screen** (also called **Google Auth Platform**) → **Get started**.
2. App name: `SelviSySTech Billing Agent` · User support email: your email → **Next**.
3. Audience: **External** → **Next** → Contact email: your email → **Next** → tick the agreement → **Create**.
4. Left menu **Data Access** → **Add or remove scopes** → in the filter type `drive.file` → tick
   **`.../auth/drive.file`** → **Update** → **Save**.
5. Left menu **Audience** → **Publish app** → **Confirm** (status becomes **In production**).
   (drive.file is a basic permission, so Google does not need to review the app.)

## Step 5 — Create the two keys (clients)
1. Left menu **Clients** → **Create client**:
   - Application type: **Web application** · Name: `SelviSySTech Web` → **Create**.
   - Copy the **Client ID** (ends with `.apps.googleusercontent.com`). ← you need this in Step 6.
2. **Create client** again:
   - Application type: **Android** · Name: `SelviSySTech Android`
   - Package name: `com.selvisystech.billing`
   - SHA-1 certificate fingerprint: paste the value from Step 1 → **Create**. (Nothing to copy here.)

## Step 6 — Give the Client ID to GitHub
GitHub → your **selvisystech-android** repository → **Settings → Secrets and variables → Actions → New repository secret**
- Name: `GOOGLE_WEB_CLIENT_ID`
- Secret: the **Web** Client ID from Step 5.1 → **Add secret**

Then **Actions → Build Android APK → Run workflow** → download the new APK from **Releases** → install over the old app.

## Step 7 — Turn it on in the app (each user, once)
**SETUP → GOOGLE DRIVE BACKUP → Sign in with Google** → choose the Gmail → **Allow**.
The bottom-right corner then shows **☁ Drive backup dd/mm/yyyy hh:mm**.

---

## Using it
| What | How |
|---|---|
| Daily backup | Automatic: shortly after changes and once a day, whenever there is internet. **☁ Back up now** for an extra one. |
| No internet | Work as usual. Status shows **☁ Waiting for internet** and the backup goes up later. |
| Get back deleted data | **SETUP → GOOGLE DRIVE BACKUP → Restore from Drive** → choose the day (any day in the last year) → **Restore**. ⚠ This replaces all data on the phone with that day's copy. |
| New / replaced phone | Install APK → setup password → on **Create account** tap **☁ Restore my data from Google Drive** → sign in with the same Google account → pick the latest day → log in with the **same Gmail ID and password**. |
| Status shows **⚠ Tap to sign in to Google Drive** | Tap it → **☁ Back up now** → choose the Gmail again. |

## If sign-in fails
- **"No credentials" / "developer error"** → the SHA-1 or package name in Step 5.2 doesn't match. Re-check Step 1 and that the package is exactly `com.selvisystech.billing`.
- **Wrong client ID** → GitHub secret must be the **Web** client ID (not the Android one).
- **"Access blocked / app not published"** → Step 4.5 (Publish app) was skipped.
- Phone must have **Google Play services** and be signed in to a Google account.
