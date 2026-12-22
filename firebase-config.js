/* =====================================================================
   RAJKISHOR'S INSURANCE ADVISORY — SHARED FIREBASE CONFIG (SPARK PLAN)
   Edit ONLY this file once after creating your free Spark Firebase project.
   Both index.html and admin.html read from this file automatically.
   ===================================================================== */

// 1. Firebase Web App config (project: rajkishor-lic-advisory)
export const FIREBASE_CONFIG = {
  apiKey: "AIzaSyByjZSdiGub3eXVQxJiE4nDHCXwqM0xj7g",
  authDomain: "rajkishor-lic-advisory.firebaseapp.com",
  projectId: "rajkishor-lic-advisory",
  storageBucket: "rajkishor-lic-advisory.firebasestorage.app",
  messagingSenderId: "1036338934889",
  appId: "1:1036338934889:web:a035d0a51de67069a45ef8"
};

// 2. App Check Bot Protection (Free up to 10,000 assessments/month per org
//    under Google Cloud Fraud Defense Essentials — no billing card needed).
//    Leave RECAPTCHA_SITE_KEY empty "" until you finish setting up App Check.
//    APP_CHECK_PROVIDER: "v3" (standard reCAPTCHA v3) or "enterprise" (score-based Cloud key)
export const APP_CHECK_PROVIDER = "v3";
export const RECAPTCHA_SITE_KEY = "";

// 3. Free Spark Plan Quota-Saving Settings
//    These keep Firestore reads/writes ultra-low so the free plan lasts effortlessly.
export const SPARK_SETTINGS = {
  bannerCacheMinutes: 15,      // Cache live notice banner per browser (saves banner reads)
  reviewsCacheMinutes: 60,     // Cache approved reviews per browser (saves up to 6 reads/visit)
  slotCacheMinutes: 5,         // Cache slot status per selected date
  bookingCooldownSeconds: 60,  // Prevent accidental double-tap duplicate bookings
  reviewCooldownSeconds: 180,  // Prevent spammy repeat review submissions
  adminDefaultDaysBack: 30,    // admin.html loads last 30 days + upcoming by default
  adminQueryLimit: 500,        // Safety cap per admin load to prevent runaway reads
  adminRefreshCooldownSec: 5   // Prevents accidental rapid Refresh clicks
};

// 4. Office Details (shared between website and Admin Desk)
export const OFFICE_SETTINGS = {
  name: "Rajkishor Kumar",
  brand: "Rajkishor's Insurance Advisory",
  phone: "+91 96935 32245",
  waNumber: "919693532245",
  address: "27, Sardar Patel Marg, West Ramkrishna Nagar, Near Patna Convent School, Patna, Bihar 800030",
  mapsUrl: "https://maps.app.goo.gl/nhf5spV7Kbt2yufr6",
  agencyCode: "" // Optional: paste your LIC Agency Code (e.g. "XXXXXXXX") to display on About & Footer
};

// Helper: checks whether real Firebase keys have been pasted
export function isFirebaseConfigured() {
  return Boolean(
    FIREBASE_CONFIG &&
    FIREBASE_CONFIG.apiKey &&
    !FIREBASE_CONFIG.apiKey.startsWith("YOUR_") &&
    FIREBASE_CONFIG.projectId &&
    !FIREBASE_CONFIG.projectId.startsWith("YOUR_") &&
    FIREBASE_CONFIG.appId &&
    !FIREBASE_CONFIG.appId.startsWith("YOUR_")
  );
}
