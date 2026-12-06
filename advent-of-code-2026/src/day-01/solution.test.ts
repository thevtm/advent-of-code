import { expect, test } from "bun:test";
import { problem_1, problem_2 } from "./solution.ts";

const INPUT = await Bun.file(`${import.meta.dir}/input.txt`).text();
const SAMPLE_INPUT = await Bun.file(`${import.meta.dir}/input.sample.txt`).text();

test("problem 1 sample", () => expect(problem_1(SAMPLE_INPUT)).toBe(186276));
test("problem 1", () => expect(problem_1(INPUT)).toBe(43206436));
test("problem 2 sample", () => expect(problem_2(SAMPLE_INPUT)).toBe(193050));
test("problem 2", () => expect(problem_2(INPUT)).toBe(69086280));
