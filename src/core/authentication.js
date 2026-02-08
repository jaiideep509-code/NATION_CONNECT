const { mockDatabase } = require('../data/mockDatabase');

const ERRORS = {
  USER_NOT_FOUND: 'User not found. Please enter a valid name.',
  INVALID_AADHAAR_FORMAT: 'Invalid Aadhaar number. Aadhaar must be 12 digits.',
  AADHAAR_MISMATCH: 'Aadhaar verification failed.',
  INVALID_ACCESS_KEY: 'Invalid access key.',
};

const DESTINATIONS = {
  CREATOR: 'developer-dashboard',
  USER: 'main-user-dashboard',
  VISITOR: 'public-website-view',
};

function normalize(value) {
  return String(value || '').trim().toLowerCase();
}

function isRandomLikeName(name) {
  const raw = String(name || '').trim();
  if (!raw) return false;

  // Demo-friendly heuristic: mixed case/digits/underscores or long consonant-heavy token.
  const complexToken = /[A-Z]/.test(raw) && /[a-z]/.test(raw) && /\d|_/.test(raw);
  const noisyLength = raw.length >= 10 && /\d/.test(raw);
  return complexToken || noisyLength;
}

function validateAadhaarFormat(aadhaarNumber) {
  return /^\d{12}$/.test(String(aadhaarNumber || ''));
}

function resolveLoginAttempt({ name, aadhaarNumber, developerKey }) {
  const normalizedName = normalize(name);

  // 1) Developer / Creator Access (highest priority)
  if (developerKey) {
    if (developerKey === mockDatabase.developer.accessKey) {
      return {
        ok: true,
        role: 'creator',
        destination: DESTINATIONS.CREATOR,
        aadhaarStatus: 'Linked',
      };
    }
    return { ok: false, error: ERRORS.INVALID_ACCESS_KEY };
  }

  if (normalizedName && normalizedName === normalize(mockDatabase.developer.reservedIdentifier)) {
    return {
      ok: true,
      role: 'creator',
      destination: DESTINATIONS.CREATOR,
      aadhaarStatus: 'Linked',
    };
  }

  const matchedUser = mockDatabase.users.find((user) => normalize(user.name) === normalizedName);

  // 2) Random / Non-Registered Name Bypass
  if (!matchedUser) {
    if (isRandomLikeName(name) || normalizedName) {
      return {
        ok: true,
        role: 'visitor',
        destination: DESTINATIONS.VISITOR,
        aadhaarStatus: 'Verified',
      };
    }
    return { ok: false, error: ERRORS.USER_NOT_FOUND };
  }

  // 3) Registered User Flow
  if (!validateAadhaarFormat(aadhaarNumber)) {
    return { ok: false, error: ERRORS.INVALID_AADHAAR_FORMAT };
  }

  if (String(aadhaarNumber) !== matchedUser.aadhaarNumber) {
    return { ok: false, error: ERRORS.AADHAAR_MISMATCH };
  }

  return {
    ok: true,
    role: 'user',
    destination: DESTINATIONS.USER,
    aadhaarStatus: 'Verified',
    userId: matchedUser.userId,
    displayName: matchedUser.name,
  };
}

module.exports = {
  ERRORS,
  DESTINATIONS,
  validateAadhaarFormat,
  resolveLoginAttempt,
};
