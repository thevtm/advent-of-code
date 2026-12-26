import assert from "node:assert";
import { init as Z3, killThreads as Z3CleanUp } from "z3-solver";

import { log, log_dedent, log_indent } from "../util/log.ts";

const parse_input = (input: string): string[] => {
  const lines = input.split("\n");
  if (lines[lines.length - 1] === "") lines.pop();
  return lines;
};

type Pos = [number, number];
type PosMap = Map<string, Pos>;
type SolverFn = (positions: PosMap) => boolean;

// Problem 1
export const problem_1 = (input: string): Pos => {
  // Parse
  const lines = parse_input(input);

  log("input", { input, lines });

  log();

  const absolute_position_solver = (line: string): SolverFn | undefined => {
    // A is at 10606,13707
    const ABSOLUTE_POSITION_REGEX = /([A-Z]+) is at (\d+),(\d+)/;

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
      if (positions.has(label)) {
        log(`already solved "${label}"`, { line });
        return true;
      }

      positions.set(label, pos);
      log(`solved "${line}"`, { pos });
      return true;
    };
  };

  const relative_position_solver = (line: string): SolverFn | undefined => {
    // B is +17,-161 from A
    const RELATIVE_POSITION_REGEX = /([A-Z]+) is ([+-]\d+),([+-]\d+) from ([A-Z]+)/;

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
      const pos = positions.get(label);
      const relative_pos = positions.get(relative_label);

      const has_pos = pos !== undefined;
      const has_relative_pos = relative_pos !== undefined;

      if (has_pos && has_relative_pos) {
        log(`already solved "${label}"`, { line });
        return true;
      }

      if (!has_pos && !has_relative_pos) {
        log(`unable to solve "${line}"`, { relative_pos });
        return false;
      }

      if (!has_pos && has_relative_pos) {
        const pos: Pos = [relative_pos[0] + offset[0], relative_pos[1] + offset[1]];
        positions.set(label, pos);
        log(`solved "${line}"`, { relative_pos, offset, pos });
        return false;
      }

      if (has_pos && !has_relative_pos) {
        const relative_pos: Pos = [pos[0] - offset[0], pos[1] - offset[1]];
        positions.set(relative_label, relative_pos);
        log(`solved relative "${line}"`, { relative_pos, offset, pos });
        return false;
      }

      throw "Unreachable!";
    };
  };

  const between_solver = (line: string): SolverFn | undefined => {
    // SHOVEL is between F and C
    const BETWEEN_REGEX = /([A-Z]+) is between ([A-Z]+) and ([A-Z]+)/;

    const regex_match = line.match(BETWEEN_REGEX);

    if (regex_match === null) return undefined;

    assert(regex_match[1] !== undefined);
    assert(regex_match[2] !== undefined);
    assert(regex_match[3] !== undefined);

    const label = regex_match[1];
    assert(label.length > 0);

    const a_label = regex_match[2];
    assert(a_label.length > 0);

    const b_label = regex_match[3];
    assert(b_label.length > 0);

    log(`parsed "${line}"`, { label, a_label, b_label });

    return (positions) => {
      const pos = positions.get(label);
      const a_pos = positions.get(a_label);
      const b_pos = positions.get(b_label);

      const has_pos = pos !== undefined;
      const has_a_pos = a_pos !== undefined;
      const has_b_pos = b_pos !== undefined;

      if (has_pos && has_a_pos && has_b_pos) {
        log(`already solved "${label}"`, { line });
        return true;
      }

      if (!has_pos && has_a_pos && has_b_pos) {
        const pos: Pos = [(a_pos[0] + b_pos[0]) / 2, (a_pos[1] + b_pos[1]) / 2];
        positions.set(label, pos);
        log(`solved pos "${line}"`, { a_pos, b_pos, pos });
        return false;
      }

      if (has_pos && !has_a_pos && has_b_pos) {
        const a_pos: Pos = [2 * pos[0] - b_pos[0], 2 * pos[1] - b_pos[1]];
        positions.set(a_label, a_pos);
        log(`solved a_pos "${line}"`, { a_pos, b_pos, pos });
        return false;
      }

      if (has_pos && has_a_pos && !has_b_pos) {
        const b_pos: Pos = [2 * pos[0] - a_pos[0], 2 * pos[1] - a_pos[1]];
        positions.set(b_label, b_pos);
        log(`solved b_pos "${line}"`, { a_pos, b_pos, pos });
        return false;
      }

      log(`unable to solve "${line}"`, { a_pos, b_pos });
      return false;
    };
  };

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
    const pos_map_len = pos_map.size;

    log(`iteration ${i}`, { pos_map_len });

    const new_unsolved = [];

    log_indent();

    for (const solver of unsolved) {
      if (!solver(pos_map)) new_unsolved.push(solver);
    }

    log_dedent();

    if (unsolved.length === 0) break;

    if (unsolved.length === new_unsolved.length && pos_map_len === pos_map.size) {
      log(`unable to solve remaining`, { unsolved_length: unsolved.length, pos_map_len });
      break;
    }

    unsolved = new_unsolved;
  }

  log();

  log(`done`, { pos_map, shovel_pos: pos_map.get("SHOVEL") });

  return pos_map.get("SHOVEL")!;
};

