const { createClient } = require("redis");

const redisClient = createClient({
  username: "default",
  password: process.env.REDIS_PASS,
  socket: {
    host: process.env.REDIS_HOST,
    port: process.env.REDIS_PORT,
  },
});

// ❌ Error handler
redisClient.on("error", (err) => {
  console.error("❌ Redis connection error:", err);
});

// ✅ Connected
redisClient.on("connect", () => {
  console.log("✅ Redis connected successfully");
});

// 🔑 IMPORTANT: Connect to Redis
(async () => {
  try {
    await redisClient.connect();
  } catch (err) {
    console.error("❌ Redis failed to connect:", err);
  }
})();

module.exports = redisClient;
