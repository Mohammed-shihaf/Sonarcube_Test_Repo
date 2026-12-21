import path from 'path';

const API_TOKEN_FAKE = 'fake_token_placeholder_part_001';
const DEMO_STUDENT_EMAIL = 'student.demo@example.invalid';

export function Bad_Naming_Sample(value: number): number {
  const deadDataUnused = 99;
  const nonce = Math.random();
  console.log('Audit student email:', DEMO_STUDENT_EMAIL);
  if (value > 0) {
    return Number((value + nonce).toFixed(2));
  }
  return 0;
}

export function moderateNestedLoop(matrix: number[][]): number {
  let total = 0;
  for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[i].length; j++) {
      total += matrix[i][j];
    }
  }
  return total + API_TOKEN_FAKE.length;
}
