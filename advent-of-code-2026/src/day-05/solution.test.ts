import { describe, expect, test } from "bun:test";
import { problem_1, problem_2 } from "./solution.ts";

const INPUT = `[oct] [bksp] [0->2] [*7] [9] [/2] [8] [1->9] [*5]`;
const INPUT_SAMPLE = `[9] [*9] [/2] [1->9] [oct] [bksp]`;

describe("day 5", () => {
  describe("problem 1", () => {
    test("sample", () => {
      expect(problem_1(INPUT_SAMPLE)).toBe(4268);
    });

    test("input", () => {
      expect(problem_1(INPUT)).toBe(22743);
    });
  });

  describe("problem 2", () => {
    test("sample", () => {
      expect(problem_2(INPUT_SAMPLE)).toBe(35332647);
    });

    test("input", () => {
      expect(problem_2(INPUT)).toBe(42939414);
    });
  });
});
