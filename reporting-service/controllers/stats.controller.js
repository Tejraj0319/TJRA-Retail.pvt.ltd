const StatsService = require("../services/stats.service");

exports.getStats = async (req, res) => {
  const { site_id, date } = req.query;
  const data = await StatsService.getStats(site_id, date);
  res.status(200).json(data);
};
