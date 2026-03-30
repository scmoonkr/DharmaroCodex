import express from "express";
import { buildKakaoAuthUrl, fetchKakaoAccessToken, fetchKakaoProfile, readKakaoState } from "./auth/kakao.js";
import { signJwt } from "./auth/jwt.js";
import { DATABASE_NAME, getMongoClient } from "./db/mongo.js";
import { getTempleDocument, upsertTempleBlocks } from "./db/temples.js";
import {
  createUserWithEmail,
  findOrCreateUserFromKakao,
  getUserByEmail,
  markPasswordResetRequested,
  updateUserPassword,
  verifyPassword
} from "./db/users.js";
import { tenantMiddleware } from "./middleware/tenant.js";
import { requirePermission, userMiddleware } from "./middleware/user.js";
import { getUserRole, hasPermission } from "./rbac.js";
import { getTenantBySlug } from "./mock/tenants.js";
import { getPostsByTenantAndCategory } from "./mock/posts.js";
import { fetchBookDetail, fetchBookList } from "./aladin.js";

const app = express();
const port = process.env.PORT || 4000;
const webOrigin = process.env.WEB_ORIGIN || "http://localhost:3000";

getMongoClient()
  .then(() => {
    console.log(`MongoDB connected: ${DATABASE_NAME}`);
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
  });

const mockSchedule = [
  {
    id: 1,
    title: "초하루 법회",
    date: "2026-04-07"
  },
  {
    id: 2,
    title: "주말 명상 모임",
    date: "2026-04-12"
  }
];

function issueAuthToken(user) {
  return signJwt({
    sub: user._id.toString(),
    email: user.email ?? "",
    kakaoId: user.kakaoId ?? "",
    nickname: user.nickname ?? user.name ?? ""
  });
}

function getRequestOrigin(req) {
  return `${req.protocol}://${req.get("host")}`;
}

function validateEmailPasswordPayload(email, password) {
  return String(email ?? "").trim().length > 0 && String(password ?? "").trim().length >= 4;
}

async function attachTenantConfig(req, _res, next) {
  try {
    const requestedSlug = String(req.query.slug ?? req.tenant ?? "").toLowerCase();
    const baseTenant = getTenantBySlug(requestedSlug);
    const storedTemple = await getTempleDocument(baseTenant.slug);

    req.tenant = baseTenant.slug;
    req.tenantConfig = {
      ...baseTenant,
      blocks: Array.isArray(storedTemple?.blocks) && storedTemple.blocks.length > 0
        ? storedTemple.blocks
        : baseTenant.blocks
    };

    next();
  } catch (error) {
    next(error);
  }
}

function requireScheduleFeature(req, res, next) {
  if (!req.tenantConfig.features.schedule) {
    return res.status(404).json({ message: "Not Found" });
  }

  next();
}

function validateCommunityCategory(req, res, next) {
  if (!req.tenantConfig.features.community) {
    return res.status(404).json({ message: "Not Found" });
  }

  const category = String(req.params.category ?? req.query.category ?? "").toLowerCase();
  const isValidCategory = req.tenantConfig.categories.some((item) => item.slug === category);

  if (!isValidCategory) {
    return res.status(404).json({ message: "Not Found" });
  }

  req.category = category;
  next();
}

function normalizeBlock(block) {
  return {
    type: block.type,
    title: String(block.title ?? "").trim(),
    description: String(block.description ?? "").trim(),
    items: Array.isArray(block.items)
      ? block.items.map((item) => String(item).trim()).filter(Boolean)
      : [],
    ctaLabel: String(block.ctaLabel ?? "").trim(),
    ctaPath: String(block.ctaPath ?? "").trim()
  };
}

function validateBlocksPayload(blocks) {
  if (!Array.isArray(blocks)) {
    return false;
  }

  const allowedTypes = new Set(["Hero", "Notice", "Schedule", "Community"]);

  return blocks.every((block) => {
    return block && allowedTypes.has(block.type) && String(block.title ?? "").trim().length > 0;
  });
}

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,PUT,POST,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, X-User-Id, Authorization");

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});

app.use(express.json());

app.post("/api/auth/register", async (req, res, next) => {
  try {
    const { email, password, name } = req.body ?? {};

    if (!validateEmailPasswordPayload(email, password)) {
      return res.status(400).json({ message: "이메일과 비밀번호를 확인해 주세요." });
    }

    const existingUser = await getUserByEmail(email);

    if (existingUser) {
      return res.status(409).json({ message: "이미 가입된 이메일입니다." });
    }

    const user = await createUserWithEmail({ email, password, name });
    const token = issueAuthToken(user);

    res.json({
      token,
      message: "회원가입이 완료되었습니다."
    });
  } catch (error) {
    next(error);
  }
});

app.post("/api/auth/login", async (req, res, next) => {
  try {
    const { email, password } = req.body ?? {};

    if (!validateEmailPasswordPayload(email, password)) {
      return res.status(400).json({ message: "이메일과 비밀번호를 확인해 주세요." });
    }

    const user = await getUserByEmail(email);

    if (!user || !(await verifyPassword(password, user.passwordHash))) {
      return res.status(401).json({ message: "이메일 또는 비밀번호가 올바르지 않습니다." });
    }

    const token = issueAuthToken(user);

    res.json({
      token,
      message: "로그인되었습니다."
    });
  } catch (error) {
    next(error);
  }
});

