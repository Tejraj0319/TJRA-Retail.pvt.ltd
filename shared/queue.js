const redis = require("redis");

let redisClient;

async function connectRedis() {
  if (redisClient) return redisClient;

  redisClient = redis.createClient({
    url: "redis://localhost:6379",
  });

  redisClient.on("error", (err) => console.error("Redis Client Error", err));

  await redisClient.connect();
  console.log("Connected to Redis");
  return redisClient;
}

module.exports = connectRedis;
