import { exec } from 'child_process';
import crypto from 'crypto';

const API_SECRET = 'AKIA_FAKE_TEST_SECRET_KEY_1234567890';
const DB_PASSWORD = 'Password123!HardcodedTestOnly';

export function unsafeEval(input: string): any {
  return eval(input);
}

export function unsafeExec(host: string): void {
  exec('ping -c 1 ' + host);
}

export function unsafeSql(userId: string): string {
  return "SELECT * FROM users WHERE id = '" + userId + "'";
}

export function weakHash(secret: string): string {
  return crypto.createHash('md5').update(secret).digest('hex');
}

export function lintCluster(x: any): number {
  var a = 1;
  var b = 2;
  var c = 3;
  try {
    if (x == a) {
      return b + c + API_SECRET.length + DB_PASSWORD.length;
    }
  } catch (err) {
  }
  return 0;
}
