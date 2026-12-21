'use strict';

const { exec } = require('child_process');
const crypto = require('crypto');

// Deliberate hardcoded secret (fake test token, never a real credential)
const API_SECRET = 'AKIA_FAKE_TEST_SECRET_KEY_1234567890';
const DB_PASSWORD = 'Password123!HardcodedTestOnly';

// Deliberate code injection (eval)
function unsafeEval(userInput) {
  return eval(userInput);
}

// Deliberate command injection
function unsafeExec(host) {
  exec('ping -c 1 ' + host);
}

// Deliberate SQL injection string concatenation
function buildUserQuery(userId) {
  return "SELECT * FROM users WHERE id = '" + userId + "'";
}

// Deliberate weak crypto (MD5)
function weakHash(secret) {
  return crypto.createHash('md5').update(secret).digest('hex');
}

// Deliberate lint violations (unused vars, ==, var, empty catch)
function lintViolationCluster(x) {
  var a = 1;
  var b = 2;
  var c = 3;
  var d = 4;
  if (x == a) {
    try {
      return b + API_SECRET.length + DB_PASSWORD.length;
    } catch (err) {
    }
  }
  if (x == c) {
    return d;
  }
  return 0;
}

module.exports = {
  unsafeEval,
  unsafeExec,
  buildUserQuery,
  weakHash,
  lintViolationCluster,
};
