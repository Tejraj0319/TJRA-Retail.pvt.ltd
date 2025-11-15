const connectRedis = require("../../shared/queue");

async function pushEvent(event) {
  const redisClient = await connectRedis();
  await redisClient.rPush("events", JSON.stringify(event));
}

module.exports = {
  pushEvent,
};
