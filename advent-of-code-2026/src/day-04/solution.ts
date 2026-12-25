import { log, log_dedent, log_indent } from "../util/log.ts";

const parseInput = (input: string): string[] => {
  const lines = input.split("\n");
  if (lines[lines.length - 1] === "") lines.pop();
  return lines;
};

// Problem 1
export const problem_1 = (input: string): number => {
  const bar_codes = parseInput(input);

  let instructions_count = 0;

  for (const bar_code of bar_codes) {
    log("bar_code", { bar_code });
    log_indent();

    PatternLength: for (let pattern_length = 1; pattern_length <= bar_code.length; pattern_length++) {
      if (pattern_length < bar_code.length) {
        for (let pi = 0; pi < pattern_length; pi++) {
          let it = pi;
          let lc = "?";

          while (it < bar_code.length && (lc === "?" || bar_code[it] === lc || bar_code[it] === "?")) {
            if (bar_code[it] !== "?") lc = bar_code[it]!;
            it += pattern_length;
          }

          if (it < bar_code.length) {
            log("not a match", { pattern_length, pattern_index: pi, last_character: lc });
            continue PatternLength;
          }
        }
      }

      log("match", { pattern_length });

      instructions_count += pattern_length;

      log("instructions", { instructions_count });

      break;
    }

    log_dedent();
  }

  return instructions_count;
};

// Problem 2
export const problem_2 = (input: string): number => {
  const bar_code = parseInput(input).join("").replaceAll("\n", "").trim();

  let instructions_count = 0;

  log("bar_code", { bar_code });
  log_indent();

  PatternLength: for (let pattern_length = 1; pattern_length <= bar_code.length; pattern_length++) {
    if (pattern_length < bar_code.length) {
      for (let pi = 0; pi < pattern_length; pi++) {
        let it = pi;
        let lc = "?";

        while (it < bar_code.length && (lc === "?" || bar_code[it] === lc || bar_code[it] === "?")) {
          if (bar_code[it] !== "?") lc = bar_code[it]!;
          it += pattern_length;
        }

        if (it < bar_code.length) {
          log("not a match", { pattern_length, pattern_index: pi, last_character: lc });
          continue PatternLength;
        }
      }
    }

    log("match", { pattern_length });

    instructions_count += pattern_length;

    log("instructions", { instructions_count });

    break;
  }

  log_dedent();

  return instructions_count;
};
