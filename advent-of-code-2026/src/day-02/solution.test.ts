import { expect, test } from "bun:test";
import { problem_1, problem_2 } from "./solution.ts";

const INPUT = await Bun.file(`${import.meta.dir}/input.txt`).text();
const P1_SAMPLE_INPUT = await Bun.file(`${import.meta.dir}/input.p1.sample.txt`).text();
const P2_SAMPLE_INPUT = await Bun.file(`${import.meta.dir}/input.p2.sample.txt`).text();

test("problem 1 sample", () => expect(problem_1(P1_SAMPLE_INPUT)).toBe(16));
test("problem 1", () => expect(problem_1(INPUT)).toBe(3505));
test("problem 2 sample", () => expect(problem_2(P2_SAMPLE_INPUT)).toBe(32));
test("problem 2", () => expect(problem_2(INPUT)).toBe(5869));
