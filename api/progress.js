// Zero-dependency Vercel Serverless Function for Upstash Redis Cloud Sync
// Namespaced under "yumcha:progress:<syncKey>" so it never touches other projects!

export default async function handler(req, res) {
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;

  if (!redisUrl || !redisToken) {
    return res.status(503).json({
      ok: false,
      cloudEnabled: false,
      error: "Upstash Redis is not linked to this Vercel project yet."
    });
  }

  const rawKey = (req.query && req.query.key) || "";
  const cleanKey = String(rawKey).trim().toLowerCase().replace(/[^a-z0-9_-]/g, "");
  if (!cleanKey || cleanKey.length < 3 || cleanKey.length > 40) {
    return res.status(400).json({
      ok: false,
      error: "Sync passcode must be 3-40 letters, numbers, dashes, or underscores."
    });
  }

  const redisKey = `yumcha:progress:${cleanKey}`;
  const headers = {
    Authorization: `Bearer ${redisToken}`,
    "Content-Type": "application/json"
  };

  try {
    if (req.method === "GET") {
      const r = await fetch(`${redisUrl}/get/${encodeURIComponent(redisKey)}`, { headers });
      const data = await r.json();
      if (!r.ok) {
        return res.status(500).json({ ok: false, error: "Redis read failed." });
      }
      const state = data.result ? JSON.parse(data.result) : null;
      return res.status(200).json({ ok: true, cloudEnabled: true, state });
    }

    if (req.method === "POST") {
      const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
      if (!body || typeof body !== "object") {
        return res.status(400).json({ ok: false, error: "Invalid progress payload." });
      }
      const payloadStr = JSON.stringify(body);
      if (payloadStr.length > 100000) {
        return res.status(413).json({ ok: false, error: "Payload too large." });
      }

      const r = await fetch(`${redisUrl}/set/${encodeURIComponent(redisKey)}`, {
        method: "POST",
        headers,
        body: payloadStr
      });
      if (!r.ok) {
        return res.status(500).json({ ok: false, error: "Redis write failed." });
      }
      return res.status(200).json({ ok: true, cloudEnabled: true, savedAt: Date.now() });
    }

    return res.status(405).json({ ok: false, error: "Method not allowed" });
  } catch (err) {
    return res.status(500).json({ ok: false, error: "Sync server error." });
  }
}
