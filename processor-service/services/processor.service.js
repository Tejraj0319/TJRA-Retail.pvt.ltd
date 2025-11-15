const connectRedis = require("../../shared/queue");
const connectDB = require("../../shared/db");

async function processEvent(event) {
  const db = await connectDB();
  const collection = db.collection("events");
  await collection.insertOne(JSON.parse(event));
  console.log("Event saved:", event);
}
async function startProcessing() {
  const redisClient = await connectRedis();
  console.log("Processor started...");

  while (true) {
    const event = await redisClient.lPop("events");
    if (event) {
      await processEvent(event);
    } else {
      await new Promise((res) => setTimeout(res, 1000));
    }
  }
}

module.exports = {
  startProcessing,
  processEvent,
};
