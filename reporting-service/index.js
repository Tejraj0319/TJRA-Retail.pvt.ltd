const express = require("express");
const app = express();
const statsRoutes = require("./routes/stats.routes");

app.use("/stats", statsRoutes);

const PORT = 3001;
app.listen(PORT, () => console.log(`Reporting service running on port ${PORT}`));
