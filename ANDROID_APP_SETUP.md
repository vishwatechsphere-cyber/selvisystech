# SelviSySTech Billing Agent — Android App (fully offline)

**How it works**
- **No internet and no Google at all.** Accounts, suppliers, entries and bills are stored only on the phone.
- **First open:** the app asks for the **setup password** — only you (the administrator) know it.
- **Registration ("Create account"):** name, Gmail ID, mobile number and password. Saved on this phone only;
  the password is stored as a scrambled fingerprint, never as the real password.
- **Login:** Gmail ID + password, checked on the phone. 5 wrong tries → the app waits 1 minute (longer if it continues).
- **Forgot password?** Needs your setup password, then the Gmail ID and a new password. Bills and entries stay.
- **Another account on the same phone** also needs your setup password. Each account has its own data.
- Backup = **SETUP → BACKUP TO FILE**. If a phone is lost, broken or reset, only a backup file can bring the data back.

You need: **selvisystech-android.zip** and a GitHub account.

---

## Part 1 — Create a PRIVATE GitHub repository
**github.com** → **+** → **New repository** → name `selvisystech-android` → **Private** → **Create repository**.
(Already have this repository? Skip to Part 3 and upload the new files over the old ones.)

## Part 2 — Set YOUR setup password (before uploading)
Repository → **Settings** → **Secrets and variables → Actions** → **New repository secret**
- **Name:** `SETUP_PASSWORD` · **Secret:** your password (6+ characters) → **Add secret**.
Write it down safely — GitHub never shows it again.

## Part 3 — Upload the project
1. Unzip **selvisystech-android.zip** (Windows: View → Show → Hidden items, so you see the `.github` folder).
2. Repository → **Add file → Upload files** → drag **everything inside** the unzipped folder → **Commit changes**.

## Part 4 — Get the APK
**Actions** tab → wait for the **green ✓** (5–8 min) → main page → **Releases** → download **SelviSySTech-Billing-Agent-v1.0.X.apk**.

## Part 5 — Install and first-time setup
1. Send the APK to the phone → tap it → allow **Install unknown apps** → **Install** (updates install over the old app; data stays).
2. Open the app → **One-time setup** → your setup password → **Continue**.
3. **Create account** → name, Gmail ID, mobile, password → **Create account**.
4. **Log in** with that Gmail ID and password.

## Everyday use
| What | How |
|---|---|
| Work | SETUP · ENTRY · REPORTS · EXIT — same screens as before. |
| **Print a bill** | Bill preview → **🖨 Print** → Android's print screen opens → choose your printer, or **Save as PDF** → tap the print/download button. |
| **Name on bills & reports** | **SETUP → BUSINESS DETAILS** → Name (big), Title line, Address, Phone, Top line → **Save**. Default: SelviSySTech / BILLING AGENT. |
| **Download a bill as PDF** | Bill preview → **⬇ Download PDF** → saved in **Documents › SelviSySTech** on the phone → tap **Yes** to share it on WhatsApp / Drive. Works without internet. Same button on the report and on the Add + Print slip. |
| Old bills | ENTRY → **BILL VIEW / CANCEL** → **View / Print**. |
| **Find a bill by number** | ENTRY → **BILL VIEW / CANCEL** → type the number in **🔍 Bill No** → **Search** (searches all dates) → **View / Print** or **Download PDF**. **Clear** shows the list again. |
| **Consolidated Purchase Register** | REPORTS → **CONSOLIDATED PURCHASE REGISTER** → From/To date → tick parties and/or flowers (nothing ticked = all) → **Print** → preview → **🖨 Print** / Save as PDF. One line per supplier: Total Weight, Amount, Commission, Luggage, Coolie, Balance, then Grand Total and Supplier Total. |
| **Google Drive backup (automatic, kept 1 year)** | One-time setup: see **GOOGLE_DRIVE_SETUP.md**. Then **SETUP → GOOGLE DRIVE BACKUP → Sign in with Google**. Restore any day of the last year, or restore onto a new phone. |
| **Backup (daily)** | **SETUP → BACKUP TO FILE** (or tap the bottom-right status) → save to Google Drive / WhatsApp. |
| Log out | **EXIT → Yes** → back to the login screen. |
| New account on this phone | Login screen → **Create an account** → setup password → fill the form. |
| Forgot password | Login screen → **Forgot password?** → setup password → Gmail ID + new password. |
| New / replacement phone | Install APK → setup password → create account → **SETUP → RESTORE FROM FILE**. |

### Printing doesn't work?
- No print screen at all → make sure you installed the **newest APK** (v1.0.X with the highest number).
- "No printers" → for PDF choose **Save as PDF** at the top of the print screen.
- For a real printer: **Settings → Connected devices → Connection preferences → Printing** → turn on **Default Print Service**
  or install your printer's app (HP Smart, Epson iPrint, Canon PRINT…) from the Play Store, then try again.
- Bluetooth thermal (receipt) printers don't use Android's print service, so they won't appear here.

⚠️ **Never uninstall the app or "Clear data" without a fresh backup** — that deletes everything on the phone.

## Changing the setup password later
GitHub → **Settings → Secrets and variables → Actions** → `SETUP_PASSWORD` → **Update** → **Actions → Build Android APK → Run workflow** → install the new APK over the old one.

## Updating the app later
Repository → **www** folder → **Add file → Upload files** → drop the new **index.html** → **Commit changes** → new APK is built → install over the old one. Data stays.

Keep **selvisystech-android.zip** and the repository private and safe — they hold the signing key needed for updates.
