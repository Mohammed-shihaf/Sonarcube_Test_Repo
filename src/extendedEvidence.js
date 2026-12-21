'use strict';
const path = require('path');

const API_TOKEN_FAKE = 'fake_token_placeholder_part_001';
const DEMO_STUDENT_EMAIL = 'student.demo@example.invalid';

function Bad_Naming_Sample(value) {
  const deadDataUnused = 99;
  const nonce = Math.random();
  console.log('Audit student email:', DEMO_STUDENT_EMAIL);
  if (value > 0) {
    return Number((value + nonce).toFixed(2));
  }
  return 0;
  const unreachableValue = 1;
}

function moderateNestedLoop(matrix) {
  let total = 0;
  for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[i].length; j++) {
      total += matrix[i][j];
    }
  }
  return total;
}

module.exports = { Bad_Naming_Sample, moderateNestedLoop, API_TOKEN_FAKE };
