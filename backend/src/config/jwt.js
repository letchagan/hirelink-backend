// The signing secret must come from the environment. A hardcoded fallback in a
// public repository lets anyone forge tokens (including admin tokens).
if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  throw new Error('JWT_SECRET must be set to a random value of at least 32 characters.');
}

module.exports = {
  secret: process.env.JWT_SECRET,
  expiresIn: '24h'
};
