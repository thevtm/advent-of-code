import { existsSync } from "node:fs";
import { relative } from "node:path";
import { formatDuration, timeIt } from "./time.ts";

export type ProblemResult = string | number | bigint;
export type ProblemFn = (inputPath: string, verbose: boolean) => ProblemResult;

export type ProblemNumber = 1 | 2;

export type ProblemConfig = {
  fn: ProblemFn;
  /** Path to the real input. */
  input: string;
  /** Path to the sample input. */
  sample: string;
};

export type Problems = Partial<Record<ProblemNumber, ProblemConfig>>;

type Target = { problem: ProblemNumber; sample: boolean };

type ParsedArgs = {
  targets: Target[];
  verbose: boolean;
  help: boolean;
  unknown: string[];
};

const TARGET_RE = /^([12])(s?)$/;

const parseArgs = (argv: string[]): ParsedArgs => {
  const parsed: ParsedArgs = { targets: [], verbose: false, help: false, unknown: [] };

  for (const arg of argv) {
    if (arg === "-v" || arg === "--verbose") {
      parsed.verbose = true;
      continue;
    }

    if (arg === "-h" || arg === "--help") {
      parsed.help = true;
      continue;
    }

    const match = TARGET_RE.exec(arg);
    if (match != null) {
      parsed.targets.push({ problem: Number(match[1]) as ProblemNumber, sample: match[2] === "s" });
      continue;
    }

    parsed.unknown.push(arg);
  }

  return parsed;
};

const printHelp = (cmd: string): void => {
  console.log(`Usage: ${cmd} [targets...] [options]

Targets (run in the order given):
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
};

const runTarget = (target: Target, config: ProblemConfig, verbose: boolean): void => {
  const label = `Problem ${target.problem}${target.sample ? " sample" : ""}`;
  const inputPath = target.sample ? config.sample : config.input;

  if (!existsSync(inputPath)) {
    console.error(`${label}: input file not found: ${relative(process.cwd(), inputPath)}`);
    process.exitCode = 1;
    return;
  }

  const { result, elapsedNs } = timeIt(() => config.fn(inputPath, verbose));
  console.log(`${label} result is "${result}" (${formatDuration(elapsedNs)})`);
};

/** Runs the solution's problems according to the command line arguments. */
export const runCli = (problems: Problems): void => {
  const cmd = `bun ${relative(process.cwd(), Bun.argv[1] ?? "solution.ts")}`;
  const args = parseArgs(Bun.argv.slice(2));

  if (args.unknown.length > 0) {
    console.error(`Unknown argument(s): ${args.unknown.join(", ")}\n`);
    printHelp(cmd);
    process.exitCode = 1;
    return;
  }

  if (args.help || args.targets.length === 0) {
    printHelp(cmd);
    return;
  }

  for (const target of args.targets) {
    const config = problems[target.problem];

    if (config == null) {
      console.warn(`Problem ${target.problem} is not implemented yet`);
      continue;
    }

    runTarget(target, config, args.verbose);
  }
};
