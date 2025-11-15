const { MongoClient } = require("mongodb");

const mongoUrl = "mongodb://localhost:27017";
const dbName = "analyticsDB";

let db;

async function connectDB() {
  if (db) return db;
  const client = new MongoClient(mongoUrl);
  await client.connect();
  console.log("Connected to MongoDB");
  db = client.db(dbName);
  return db;
}

module.exports = connectDB;
