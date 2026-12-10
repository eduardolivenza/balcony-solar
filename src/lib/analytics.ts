// Cloudflare Web Analytics (cookieless page-view counts). Empty token = no beacon on the site,
// and the privacy page keeps saying "no analytics". The token is public (it is in the page HTML).
// Get it in the Cloudflare dashboard: Analytics & Logs → Web Analytics → solarbalcon.com →
// "Manage site" → JS snippet (the value of "token"). Not loaded on /[lang]/embed/ (third-party sites).
export const CLOUDFLARE_ANALYTICS_TOKEN = "";

export const analyticsEnabled = CLOUDFLARE_ANALYTICS_TOKEN !== "";
