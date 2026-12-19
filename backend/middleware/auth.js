const crypto = require("crypto");

// Use JWT_SECRET from environment (recommended in Railway).
// Falls back to an ephemeral secret in local dev so startup never crashes.
const JWT_SECRET =
  process.env.JWT_SECRET ||
  (() => {
    console.warn(
      "[Security Warning] JWT_SECRET is not set. Using a temporary process secret — set JWT_SECRET in production environment variables."
    );
    return crypto.randomBytes(32).toString("hex");
  })();

const TOKEN_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

function base64UrlEncode(input) {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

function base64UrlDecode(str) {
  const padded = str.replace(/-/g, "+").replace(/_/g, "/");
  const padLen = (4 - (padded.length % 4)) % 4;
  return Buffer.from(padded + "=".repeat(padLen), "base64").toString("utf8");
}

function signToken(payload) {
  const now = Math.floor(Date.now() / 1000);
  const header = base64UrlEncode(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const body = base64UrlEncode(
    JSON.stringify({
      ...payload,
      iat: now,
      exp: now + TOKEN_TTL_SECONDS,
    })
  );
  const signature = crypto
    .createHmac("sha256", JWT_SECRET)
    .update(`${header}.${body}`)
    .digest("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");

  return `${header}.${body}.${signature}`;
}

function verifyToken(token) {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;

  const [header, body, sig] = parts;
  const expectedSig = crypto
    .createHmac("sha256", JWT_SECRET)
    .update(`${header}.${body}`)
    .digest("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;

  try {
    const parsedHeader = JSON.parse(base64UrlDecode(header));
    if (parsedHeader.alg !== "HS256") return null;
    const payload = JSON.parse(base64UrlDecode(body));
    const now = Math.floor(Date.now() / 1000);
    if (!payload.exp || payload.exp < now) return null;
    return payload;
  } catch {
    return null;
  }
}

function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization || "";
  if (!authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Authentication required. Please log in again.",
    });
  }

  const token = authHeader.slice(7).trim();
  const payload = verifyToken(token);
  if (!payload || !payload.userId) {
    return res.status(401).json({
      message: "Invalid or expired session. Please log in again.",
    });
  }

  req.user = payload;
  return next();
}

function requireSelf(getTargetUserId) {
  return (req, res, next) => {
    const targetId = Number(getTargetUserId(req));
    const authId = Number(req.user?.userId);

    if (!Number.isInteger(targetId) || targetId <= 0) {
      return res.status(400).json({ message: "Valid user ID is required" });
    }

    if (targetId !== authId) {
      return res.status(403).json({
        message: "Forbidden: you can only access your own account data.",
      });
    }

    return next();
  };
}

function createRateLimiter({ windowMs = 15 * 60 * 1000, max = 30 } = {}) {
  const hits = new Map();

  return (req, res, next) => {
    const ip = req.ip || req.socket?.remoteAddress || "unknown";
    const now = Date.now();
    const record = hits.get(ip);

    if (!record || now - record.start > windowMs) {
      hits.set(ip, { count: 1, start: now });
      return next();
    }

    record.count += 1;
    if (record.count > max) {
      return res.status(429).json({
        message: "Too many requests. Please wait a few minutes and try again.",
      });
    }

    return next();
  };
}

module.exports = {
  signToken,
  verifyToken,
  requireAuth,
  requireSelf,
  createRateLimiter,
};
