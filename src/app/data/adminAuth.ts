export type AdminUser = {
  email: string;
  name: string;
};

export const ADMIN_SESSION_KEY = "labootik_admin_session";
export async function verifyAdminCredentials(email: string, password: string) {
  try {
    const res = await fetch((import.meta.env?.VITE_API_BASE_URL ?? "") + "/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (!res.ok) return null;
    const data = await res.json();
    // expected { token, email, name }
    return { user: { email: data.email, name: data.name } as AdminUser, token: data.token };
  } catch (err) {
    console.error("Auth error:", err);
    return null;
  }
}

export function loadAdminSession() {
  const raw = window.localStorage.getItem(ADMIN_SESSION_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as { email: string; name: string; token?: string };
  } catch {
    return null;
  }
}

export function saveAdminSession(user: { email: string; name: string; token?: string }) {
  window.localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(user));
}

export function clearAdminSession() {
  window.localStorage.removeItem(ADMIN_SESSION_KEY);
}

export function getAuthToken() {
  const s = loadAdminSession();
  return s?.token ?? null;
}
