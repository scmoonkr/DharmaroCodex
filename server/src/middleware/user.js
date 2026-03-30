import { hasPermission } from "../rbac.js";
import { verifyJwt } from "../auth/jwt.js";
import { getUserByMongoId } from "../db/users.js";
import { getUserById } from "../mock/users.js";

async function resolveUserFromAuthHeader(authorizationHeader) {
  if (!authorizationHeader?.startsWith("Bearer ")) {
    return null;
  }

  const token = authorizationHeader.slice("Bearer ".length);
  const payload = verifyJwt(token);

  if (!payload.sub) {
    return null;
  }

  return getUserByMongoId(payload.sub);
}

export async function userMiddleware(req, _res, next) {
  try {
    req.user = await resolveUserFromAuthHeader(req.headers.authorization);

    if (!req.user) {
      const userId = req.headers["x-user-id"];
      req.user = getUserById(Array.isArray(userId) ? userId[0] : userId);
    }

    next();
  } catch (error) {
    next(error);
  }
}

export function requirePermission(permission) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!hasPermission(req.user, req.tenant, permission)) {
      return res.status(403).json({ message: "Forbidden" });
    }

    next();
  };
}