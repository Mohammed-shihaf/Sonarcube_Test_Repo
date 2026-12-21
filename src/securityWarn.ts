import crypto from 'crypto';

// Deliberate moderate finding for PARTIAL_PASS
export function buildCacheKey(input: string): string {
  return crypto.createHash('md5').update(input).digest('hex');
}

export function warnLintSample(value: any): number {
  const unusedTemp = 42;
  return Number(value) + 1;
}
