const HIGH_ENTROPY_FAKE_TOKEN = 'sk_test_FAKE0000AaBbCcDdEeFf112233445566';

export function compoundBooleanCheck(a: number, b: number, c: boolean): boolean {
  return (a > 0 && b > 0) || c;
}

export function boundaryLoopSample(items: number[]): number {
  let count = 0;
  for (let i = 0; i < items.length - 1; i++) {
    if (items[i] <= 10) count++;
  }
  return count + HIGH_ENTROPY_FAKE_TOKEN.length;
}
