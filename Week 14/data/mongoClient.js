import { MongoClient } from "mongodb";

let client;
let database;

export async function connectDatabase() {
  const uri = process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27017";
  const databaseName = process.env.MONGODB_DB ?? "product_store";

  client = new MongoClient(uri);
  await client.connect();

  database = client.db(databaseName);
  await database.command({ ping: 1 });

  await database.collection("users").createIndex(
    { email: 1 },
    { unique: true, name: "unique_users_email" },
  );
  await database.collection("products").createIndex(
    { ownerId: 1 },
    { name: "products_by_owner" },
  );
  await database.collection("sessions").createIndex(
    { expiresAt: 1 },
    { expireAfterSeconds: 0, name: "expire_sessions" },
  );

  console.log(`Connected to MongoDB database: ${databaseName}`);
}

export function getProductsCollection() {
  if (!database) {
    throw new Error("MongoDB is not connected yet");
  }
  return database.collection("products");
}

export function getUsersCollection() {
  if (!database) {
    throw new Error("MongoDB is not connected yet");
  }
  return database.collection("users");
}

export function getSessionsCollection() {
  if (!database) {
    throw new Error("MongoDB is not connected yet");
  }
  return database.collection("sessions");
}

export async function closeDatabase(params) {
  if (client) {
    await client.close();
  }
}
