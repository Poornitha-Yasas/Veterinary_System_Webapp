const AUTH_STORAGE_KEY = "vet_hospital_auth";

export function getAuthSession() {
  try {
    const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.token) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function isAuthenticated() {
  return Boolean(getAuthSession());
}

export function isAdminSession() {
  const session = getAuthSession();
  return session?.role === "admin";
}

export function setAuthSession({ role, username, token, docID }) {
  const session = {
    role: role || "admin",
    username: username || "admin",
    token,
    docID: docID || (role === "admin" ? "1001" : ""),
    loggedInAt: Date.now(),
  };
  window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
  if (session.docID) {
    window.localStorage.setItem("docID", String(session.docID));
  }
}

export function clearAuthSession() {
  window.localStorage.removeItem(AUTH_STORAGE_KEY);
  window.localStorage.removeItem("docID");
}
