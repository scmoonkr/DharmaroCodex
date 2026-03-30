import { getMongoDb } from "./mongo.js";

const COLLECTION_NAME = "temples";

export async function getTemplesCollection() {
  const db = await getMongoDb();
  return db.collection(COLLECTION_NAME);
}

export async function getTempleDocument(slug) {
  const collection = await getTemplesCollection();
  return collection.findOne({ slug });
}

export async function upsertTempleBlocks(slug, blocks) {
  const collection = await getTemplesCollection();

  await collection.updateOne(
    { slug },
    {
      $set: {
        slug,
        blocks,
        updatedAt: new Date().toISOString()
      }
    },
    { upsert: true }
  );

  return getTempleDocument(slug);
}