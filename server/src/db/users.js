import bcrypt from "bcrypt";
import { ObjectId } from "mongodb";
import { getMongoDb } from "./mongo.js";

const COLLECTION_NAME = "users";
const PASSWORD_SALT_ROUNDS = 10;

function normalizeEmail(email) {
  return String(email ?? "").trim().toLowerCase();
}

export async function getUsersCollection() {
  const db = await getMongoDb();
  return db.collection(COLLECTION_NAME);
}

export async function getUserByKakaoId(kakaoId) {
  const collection = await getUsersCollection();
  return collection.findOne({ kakaoId });
}

export async function getUserByEmail(email) {
  const collection = await getUsersCollection();
  return collection.findOne({ email: normalizeEmail(email) });
}

export async function getUserByMongoId(id) {
  const collection = await getUsersCollection();
  return collection.findOne({ _id: new ObjectId(id) });
}

export async function hashPassword(password) {
  return bcrypt.hash(String(password), PASSWORD_SALT_ROUNDS);
}

export async function verifyPassword(password, passwordHash) {
  if (!passwordHash) {
    return false;
  }

  return bcrypt.compare(String(password), passwordHash);
}

export async function createUserWithEmail({ email, password, name }) {
  const collection = await getUsersCollection();
  const normalizedEmail = normalizeEmail(email);
  const passwordHash = await hashPassword(password);

  const payload = {
    email: normalizedEmail,
    passwordHash,
    name: String(name ?? "").trim(),
    gender: "",
    mobile: "",
    nickname: String(name ?? "").trim() || normalizedEmail,
    profileImage: "",
    roles: [],
    globalRole: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  const result = await collection.insertOne(payload);
  return collection.findOne({ _id: result.insertedId });
}

export async function updateUserPassword(userId, newPassword) {
  const collection = await getUsersCollection();
  const passwordHash = await hashPassword(newPassword);

  await collection.updateOne(
    { _id: new ObjectId(userId) },
    {
      $set: {
        passwordHash,
        updatedAt: new Date().toISOString()
      },
      $unset: {
        passwordResetRequestedAt: ""
      }
    }
  );

  return collection.findOne({ _id: new ObjectId(userId) });
}

export async function markPasswordResetRequested(email) {
  const collection = await getUsersCollection();
  const normalizedEmail = normalizeEmail(email);

  await collection.updateOne(
    { email: normalizedEmail },
    {
      $set: {
        passwordResetRequestedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    }
  );
}

export async function findOrCreateUserFromKakao(profile) {
  const collection = await getUsersCollection();
  const kakaoAccount = profile.kakao_account ?? {};
  const profileInfo = kakaoAccount.profile ?? {};
  const normalizedEmail = normalizeEmail(kakaoAccount.email);
  const existing = await collection.findOne({ kakaoId: String(profile.id) });

  const userData = {
    kakaoId: String(profile.id),
    email: existing?.email ?? normalizedEmail,
    name: kakaoAccount.name ?? profile.properties?.nickname ?? profileInfo.nickname ?? "",
    gender: kakaoAccount.gender ?? existing?.gender ?? "",
    mobile: kakaoAccount.phone_number ?? existing?.mobile ?? "",
    nickname: profile.properties?.nickname ?? profileInfo.nickname ?? existing?.nickname ?? "",
    profileImage: profile.properties?.profile_image ?? profileInfo.profile_image_url ?? existing?.profileImage ?? "",
    roles: existing?.roles ?? [],
    globalRole: existing?.globalRole ?? null,
    updatedAt: new Date().toISOString()
  };

  if (!existing) {
    await collection.insertOne({
      ...userData,
      passwordHash: null,
      createdAt: new Date().toISOString()
    });

    return collection.findOne({ kakaoId: userData.kakaoId });
  }

  await collection.updateOne(
    { _id: existing._id },
    {
      $set: userData
    }
  );

  return collection.findOne({ _id: existing._id });
}