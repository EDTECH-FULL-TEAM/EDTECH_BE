'use strict';

// NODE_ENV must be stated. A missing value is treated as production (the safe
// choice: no dev shortcuts, AUTH_SECRET required); an unknown value stops startup.
const KNOWN_ENVS = ['development', 'test', 'production'];
const env = process.env.NODE_ENV || 'production';
if (!KNOWN_ENVS.includes(env)) {
  throw new Error(`NODE_ENV must be one of ${KNOWN_ENVS.join(', ')} (got "${env}")`);
}
const isLocal = env === 'development' || env === 'test';

const required = (name) => {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is required`);
  return value;
};
const int = (name) => {
  const value = Number(required(name));
  if (!Number.isSafeInteger(value)) throw new Error(`${name} must be an integer`);
  return value;
};
const bool = (name) => {
  const value = required(name);
  if (value !== 'true' && value !== 'false') throw new Error(`${name} must be true or false`);
  return value === 'true';
};

// Signs session tokens. AUTH_SECRET must be supplied in every environment;
// production requires a long random value so sessions cannot be forged.
const authSecret = required('AUTH_SECRET');
if (!isLocal && (!authSecret || authSecret.length < 32)) {
  throw new Error(`AUTH_SECRET (at least 32 characters) is required when NODE_ENV=${env}`);
}

// The x-user-id header lets tests and curl act as any user without logging in.
// It needs both a local NODE_ENV and an explicit opt-in, so a mis-set
// environment can never turn it on by accident.
const devUserHeader = isLocal && process.env.ALLOW_DEV_USER_HEADER === 'true';

module.exports = Object.freeze({
  env,
  isProd: env === 'production',
  port: int('PORT'),
  mongoUri: required('MONGODB_URI'),
  // Number of proxy hops in front of the app (load balancer, CDN). Needed so
  // req.ip, and therefore IP rate limiting, sees the real client address.
  trustProxy: int('TRUST_PROXY_HOPS'),

  mock: {
    // Grace window for network latency on submit after the deadline.
    submitGraceSec: int('MOCK_SUBMIT_GRACE_SEC'),
    // Sessions that allow pausing cannot be wall-clock bounded; cap their lifetime instead.
    pausableSessionTtlHours: int('MOCK_PAUSABLE_TTL_HOURS'),
    // Exclude questions served in the user's last N sessions.
    recentSessionsToExclude: int('MOCK_RECENT_EXCLUDE'),
  },

  auth: {
    secret: authSecret,
    sessionDays: int('AUTH_SESSION_DAYS'),
    cookieName: required('AUTH_COOKIE_NAME'),
    devUserHeader,
    // Comma-separated emails that may open the admin portal. Empty = nobody.
    adminEmails: (process.env.ADMIN_EMAILS || '')
      .split(',')
      .map((e) => e.trim().toLowerCase())
      .filter(Boolean),
  },

  seed: {
    // On startup, build indexes and fill missing reference data (see src/db/bootstrap.js). Idempotent.
    auto: bool('AUTO_SEED'),
    // Every chapter is topped up to this many generated questions. 0 = skip.
    questionsPerTopic: int('SEED_QUESTIONS_PER_TOPIC'),
  },

  stats: {
    flushIntervalMs: int('STATS_FLUSH_MS'),
    maxBufferedQuestions: int('STATS_MAX_BUFFER'),
    // Below this many attempts, "percent correct" is noise and is not shown.
    minAttemptsForPercent: int('STATS_MIN_ATTEMPTS'),
  },
});