app.post("/api/auth/forgot-password", async (req, res, next) => {
  try {
    const { email } = req.body ?? {};

    if (!String(email ?? "").trim()) {
      return res.status(400).json({ message: "이메일을 입력해 주세요." });
    }

    await markPasswordResetRequested(email);

    res.json({
      message: "비밀번호 재설정 요청이 접수되었습니다."
    });
  } catch (error) {
    next(error);
  }
});

app.post("/api/auth/change-password", userMiddleware, async (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const { currentPassword, newPassword } = req.body ?? {};

    if (!String(newPassword ?? "").trim()) {
      return res.status(400).json({ message: "새 비밀번호를 입력해 주세요." });
    }

    if (!(await verifyPassword(currentPassword, req.user.passwordHash))) {
      return res.status(401).json({ message: "현재 비밀번호가 올바르지 않습니다." });
    }

    await updateUserPassword(req.user._id, newPassword);

    res.json({
      message: "비밀번호가 변경되었습니다."
    });
  } catch (error) {
    next(error);
  }
});

app.get("/api/auth/kakao", (req, res, next) => {
  try {
    const returnTo = String(req.query.returnTo ?? `${webOrigin}/auth/success`);
    const authUrl = buildKakaoAuthUrl({ returnTo });

    res.redirect(authUrl);
  } catch (error) {
    next(error);
  }
});

app.get("/api/auth/kakao/callback", async (req, res, next) => {
  try {
    const code = String(req.query.code ?? "");
    const state = String(req.query.state ?? "");
    const { returnTo } = readKakaoState(state);

    if (!code) {
      return res.status(400).json({ message: "Missing authorization code" });
    }

    const tokenResponse = await fetchKakaoAccessToken({ code, requestOrigin: getRequestOrigin(req) });
    const kakaoProfile = await fetchKakaoProfile(tokenResponse.access_token);
    const user = await findOrCreateUserFromKakao(kakaoProfile);
    const jwt = issueAuthToken(user);

    const successUrl = new URL(returnTo || `${webOrigin}/auth/success`);
    successUrl.searchParams.set("token", jwt);

    res.redirect(successUrl.toString());
  } catch (error) {
    next(error);
  }
});

app.use(tenantMiddleware);
app.use(userMiddleware);
app.use(attachTenantConfig);

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "dharmaro-server" });
});

app.get("/api/aladin/new-books", async (req, res, next) => {
  try {
    const data = await fetchBookList({
      branchType: Number(req.query.branchType ?? 1),
      page: Number(req.query.page ?? 1),
      pageSize: Number(req.query.pageSize ?? 25),
      newType: String(req.query.newType ?? "SpecialNew"),
      sortOrder: req.query.sortOrder ? Number(req.query.sortOrder) : undefined,
      categoryId: req.query.categoryId ? Number(req.query.categoryId) : undefined
    });

    res.json(data);
  } catch (error) {
    next(error);
  }
});

app.get("/api/aladin/book-detail", async (req, res, next) => {
  try {
    const itemId = String(req.query.itemId ?? "").trim();
    const url = String(req.query.url ?? "").trim();

    if (!itemId && !url) {
      return res.status(400).json({ message: "itemId or url is required." });
    }

    const data = await fetchBookDetail({
      itemId: itemId || undefined,
      url: url || undefined
    });

    res.json(data);
  } catch (error) {
    next(error);
  }
});

app.get("/api/tenant/current", (req, res) => {
  res.json({
    ...req.tenantConfig,
    access: {
      role: getUserRole(req.user, req.tenant),
      canEditBlocks: hasPermission(req.user, req.tenant, "block.edit")
    }
  });
});

app.put("/api/temple/:slug/blocks", requirePermission("block.edit"), async (req, res, next) => {
  try {
    const blocks = req.body?.blocks;

    if (!validateBlocksPayload(blocks)) {
      return res.status(400).json({ message: "Invalid blocks payload" });
    }

    const baseTenant = getTenantBySlug(req.params.slug);

    if (baseTenant.slug !== req.params.slug) {
      return res.status(404).json({ message: "Not Found" });
    }

    if (req.tenant !== req.params.slug && req.user?.globalRole !== "super") {
      return res.status(403).json({ message: "Forbidden" });
    }

    const storedTemple = await upsertTempleBlocks(req.params.slug, blocks.map(normalizeBlock));

    res.json({
      ...baseTenant,
      blocks: storedTemple.blocks
    });
  } catch (error) {
    next(error);
  }
});

app.get("/api/schedule", requireScheduleFeature, (req, res) => {
  res.json({
    tenant: req.tenant,
    items: mockSchedule
  });
});

app.get("/api/community/:category", validateCommunityCategory, (req, res) => {
  const category = req.tenantConfig.categories.find((item) => item.slug === req.category);

  res.json({
    tenant: req.tenant,
    category,
    items: []
  });
});

app.get("/api/posts", validateCommunityCategory, (req, res) => {
  res.json({
    tenant: req.tenant,
    category: req.category,
    items: getPostsByTenantAndCategory(req.tenant, req.category)
  });
});

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ message: "Internal Server Error" });
});

app.listen(port, () => {
  console.log(`Dharmaro server listening on port ${port}`);
});