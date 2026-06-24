// ─── Password Gate ──────────────────────────────────────────────────────────
//
// Generate your hash by running this in your terminal:
//   node -e "const{createHash}=require('crypto');console.log(createHash('sha256').update('YOUR_PASSWORD').digest('hex'))"
//
// Paste the resulting 64-character hex string below.
export const PERSONAL_PASSWORD_HASH = "0f0bf37a39b659f99df14443b6c5e72c06fc1b168615a0715f3d911557807c07";

export const AUTH_STORAGE_KEY = 'portfolio_auth_v1';

// ─── Personal Dashboard Links ──────────────────────────────────────────────
//
// Paste the deployed URLs for your live personal dashboards here.
export const PERSONAL_LINKS = {
  finance: 'https://finance-tracker-coral-iota.vercel.app',
  workout: 'https://kevink1829.github.io/recomp-dashboard/',
};

// ─── Site Config ───────────────────────────────────────────────────────────
export const SITE_CONFIG = {
  github: 'https://github.com/KevinK1829',
  email: 'kkirb4@illinois.edu',
  linkedin: 'https://www.linkedin.com/in/kevin-kirby-a5208b225/',
  resumePdf: '/resume.pdf',  // drop your PDF into /public/resume.pdf
};
