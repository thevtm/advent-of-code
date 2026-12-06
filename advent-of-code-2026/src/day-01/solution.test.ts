import { expect, test } from "bun:test";
import { problem_1, problem_2 } from "./solution.ts";

const INPUT_PATH = `${import.meta.dir}/input.txt`;
const SAMPLE_INPUT_PATH = `${import.meta.dir}/input.sample.txt`;

test("problem 1 sample", () => expect(problem_1(SAMPLE_INPUT_PATH)).toBe(186276));
test("problem 1", () => expect(problem_1(INPUT_PATH)).toBe(43206436));
test("problem 2 sample", () => expect(problem_2(SAMPLE_INPUT_PATH)).toBe(193050));
test("problem 2", () => expect(problem_2(INPUT_PATH)).toBe(69086280));
