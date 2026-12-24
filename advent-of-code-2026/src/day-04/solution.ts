import { log } from "../util/log.ts";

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
    log(`bar_code: ${bar_code}`);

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
            log(`\tpattern_length: ${pattern_length} pattern_index: ${pi} last_character: ${lc} not a match`);
            continue PatternLength;
          }
        }
      }

      log(`\tpattern_length: ${pattern_length} matches`);

      instructions_count += pattern_length;

      log(`\tinstruction_count: ${instructions_count}`);

      break;
    }
  }

  return instructions_count;
};

// Problem 2
export const problem_2 = (input: string): number => {
  const bar_code = parseInput(input).join("").replaceAll("\n", "").trim();

  let instructions_count = 0;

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
          log(`\tpattern_length: ${pattern_length} pattern_index: ${pi} last_character: ${lc} not a match`);
          continue PatternLength;
        }
      }
    }

    log(`\tpattern_length: ${pattern_length} matches`);

    instructions_count += pattern_length;

    log(`\tinstruction_count: ${instructions_count}`);

    break;
  }

  return instructions_count;
};
