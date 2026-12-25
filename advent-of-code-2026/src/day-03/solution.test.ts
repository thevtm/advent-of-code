import { describe, expect, test } from "bun:test";
import { problem_1, problem_2 } from "./solution.ts";

const INPUT = await Bun.file(`${import.meta.dir}/input.txt`).text();

describe("day 3", () => {
  describe("problem 1", () => {
    const INPUT_SAMPLES: [string, number][] = [
      ["#...#\n.....\n.....\n.....\n#...#", 1],
      ["#.###\n.##.#\n##.##\n.#.#.\n.##.#", 1],
      ["#..#\n.##.\n.##.\n#..#", 2],
      [".##..\n.##.#\n.....\n#.##.\n..##.", 2],
      ["#.#.#\n.....\n#.#.#\n.....\n#.#.#", 5],
      ["#####\n#####\n#####\n#####\n#####", 30],
    ];

    test.each(INPUT_SAMPLES)("sample %#", (input, expected) => {
      expect(problem_1(input)).toBe(expected);
    });

    test("input", () => {
      expect(problem_1(INPUT)).toBe(364);
    });
  });

  describe("problem 2", () => {
    const INPUT_SAMPLES: [string, number][] = [
      ["#...#\n.....\n.....\n.....\n#...#", 1],
      [".#...\n....#\n.....\n#....\n...#.", 1],
      ["....#..\n.......\n#......\n.......\n......#\n.......\n..#....", 1],
      ["#..#..#\n.......\n.......\n#..#..#\n.......\n.......\n#..#..#", 6],
      ["..#....\n....#..\n.#....#\n...#...\n#....#.\n..#....\n....#..", 6],
      ["#.###\n.##.#\n##.##\n.#.#.\n.##.#", 5],
      ["#######\n#######\n#######\n#######\n#######\n#######\n#######", 196],
    ];

    test.each(INPUT_SAMPLES)("sample %#", (input, expected) => {
      expect(problem_2(input)).toBe(expected);
    });

    test("input", () => {
      expect(problem_2(INPUT)).toBe(1594);
    });
  });
});
