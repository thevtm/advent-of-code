import { expect, test } from "bun:test";
import { INPUT_PATH, P1_SAMPLE_INPUT_PATH, P2_SAMPLE_INPUT_PATH, problem_1, problem_2 } from "./solution.ts";

test("problem 1 sample", () => expect(problem_1(P1_SAMPLE_INPUT_PATH, false)).toBe(16));
test("problem 1", () => expect(problem_1(INPUT_PATH, false)).toBe(3505));
test("problem 2 sample", () => expect(problem_2(P2_SAMPLE_INPUT_PATH, false)).toBe(32));
test("problem 2", () => expect(problem_2(INPUT_PATH, false)).toBe(5869));
