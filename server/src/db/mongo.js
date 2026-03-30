import { MongoClient } from "mongodb";

const DATABASE_NAME = "DhamaroDB";

let mongoClientPromise;

function readMongoConfig() {
  const address = process.env.MONGODB_ADDR;
  const username = process.env.MONGO_USERNAME;
  const password = process.env.MONGO_PWD;

  if (!address) {
    throw new Error("Missing MONGODB_ADDR environment variable");
  }

  if (!username) {
    throw new Error("Missing MONGO_USERNAME environment variable");
  }

  if (!password) {
    throw new Error("Missing MONGO_PWD environment variable");
  }

  return {
    address,
    username,
    password
  };
}

export function buildMongoUri() {
  const { address, username, password } = readMongoConfig();
  const encodedUsername = encodeURIComponent(username);
  const encodedPassword = encodeURIComponent(password);

  return `mongodb://${encodedUsername}:${encodedPassword}@${address}`;
}

export function getMongoClient() {
  if (!mongoClientPromise) {
    const uri = buildMongoUri();
    const client = new MongoClient(uri);
    mongoClientPromise = client.connect();
  }

  return mongoClientPromise;
}

export async function getMongoDb() {
  const client = await getMongoClient();
  return client.db(DATABASE_NAME);
}

export { DATABASE_NAME };