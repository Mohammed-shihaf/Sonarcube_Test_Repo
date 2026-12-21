import { helperA } from './cycleA';
export function helperB(x: number): number { return x > 0 ? helperA(x - 1) : 1; }
