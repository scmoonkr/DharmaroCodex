const PORTAL_TENANT = "portal";
const LOCALHOST_SUFFIX = ".localhost";

function resolveTenantFromHost(host = "") {
  const hostname = host.split(":")[0].toLowerCase();

  if (hostname === "localhost") {
    return PORTAL_TENANT;
  }

  if (hostname.endsWith(LOCALHOST_SUFFIX)) {
    const subdomain = hostname.slice(0, -LOCALHOST_SUFFIX.length);

    if (subdomain.length > 0) {
      return subdomain;
    }
  }

  return PORTAL_TENANT;
}

export function tenantMiddleware(req, _res, next) {
  req.tenant = resolveTenantFromHost(req.headers.host);
  next();
}

export { resolveTenantFromHost };