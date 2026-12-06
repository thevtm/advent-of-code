import { readFileSync } from "node:fs";
import { runCli } from "../util/cli.ts";

const parseInput = (filename: string): number[] => {
  const lines = readFileSync(filename).toString().split("\n");

  // Last line is empty
  lines.pop();

  return lines.map((ln: string) => parseInt(ln, 10));
};

// Problem 1
const problem_1 = (inputPath: string, verbose: boolean): number => {
  const nums = parseInput(inputPath);

  const freq = new Map<number, number>();

  for (const num of nums) {
    const cur = freq.get(num) ?? 0;
    freq.set(num, cur + 1);
  }

  verbose && console.log(freq);

  const freq_sorted = Array.from(freq.entries()).sort((a, b) => b[1] - a[1]);

  verbose && console.log(freq_sorted);

  const result = freq_sorted.slice(0, 3).reduce((acc, f) => acc * f[0], 1);

  verbose && console.log(result);

  return result;
};

// Problem 2
const problem_2 = (inputPath: string, verbose: boolean): number => {
  const nums = parseInput(inputPath);

  const freq = new Map<number, number>();

  for (const num of nums) {
    const cur = freq.get(num) ?? 0;
    freq.set(num, cur + 1);
  }

  verbose && console.log(freq);

  const freq_sorted = Array.from(freq.entries()).sort((a, b) => a[1] - b[1]);

  verbose && console.log(freq_sorted);

  const result = freq_sorted.slice(0, 3).reduce((acc, f) => acc * f[0], 1);

  verbose && console.log(result);

  return result;
};

runCli(import.meta.dir, { 1: problem_1, 2: problem_2 });
