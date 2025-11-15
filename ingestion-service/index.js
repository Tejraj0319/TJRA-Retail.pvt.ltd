const express = require("express");
const app = express();
const eventRoutes = require("./routes/event.routes");
const connectRedis = require("../shared/queue");

app.use(express.json());
app.use("/event", eventRoutes);

const PORT = 3000;

async function startServer() {
  await connectRedis();
  app.listen(PORT, () => console.log(`Ingestion service running on port ${PORT}`));
}

startServer();
