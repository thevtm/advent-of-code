import assert from "node:assert";
import { log, log_dedent, log_indent } from "../util/log.ts";

const parse_input = (input: string): string[] => {
  const lines = input.split("\n");
  if (lines[lines.length - 1] === "") lines.pop();
  return lines;
};

type Pos = [number, number];
type PosMap = Map<string, Pos>;
type SolverFn = (positions: PosMap) => boolean;

const sum_pos = (pos_a: Pos, pos_b: Pos): Pos => [pos_a[0] + pos_b[0], pos_a[1] + pos_b[1]];

// Problem 1
export const problem_1 = (input: string): Pos => {
  const lines = parse_input(input);

  log("input", { input, lines });

  log();

  // A is at 10606,13707
  const ABSOLUTE_POSITION_REGEX = /([A-Z]+) is at (\d+),(\d+)/;

  const absolute_position_solver = (line: string): SolverFn | undefined => {
    const regex_match = line.match(ABSOLUTE_POSITION_REGEX);

    if (regex_match === null) return undefined;

    assert(regex_match[1] !== undefined);
    assert(regex_match[2] !== undefined);
    assert(regex_match[3] !== undefined);

    const label = regex_match[1];
    assert(label.length > 0);

    const x = Number.parseInt(regex_match[2], 10);
    assert(Number.isFinite(x));

    const y = Number.parseInt(regex_match[3], 10);
    assert(Number.isFinite(y));

    log(`parsed "${line}"`, { label, x, y });

    const pos: Pos = [x, y];

    return (positions) => {
      // assert(!positions.has(label));
      if (positions.has(label)) {
        log(`already solved "${label}"`, { line });
        return true;
      }

      positions.set(label, pos);
      log(`solved "${line}"`, { pos });
      return true;
    };
  };

  // B is +17,-161 from A
  const RELATIVE_POSITION_REGEX = /([A-Z]+) is ([+-]\d+),([+-]\d+) from ([A-Z]+)/;

  const relative_position_solver = (line: string): SolverFn | undefined => {
    const regex_match = line.match(RELATIVE_POSITION_REGEX);

    if (regex_match === null) return undefined;

    assert(regex_match[1] !== undefined);
    assert(regex_match[2] !== undefined);
    assert(regex_match[3] !== undefined);
    assert(regex_match[4] !== undefined);

    const label = regex_match[1];
    assert(label.length > 0);

    const x = Number.parseInt(regex_match[2], 10);
    assert(Number.isFinite(x));

    const y = Number.parseInt(regex_match[3], 10);
    assert(Number.isFinite(y));

    const relative_label = regex_match[4];
    assert(relative_label.length > 0);

    log(`parsed "${line}"`, { label, x, y, relative_label });

    const offset: Pos = [x, y];

    return (positions) => {
      // assert(!positions.has(label));
      if (positions.has(label)) {
        log(`already solved "${label}"`, { line });
        return true;
      }

      const relative_pos = positions.get(relative_label);

      if (relative_pos === undefined) {
        log(`unable to solve "${line}"`, { relative_pos });
        return false;
      }

      const pos = sum_pos(relative_pos, offset);
      positions.set(label, pos);
      log(`solved "${line}"`, { relative_pos, offset, pos });
      return true;
    };
  };

  // SHOVEL is between F and C
  const BETWEEN_REGEX = /([A-Z]+) is between ([A-Z]+) and ([A-Z]+)/;

  const between_solver = (line: string): SolverFn | undefined => {
    const regex_match = line.match(BETWEEN_REGEX);

    if (regex_match === null) return undefined;

    assert(regex_match[1] !== undefined);
    assert(regex_match[2] !== undefined);
    assert(regex_match[3] !== undefined);

    const label = regex_match[1];
    assert(label.length > 0);

    const between_a_label = regex_match[2];
    assert(between_a_label.length > 0);

    const between_b_label = regex_match[3];
    assert(between_b_label.length > 0);

    log(`parsed "${line}"`, { label, between_a_label, between_b_label });

    return (positions) => {
      // assert(!positions.has(label));
      if (positions.has(label)) {
        log(`already solved "${label}"`, { line });
        return true;
      }

      const between_a_pos = positions.get(between_a_label);
      const between_b_pos = positions.get(between_b_label);

      if (between_a_pos === undefined || between_b_pos === undefined) {
        log(`unable to solve "${line}"`, { between_a_pos, between_b_pos });
        return false;
      }

      const pos = sum_pos(between_a_pos, between_b_pos);
      pos[0] /= 2;
      pos[1] /= 2;

      positions.set(label, pos);
      log(`solved "${line}"`, { between_a_pos, between_b_pos, pos });
      return true;
    };
  };

  // Parse
  const solvers: SolverFn[] = [];

  for (const line of lines) {
    const solver = absolute_position_solver(line) ?? relative_position_solver(line) ?? between_solver(line);
    assert(solver !== undefined);

    solvers.push(solver);
  }

  log();

  // Solve
  const LIMIT = 1000;
  const pos_map: PosMap = new Map();

  let unsolved = [...solvers];

  for (let i = 0; i < LIMIT; i++) {
    log(`iteration ${i}`);

    const new_unsolved = [];

    log_indent();

    for (const solver of unsolved) {
      if (!solver(pos_map)) new_unsolved.push(solver);
    }

    log_dedent();

    if (unsolved.length === 0) break;

    if (unsolved.length === new_unsolved.length) {
      log(`unable to solve remaining`, { unsolved_length: unsolved.length });
      break;
    }

    unsolved = new_unsolved;
  }

  log();

  log(`done`, { pos_map, shovel_pos: pos_map.get("SHOVEL") });

  return pos_map.get("SHOVEL")!;
};

// Problem 2
export const problem_2 = (input: string): Pos => {
  return [0, 0];
};
