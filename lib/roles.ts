export const DEVELOPER_ROLES = ["developer", "developer_lead"] as const;

export function normalizeRole(role?: string | null) {
  return String(role ?? "").trim().toLowerCase();
}

export function isDeveloperRole(role?: string | null) {
  return (DEVELOPER_ROLES as readonly string[]).includes(normalizeRole(role));
}

export function isDeveloperLead(role?: string | null) {
  return normalizeRole(role) === "developer_lead";
}
