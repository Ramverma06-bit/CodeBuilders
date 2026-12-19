const KEY = "cb-session-token";
export const getToken = () => localStorage.getItem(KEY);
export function saveSession(token, user) { localStorage.setItem(KEY, token); localStorage.setItem("cb-user", JSON.stringify(user)); }
export function clearSession() { localStorage.removeItem(KEY); localStorage.removeItem("cb-user"); }
export function getSavedUser() { try { return JSON.parse(localStorage.getItem("cb-user") || "null"); } catch { return null; } }
export async function api(url, options = {}) {
  const response = await fetch(url, { ...options, headers: { "Content-Type": "application/json", ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}), ...(options.headers || {}) } });
  const data = await response.json().catch(() => ({})); if (!response.ok) throw new Error(data.error || "Request failed."); return data;
}
