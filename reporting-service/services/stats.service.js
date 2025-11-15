const connectDB = require("../../shared/db");

exports.getStats = async (site_id, date) => {
  const db = await connectDB();
  const collection = db.collection("events");

  const match = { site_id };
  if (date) {
    const start = new Date(date);
    const end = new Date(date);
    end.setDate(end.getDate() + 1);
    match.timestamp = { $gte: start.toISOString(), $lt: end.toISOString() };
  }

  const events = await collection.find(match).toArray();
  const total_views = events.length;
  const unique_users = new Set(events.map(e => e.user_id)).size;

  const pathsCount = {};
  events.forEach(e => {
    pathsCount[e.path] = (pathsCount[e.path] || 0) + 1;
  });

  const top_paths = Object.entries(pathsCount)
    .map(([path, views]) => ({ path, views }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 5);

  return { site_id, date, total_views, unique_users, top_paths };
};
