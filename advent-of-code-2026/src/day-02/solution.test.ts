import { describe, expect, test } from "bun:test";
import { problem_1, problem_2 } from "./solution.ts";

const INPUT = await Bun.file(`${import.meta.dir}/input.txt`).text();

describe("day 2", () => {
  describe("problem 1", () => {
    test.each([{ input: "obbvb", expected: 16 }])("sample $input", ({ input, expected }) => {
      expect(problem_1(input)).toBe(expected);
    });

    test("input", () => {
      expect(problem_1(INPUT)).toBe(3505);
    });
  });

  describe("problem 2", () => {
    test.each([
      { input: "rybryb", expected: 32 },
      { input: "vrvbvg", expected: 33 },
      { input: "groovyyoyo", expected: 55 },
      { input: "roygbvroygbvroygbv", expected: 103 },
    ])("sample $input", ({ input, expected }) => {
      expect(problem_2(input)).toBe(expected);
    });

    test("input", () => {
      expect(problem_2(INPUT)).toBe(5869);
    });
  });
});
