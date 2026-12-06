import { readFileSync } from "node:fs";
import { runCli } from "../util/cli.ts";

const INPUT_PATH = `${import.meta.dir}/input.txt`;
const SAMPLE_INPUT_PATH = `${import.meta.dir}/input.sample.txt`;

const parseInput = (filename: string): number[] => {
  const lines = readFileSync(filename).toString().split("\n");

  // Last line is empty
  lines.pop();

  return lines.map((ln: string) => parseInt(ln, 10));
};

// Problem 1
const problem_1 = (inputPath: string, verbose: boolean): string => {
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

  return result.toString();
};

// Problem 2
const problem_2 = (inputPath: string, verbose: boolean): string => {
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

  return result.toString();
};

runCli({
  problem_1_input_path: INPUT_PATH,
  problem_1_sample_input_path: SAMPLE_INPUT_PATH,

  problem_2_input_path: INPUT_PATH,
  problem_2_sample_input_path: SAMPLE_INPUT_PATH,

  problem_1_fn: problem_1,
  problem_2_fn: problem_2,
});
