const crypto = require('crypto');

// Generates a 6-digit OTP code using a cryptographically secure RNG
// (Math.random() is predictable and must not be used for auth codes).
module.exports = () => {
  return crypto.randomInt(100000, 1000000).toString();
};
