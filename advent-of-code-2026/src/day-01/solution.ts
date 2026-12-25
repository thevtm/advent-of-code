import { log } from "../util/log.ts";

const parseInput = (input: string): number[] => {
  const lines = input.split("\n");

  // Last line is empty
  lines.pop();

  return lines.map((ln: string) => parseInt(ln, 10));
};

// Problem 1
export const problem_1 = (input: string): number => {
  const nums = parseInput(input);

  const freq = new Map<number, number>();

  for (const num of nums) {
    const cur = freq.get(num) ?? 0;
    freq.set(num, cur + 1);
  }

  log("freq", { freq });

  const freq_sorted = Array.from(freq.entries()).sort((a, b) => b[1] - a[1]);

  log("freq_sorted", { freq_sorted });

  const result = freq_sorted.slice(0, 3).reduce((acc, f) => acc * f[0], 1);

  log("result", { result });

  return result;
};

// Problem 2
export const problem_2 = (input: string): number => {
  const nums = parseInput(input);

  const freq = new Map<number, number>();

  for (const num of nums) {
    const cur = freq.get(num) ?? 0;
    freq.set(num, cur + 1);
  }

  log("freq", { freq });

  const freq_sorted = Array.from(freq.entries()).sort((a, b) => a[1] - b[1]);

  log("freq_sorted", { freq_sorted });

  const result = freq_sorted.slice(0, 3).reduce((acc, f) => acc * f[0], 1);

  log("result", { result });

  return result;
};
