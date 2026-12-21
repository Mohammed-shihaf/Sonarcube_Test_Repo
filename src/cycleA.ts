import { helperB } from './cycleB';
export function helperA(x: number): number { return x > 0 ? helperB(x - 1) : 0; }
