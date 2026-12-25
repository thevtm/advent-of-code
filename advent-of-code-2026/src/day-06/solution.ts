import assert from "node:assert";
import { log, log_dedent, log_indent } from "../util/log.ts";

const parse_input = (input: string): Map<number, Set<number>> => {
  const lines = input.split("\n");
  if (lines[lines.length - 1] === "") lines.pop();

  const REGEX = /(\d+)-(.+)/;
  const graph = new Map<number, Set<number>>();

  for (const line of lines) {
    const match_res = line.match(REGEX);

    assert(match_res !== null);
    assert(typeof match_res[1] === "string");
    assert(typeof match_res[2] === "string");

    const [_, v_str, es_str] = match_res;

    const v = Number.parseInt(v_str, 10);

    if (!graph.has(v)) graph.set(v, new Set());

    for (const e_str of es_str.split(",")) {
      const e = Number.parseInt(e_str, 10);

      if (!graph.has(e)) graph.set(e, new Set());

      graph.get(v)!.add(e);
      graph.get(e)!.add(v);
    }
  }

  return graph;
};

// Problem 1
export const problem_1 = (input: string): number => {
  const graph = parse_input(input);

  log("graph", { graph });

  log();

  const stack: number[] = [];
  const edges_layer = new Map<number, number>();

  for (const [v, es] of graph.entries()) {
    if (es.size > 3) continue;

    edges_layer.set(v, 0);
    stack.push(v);
  }

  while (stack.length > 0) {
    const node = stack.shift()!;
    const edges = graph.get(node)!;
    const layer = edges_layer.get(node);

    assert(layer !== undefined);

    const next_layer_node = edges.values().find((e) => edges_layer.get(e) === undefined);

    if (next_layer_node === undefined) continue;

    edges_layer.set(next_layer_node, layer + 1);
    stack.push(next_layer_node);
  }

  log(`layers`, { edges_layer });

  const center = edges_layer
    .entries()
    .toArray()
    .toSorted((a, b) => b[1] - a[1])[0]!;

  log(`center`, { center });

  return center[0];
};

// Problem 2
export const problem_2 = (
  input: string,
  id_1_pos: [number, number],
  id_2_pos: [number, number],
  id_3_pos: [number, number],
  target_node_id: number,
): [number, number] => {
  const graph = parse_input(input);

  log("graph", { graph });

  log();

  const distances = new Map<string, number>();

  const set_distance = (from: number, to: number, distance: number): void => {
    distances.set(`${from} => ${to}`, distance);
  };

  const get_distance = (from: number, to: number): number | undefined => {
    return distances.get(`${from} => ${to}`);
  };

  set_distance(1, 1, 0);
  set_distance(2, 2, 0);
  set_distance(3, 3, 0);

  for (const from_id of [1, 2, 3]) {
    const stack = [from_id];

    while (stack.length > 0) {
      const to_id = stack.shift()!;

      const distance = get_distance(from_id, to_id);
      assert(distance !== undefined);

      const new_distance = distance + 1;

      const edges = graph.get(to_id);
      assert(edges !== undefined);

      for (const edge_id of edges) {
        if (get_distance(from_id, edge_id) !== undefined) continue;
        set_distance(from_id, edge_id, new_distance);
        stack.push(edge_id);
      }
    }
  }

  log(`distances`, { distances });

  log();

  const target_dist_to_1 = get_distance(1, target_node_id);
  const target_dist_to_2 = get_distance(2, target_node_id);
  const target_dist_to_3 = get_distance(3, target_node_id);

  log(`target`, { target_dist_to_1, target_dist_to_2, target_dist_to_3 });

  let target_pos: [number, number] = [-1, -1];

  Outer: for (let x = 0; x < 2000; x++) {
    for (let y = 0; y < 2000; y++) {
      const dist_to_1 = Math.abs(x - id_1_pos[0]) + Math.abs(y - id_1_pos[1]);
      const dist_to_2 = Math.abs(x - id_2_pos[0]) + Math.abs(y - id_2_pos[1]);
      const dist_to_3 = Math.abs(x - id_3_pos[0]) + Math.abs(y - id_3_pos[1]);

      if (dist_to_1 === target_dist_to_1 && dist_to_2 === target_dist_to_2 && dist_to_3 === target_dist_to_3) {
        target_pos = [x, y];
        break Outer;
      }
    }
  }

  log(`found`, { target_pos });

  return target_pos;
};