// Problem 2
export const problem_2 = async (input: string): Promise<Pos> => {
  const lines = parse_input(input);

  const z3 = await Z3();
  const { Solver, Real, isRealVal } = new z3.Context("main");
  const solver = new Solver();

  for (const line of lines) {
    // A is at 10606,13707
    const ABSOLUTE_POSITION_REGEX = /([A-Z]+) is at (\d+),(\d+)/;
    const abs_match = line.match(ABSOLUTE_POSITION_REGEX);

    if (abs_match !== null) {
      assert(abs_match[1] !== undefined);
      assert(abs_match[2] !== undefined);
      assert(abs_match[3] !== undefined);

      const label = abs_match[1];
      assert(label.length > 0);

      const x = Number.parseInt(abs_match[2], 10);
      assert(Number.isFinite(x));

      const y = Number.parseInt(abs_match[3], 10);
      assert(Number.isFinite(y));

      log(`parsed "${line}"`, { label, x, y });

      const var_x = Real.const(`${label}_x`);
      const var_y = Real.const(`${label}_y`);

      solver.add(var_x.eq(x));
      solver.add(var_y.eq(y));

      continue;
    }

    // B is +17,-161 from A
    const RELATIVE_POSITION_REGEX = /([A-Z]+) is ([+-]\d+),([+-]\d+) from ([A-Z]+)/;
    const rel_match = line.match(RELATIVE_POSITION_REGEX);

    if (rel_match !== null) {
      assert(rel_match[1] !== undefined);
      assert(rel_match[2] !== undefined);
      assert(rel_match[3] !== undefined);
      assert(rel_match[4] !== undefined);

      const a_label = rel_match[1];
      assert(a_label.length > 0);

      const x = Number.parseInt(rel_match[2], 10);
      assert(Number.isFinite(x));

      const y = Number.parseInt(rel_match[3], 10);
      assert(Number.isFinite(y));

      const b_label = rel_match[4];
      assert(b_label.length > 0);

      log(`parsed "${line}"`, { a_label, x, y, b_label });

      const var_a_x = Real.const(`${a_label}_x`);
      const var_a_y = Real.const(`${a_label}_y`);

      const var_b_x = Real.const(`${b_label}_x`);
      const var_b_y = Real.const(`${b_label}_y`);

      solver.add(var_b_x.add(x).eq(var_a_x));
      solver.add(var_b_y.add(y).eq(var_a_y));

      continue;
    }

    // SHOVEL is between F and C
    const BETWEEN_REGEX = /([A-Z]+) is between ([A-Z]+) and ([A-Z]+)/;
    const btw_match = line.match(BETWEEN_REGEX);

    if (btw_match !== null) {
      assert(btw_match[1] !== undefined);
      assert(btw_match[2] !== undefined);
      assert(btw_match[3] !== undefined);

      const a = btw_match[1];
      assert(a.length > 0);

      const b = btw_match[2];
      assert(b.length > 0);

      const c = btw_match[3];
      assert(c.length > 0);

      log(`parsed "${line}"`, { a, b, c });

      const var_a_x = Real.const(`${a}_x`);
      const var_a_y = Real.const(`${a}_y`);

      const var_b_x = Real.const(`${b}_x`);
      const var_b_y = Real.const(`${b}_y`);

      const var_c_x = Real.const(`${c}_x`);
      const var_c_y = Real.const(`${c}_y`);

      solver.add(var_b_x.add(var_c_x).div(2).eq(var_a_x));
      solver.add(var_b_y.add(var_c_y).div(2).eq(var_a_y));

      continue;
    }

    throw "Unreachable!";
  }

  const check = await solver.check();

  assert(check === "sat");

  const model = solver.model();

  const x = model.eval(Real.const(`X_x`));
  const y = model.eval(Real.const(`X_y`));

  assert(isRealVal(x));
  assert(isRealVal(y));

  const x_val = Number(x.asNumber());
  const y_val = Number(y.asNumber());

  await Z3CleanUp(z3.em);

  return [x_val, y_val];
};
