const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 20;
const attemptsByIp = new Map();

export function authRateLimit(req, res, next) {
  const ip = req.ip ?? req.socket.remoteAddress ?? "unknown";
  const now = Date.now();
  const current = attemptsByIp.get(ip);

  if (!current || current.resetAt <= now) {
    attemptsByIp.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    next();
    return;
  }

  if (current.count >= MAX_ATTEMPTS) {
    const retryAfterSeconds = Math.ceil((current.resetAt - now) / 1000);
    res.setHeader("Retry-After", String(retryAfterSeconds));
    res.status(429).json({
      status: "fail",
      message: "Too many account requests. Please wait and try again.",
    });
    return;
  }

  current.count += 1;

  if (attemptsByIp.size > 10_000) {
    for (const [entryIp, entry] of attemptsByIp) {
      if (entry.resetAt <= now) {
        attemptsByIp.delete(entryIp);
      }
    }
  }

  next();
}
