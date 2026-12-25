import assert from "node:assert";
import { log, log_dedent, log_indent } from "../util/log.ts";

const parseInput = (input: string): string[] => {
  const lines = input.split("\n");
  if (lines[lines.length - 1] === "") lines.pop();
  return lines;
};

// Problem 1
export const problem_1 = (input: string): number => {
  const grid = parseInput(input);

  const width = grid[0]!.length;
  const height = grid.length;

  log("grid", { width, height });
  log();

  let square_count = 0;

  for (let j = 0; j < height - 1; j++) {
    for (let i = 0; i < width - 1; i++) {
      const top_left = grid[j]?.[i];

      assert(top_left !== undefined, `top_left is undefined i: ${i} j: ${j}`);

      if (top_left === ".") continue;

      log("cell", { i, j });
      log_indent();

      const max_width = width - i;
      const max_height = height - j;
      const max_size = Math.min(max_width, max_height);

      log("max", { max_width, max_height, max_size });

      for (let size = 1; size < max_size; size++) {
        const top_right = grid[j]?.[i + size];
        const bottom_left = grid[j + size]?.[i];
        const bottom_right = grid[j + size]?.[i + size];

        log("size", { size, top_right, bottom_left, bottom_right });

        assert(top_right !== undefined);
        assert(bottom_left !== undefined);
        assert(bottom_right !== undefined);

        if (top_right === "." || bottom_left === "." || bottom_right === ".") continue;

        square_count++;

        log_indent();
        log("square_count", { square_count });
        log_dedent();
      }

      log_dedent();
      log();
    }
  }

  return square_count;
};

// Problem 2
export const problem_2 = (input: string): number => {
  const grid = parseInput(input);

  const width = grid[0]!.length;
  const height = grid.length;

  log("grid", { width, height });
  log();

  let square_count = 0;

  for (let j = 0; j < height - 1; j++) {
    for (let i = 0; i < width - 1; i++) {
      const top_left = grid[j]?.[i];

      assert(top_left !== undefined, `top_left is undefined i: ${i} j: ${j}`);

      if (top_left === ".") continue;

      log("cell", { i, j });
      log_indent();

      const max_width = width;
      const max_height = height - j;
      const max_size = Math.min(max_width, max_height);

      log("max", { max_width, max_height, max_size });

      for (let size = 1; size < max_size; size++) {
        const max_rotations = size;

        for (let rotation = 0; rotation < max_rotations; rotation++) {
          const top_right = grid[j + rotation]?.[i + size - rotation];
          const bottom_left = grid[j + size - rotation]?.[i - rotation];
          const bottom_right = grid[j + size]?.[i - rotation + (size - rotation)];

          log("size", { size, rotation, top_right, bottom_left, bottom_right });

          if (top_right === undefined || bottom_left === undefined || bottom_right === undefined) continue;

          if (top_right === "." || bottom_left === "." || bottom_right === ".") continue;

          square_count++;

          log_indent();
          log("square_count", { square_count });
          log_dedent();
        }
      }

      log_dedent();
      log();
    }
  }

  return square_count;
};
