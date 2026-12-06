import { relative } from "node:path";

export type ProblemFn = (inputPath: string, verbose: boolean) => string;

export type CliOptions = {
  problem_1_input_path: string;
  problem_1_sample_input_path: string;

  problem_2_input_path: string;
  problem_2_sample_input_path: string;

  problem_1_fn?: ProblemFn;
  problem_2_fn?: ProblemFn;
};

export const runCli = (options: CliOptions): void => {
  const args = new Set(Bun.argv.slice(2));

  if (args.size === 0 || args.has("-h") || args.has("--help")) {
    const cmd = `bun ${relative(process.cwd(), Bun.argv[1] ?? "solution.ts")}`;

    console.log(`Usage: ${cmd} [targets...] [options]

Targets:
  1     Run problem 1 on the real input
  1s    Run problem 1 on the sample input
  2     Run problem 2 on the real input
  2s    Run problem 2 on the sample input

Options:
  -v, --verbose   Print intermediate values
  -h, --help      Show this help

Examples:
  ${cmd} 1s 1
  ${cmd} 2s -v`);
    return;
  }

  const verbose = args.has("-v") || args.has("--verbose");

  if (options.problem_1_fn != null) {
    if (args.has("1s")) {
      const res = options.problem_1_fn(options.problem_1_sample_input_path, verbose);
      console.log(`Problem 1 sample result is "${res}"`);
    }

    if (args.has("1")) {
      const res = options.problem_1_fn(options.problem_1_input_path, verbose);
      console.log(`Problem 1 result is "${res}"`);
    }
  }

  if (options.problem_2_fn != null) {
    if (args.has("2s")) {
      const res = options.problem_2_fn(options.problem_2_sample_input_path, verbose);
      console.log(`Problem 2 sample result is "${res}"`);
    }

    if (args.has("2")) {
      const res = options.problem_2_fn(options.problem_2_input_path, verbose);
      console.log(`Problem 2 result is "${res}"`);
    }
  }
};
