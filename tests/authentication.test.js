const assert = require('assert');
const { resolveLoginAttempt, ERRORS } = require('../src/core/authentication');

function runAuthenticationTests() {
  const developer = resolveLoginAttempt({ name: 'anything', developerKey: 'JAIIDEEP_DEV_2026' });
  assert.strictEqual(developer.ok, true);
  assert.strictEqual(developer.role, 'creator');

  const invalidDeveloper = resolveLoginAttempt({ developerKey: 'BAD_KEY' });
  assert.strictEqual(invalidDeveloper.ok, false);
  assert.strictEqual(invalidDeveloper.error, ERRORS.INVALID_ACCESS_KEY);

  const reservedDeveloper = resolveLoginAttempt({ name: 'jaiideep_creator' });
  assert.strictEqual(reservedDeveloper.ok, true);
  assert.strictEqual(reservedDeveloper.role, 'creator');

  const visitor = resolveLoginAttempt({ name: 'xYz_983ks' });
  assert.strictEqual(visitor.ok, true);
  assert.strictEqual(visitor.role, 'visitor');

  const invalidAadhaar = resolveLoginAttempt({ name: 'ramakrishna', aadhaarNumber: '123' });
  assert.strictEqual(invalidAadhaar.ok, false);
  assert.strictEqual(invalidAadhaar.error, ERRORS.INVALID_AADHAAR_FORMAT);

  const mismatchAadhaar = resolveLoginAttempt({ name: 'tarun', aadhaarNumber: '123456789012' });
  assert.strictEqual(mismatchAadhaar.ok, false);
  assert.strictEqual(mismatchAadhaar.error, ERRORS.AADHAAR_MISMATCH);

  const user = resolveLoginAttempt({ name: 'hussian vali', aadhaarNumber: '456789012345' });
  assert.strictEqual(user.ok, true);
  assert.strictEqual(user.role, 'user');
}

runAuthenticationTests();
console.log('authentication tests passed');
