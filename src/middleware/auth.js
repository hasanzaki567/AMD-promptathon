function apiKeyAuth(req, res, next) {
  const apiKey = req.headers['x-api-key'];
  if (process.env.REQUIRE_API_KEY === 'true') {
    if (!apiKey || apiKey !== process.env.API_KEY) {
      return res.status(401).json({ error: 'Unauthorized: Invalid or missing API key' });
    }
  }
  next();
}

module.exports = { apiKeyAuth };
