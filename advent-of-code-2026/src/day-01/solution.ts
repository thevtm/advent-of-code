import { readFileSync } from "node:fs";
import { log } from "../util/log.ts";

const parseInput = (filename: string): number[] => {
  const lines = readFileSync(filename).toString().split("\n");

  // Last line is empty
  lines.pop();

  return lines.map((ln: string) => parseInt(ln, 10));
};

// Problem 1
export const problem_1 = (inputPath: string): number => {
  const nums = parseInput(inputPath);

  const freq = new Map<number, number>();

  for (const num of nums) {
    const cur = freq.get(num) ?? 0;
    freq.set(num, cur + 1);
  }

  log(freq);

  const freq_sorted = Array.from(freq.entries()).sort((a, b) => b[1] - a[1]);

  log(freq_sorted);

  const result = freq_sorted.slice(0, 3).reduce((acc, f) => acc * f[0], 1);

  log(result);

  return result;
};

// Problem 2
export const problem_2 = (inputPath: string): number => {
  const nums = parseInput(inputPath);

  const freq = new Map<number, number>();

  for (const num of nums) {
    const cur = freq.get(num) ?? 0;
    freq.set(num, cur + 1);
  }

  log(freq);

  const freq_sorted = Array.from(freq.entries()).sort((a, b) => a[1] - b[1]);

  log(freq_sorted);

  const result = freq_sorted.slice(0, 3).reduce((acc, f) => acc * f[0], 1);

  log(result);

  return result;
};
