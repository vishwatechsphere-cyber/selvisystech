// Runs on GitHub during the APK build. Writes www/config.js:
//  - SETUP_PASSWORD secret      → salted fingerprint (PBKDF2-SHA256) of the one-time setup password
//  - GOOGLE_WEB_CLIENT_ID secret → turns on Google Drive backup (optional)
// The real setup password is never stored in the code or in the app.
const crypto = require('crypto');
const fs = require('fs');

const pw = process.env.SETUP_PASSWORD || '';
if (pw.length < 6) {
  console.error('::error::The SETUP_PASSWORD secret is missing or shorter than 6 characters. ' +
    'Add it in GitHub: Settings → Secrets and variables → Actions → New repository secret.');
  process.exit(1);
}
const clientId = (process.env.GOOGLE_WEB_CLIENT_ID || '').trim();
if (clientId && !/\.apps\.googleusercontent\.com$/.test(clientId)) {
  console.error('::error::GOOGLE_WEB_CLIENT_ID must be the WEB client ID ending in .apps.googleusercontent.com');
  process.exit(1);
}
if (!clientId) console.log('::warning::GOOGLE_WEB_CLIENT_ID secret not set — Google Drive backup will be switched off in this APK.');

const iter = 200000;
const salt = crypto.randomBytes(16);
const hash = crypto.pbkdf2Sync(pw, salt, iter, 32, 'sha256').toString('base64');
fs.writeFileSync('www/config.js',
  '// Generated during the build from GitHub secrets. Do not edit.\n' +
  "window.API_URL = '';\n" +
  "window.SETUP_KEY = { salt: '" + salt.toString('base64') + "', hash: '" + hash + "', iter: " + iter + ' };\n' +
  'window.GOOGLE_WEB_CLIENT_ID = ' + JSON.stringify(clientId) + ';\n');
console.log('Setup password applied to the app.' + (clientId ? ' Google Drive backup is ON.' : ''));
