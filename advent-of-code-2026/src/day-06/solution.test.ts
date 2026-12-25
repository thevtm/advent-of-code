import { describe, expect, test } from "bun:test";
import { problem_1, problem_2 } from "./solution.ts";

const INPUT = await Bun.file(`${import.meta.dir}/input.txt`).text();
const SAMPLE_INPUT = await Bun.file(`${import.meta.dir}/input.sample.txt`).text();

describe("day 6", () => {
  describe("problem 1", () => {
    test("sample", () => {
      expect(problem_1(SAMPLE_INPUT)).toBe(6);
    });

    test("input", () => {
      expect(problem_1(INPUT)).toBe(603);
    });
  });

  describe("problem 2", () => {
    test("sample", () => {
      expect(problem_2(SAMPLE_INPUT, [11, 20], [10, 22], [12, 20], 7)).toEqual([12, 22]);
    });

    test("input", () => {
      expect(problem_2(INPUT, [47, 30], [29, 59], [56, 35], 2026)).toEqual([27, 45]);
    });
  });
});
