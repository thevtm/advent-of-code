import { expect, test } from "bun:test";
import { problem_1, problem_2 } from "./solution.ts";

const INPUT_PATH = `${import.meta.dir}/input.txt`;
const P1_SAMPLE_INPUT_PATH = `${import.meta.dir}/input.p1.sample.txt`;
const P2_SAMPLE_INPUT_PATH = `${import.meta.dir}/input.p2.sample.txt`;

test("problem 1 sample", () => expect(problem_1(P1_SAMPLE_INPUT_PATH)).toBe(16));
test("problem 1", () => expect(problem_1(INPUT_PATH)).toBe(3505));
test("problem 2 sample", () => expect(problem_2(P2_SAMPLE_INPUT_PATH)).toBe(32));
test("problem 2", () => expect(problem_2(INPUT_PATH)).toBe(5869));
