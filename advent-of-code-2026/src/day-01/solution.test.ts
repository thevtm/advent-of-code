import { describe, expect, test } from "bun:test";
import { problem_1, problem_2 } from "./solution.ts";

const INPUT = await Bun.file(`${import.meta.dir}/input.txt`).text();

const SAMPLE_INPUT = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76
`;

describe("problem 1", () => {
  test.each([
    { name: "example", input: SAMPLE_INPUT, expected: 186276 },
  ])("sample $name", ({ input, expected }) => {
    expect(problem_1(input)).toBe(expected);
  });

  test("input", () => {
    expect(problem_1(INPUT)).toBe(43206436);
  });
});

describe("problem 2", () => {
  test.each([
    { name: "example", input: SAMPLE_INPUT, expected: 193050 },
  ])("sample $name", ({ input, expected }) => {
    expect(problem_2(input)).toBe(expected);
  });

  test("input", () => {
    expect(problem_2(INPUT)).toBe(69086280);
  });
});
