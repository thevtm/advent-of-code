import { expect, test } from "bun:test";
import { INPUT_PATH, SAMPLE_INPUT_PATH, problem_1, problem_2 } from "./solution.ts";

test("problem 1 sample", () => expect(problem_1(SAMPLE_INPUT_PATH, false)).toBe(186276));
test("problem 1", () => expect(problem_1(INPUT_PATH, false)).toBe(43206436));
test("problem 2 sample", () => expect(problem_2(SAMPLE_INPUT_PATH, false)).toBe(193050));
test("problem 2", () => expect(problem_2(INPUT_PATH, false)).toBe(69086280));
