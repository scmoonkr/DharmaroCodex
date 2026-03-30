export function getUserRole(user, tenant) {
  if (!user) {
    return null;
  }

  if (user.globalRole === "super") {
    return "super";
  }

  const tenantRole = user.roles?.find((entry) => entry.tenant === tenant);
  return tenantRole?.role ?? null;
}

export function hasPermission(user, tenant, permission) {
  if (!user) {
    return false;
  }

  if (user.globalRole === "super") {
    return true;
  }

  const tenantRole = user.roles?.find((entry) => entry.tenant === tenant);

  if (!tenantRole) {
    return false;
  }

  if (tenantRole.role === "admin") {
    return true;
  }

  return tenantRole.permissions?.includes(permission) ?? false;
}