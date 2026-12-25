import { describe, expect, test } from "bun:test";
import { problem_1, problem_2 } from "./solution.ts";

const INPUT = await Bun.file(`${import.meta.dir}/input.txt`).text();

describe("day 4", () => {
  describe("problem 1", () => {
    const INPUT_SAMPLES: [string, number][] = [
      ["rgbrgbrgbr", 3],
      ["?rv", 2],
      ["o??v???y", 5],
      ["??bg?v??", 4],
      ["??b?????", 1],
      ["???", 1],
    ];

    test.each(INPUT_SAMPLES)("sample %#", (input, expected) => {
      expect(problem_1(input)).toBe(expected);
    });

    test("input", () => {
      expect(problem_1(INPUT)).toBe(8048);
    });
  });

  describe("problem 2", () => {
    const INPUT_SAMPLE = `
rro??
?g
?g???
??r?????
??g?
??
yy?v?o
???v
b?g??
?y??v?or
????r?o
??
?????
?r??v?r
`;

    test("sample", () => {
      expect(problem_2(INPUT_SAMPLE)).toBe(16);
    });

    test("input", () => {
      expect(problem_2(INPUT)).toBe(1846);
    });
  });
});
