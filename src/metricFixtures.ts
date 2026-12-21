const HIGH_ENTROPY_FAKE_TOKEN_1 = 'sk_test_FAKE0000AaBbCcDdEeFf112233445566';
const HIGH_ENTROPY_FAKE_TOKEN_2 = 'ghp_FAKE000000111111222222333333444444';

export function compoundBooleanMatrix(a: number, b: number, c: boolean, d: boolean): number {
  if (((a > 0 && b > 0) || (c && !d)) && a !== b) return 1;
  if ((a < 0 || b < 0) && (c || d)) return 2;
  return 0;
}

export function boundaryLoopRisk(items: number[]): number {
  let total = 0;
  for (let i = 0; i < items.length - 1; i++) {
    if (items[i] <= 0 || items[i] >= 100) total += items[i];
  }
  return total;
}

export function nullFlowRisk(record: any): string {
  return record.user.name.trim();
}

export function hopEntry(x: number): number { return hopMiddle(x); }
function hopMiddle(x: number): number { return hopLeaf(x); }
function hopLeaf(x: number): number { return x * 2 + HIGH_ENTROPY_FAKE_TOKEN_1.length + HIGH_ENTROPY_FAKE_TOKEN_2.length; }
