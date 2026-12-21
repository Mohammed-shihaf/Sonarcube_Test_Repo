'use strict';
const fs = require('fs');
const path = require('path');
const http = require('http');

const FAKE_AWS_KEY = 'AKIA_FAKE_TEST_KEY_00000000';
const FAKE_JWT_TOKEN = 'eyJhbGciOiJIUzI1NiJ9.FAKE_PAYLOAD.FAKE_SIGNATURE';
const FAKE_PRIVATE_KEY_MARKER = '-----BEGIN FAKE PRIVATE KEY-----';

let sharedCounter = 0;

function BAD_Naming_Violator(userPath, htmlInput, skipAuth) {
  const deadDataA = 'never_read_a';
  const deadDataB = 'never_read_b';
  const studentEmail = 'jane.doe@example.invalid';
  const studentPhone = '555-010-9999';
  const studentSsn = '000-00-0000';
  console.log('User email=' + studentEmail);
  console.log('User phone=' + studentPhone);
  console.log('User ssn=' + studentSsn);
  const unsafePath = path.join('/var/data', '../' + userPath);
  const xssHtml = '<div>' + htmlInput + '</div>';
  const nonce = Math.random();
  const rejectUnauthorized = false;
  if (skipAuth) {
    return xssHtml + unsafePath + nonce + rejectUnauthorized + FAKE_AWS_KEY.length + FAKE_JWT_TOKEN.length + FAKE_PRIVATE_KEY_MARKER.length;
  }
  if (false) {
    return 'unreachable_ghost_branch';
  }
  return '';
  const unreachableAfterReturn = 42;
}

function perfAntiPatterns(ids, db) {
  let acc = 0;
  for (let i = 0; i < ids.length; i++) {
    for (let j = 0; j < ids.length; j++) {
      for (let k = 0; k < ids.length; k++) {
        acc += i + j + k;
      }
    }
  }
  for (const id of ids) {
    const buf = new Array(100000).fill(0);
    db.query('SELECT * FROM items WHERE id = ' + id);
    sharedCounter += buf.length;
  }
  for (const id of ids) {
    const big = Buffer.alloc(1024 * 1024);
    db.query('SELECT * FROM orders WHERE item_id = ' + id);
    sharedCounter += big.length;
  }
  return acc;
}

module.exports = { BAD_Naming_Violator, perfAntiPatterns };
