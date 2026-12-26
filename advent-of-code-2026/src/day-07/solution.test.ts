import { describe, expect, test } from "bun:test";
import { problem_1, problem_2 } from "./solution.ts";

const INPUT = await Bun.file(`${import.meta.dir}/input.txt`).text();
const SAMPLE_INPUT = await Bun.file(`${import.meta.dir}/input.sample.txt`).text();

describe("day 7", () => {
  describe.only("problem 1", () => {
    test("sample", () => {
      expect(problem_1(SAMPLE_INPUT)).toEqual([10185, 13797]);
    });

    test("input", () => {
      expect(problem_1(INPUT)).toEqual([14998, 12951]);
    });
  });

  describe("problem 2", () => {
    test("sample", () => {
      expect(problem_2(SAMPLE_INPUT)).toEqual([12, 22]);
    });

    test("input", () => {
      expect(problem_2(INPUT)).toEqual([27, 45]);
    });
  });
});
