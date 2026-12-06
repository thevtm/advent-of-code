import { readFileSync } from "node:fs";
import { runCli } from "../util/cli.ts";
import assert from "node:assert";

const INPUT_PATH = `${import.meta.dir}/input.txt`;
const P1_SAMPLE_INPUT_PATH = `${import.meta.dir}/input.p1.sample.txt`;
const P2_SAMPLE_INPUT_PATH = `${import.meta.dir}/input.p2.sample.txt`;

const parseInput = (filename: string): string => {
  return readFileSync(filename).toString().trim();
};

// Problem 1
const problem_1 = (inputPath: string, verbose: boolean): string => {
  const WAYPOINTS = "roygbv";
  const waypoints_index = new Map<string, number>(WAYPOINTS.split("").map((c, i) => [c, i]));

  const program = parseInput(inputPath);

  let position = 0;

  for (const next_waypoint of program) {
    const position_index = position % WAYPOINTS.length;
    const next_waypoint_index = waypoints_index.get(next_waypoint);

    assert(next_waypoint_index !== undefined);

    const travel_distance =
      position_index < next_waypoint_index
        ? next_waypoint_index - position_index
        : 6 - (position_index - next_waypoint_index);

    verbose && console.log(`position: ${position} next_waypoint: ${next_waypoint} travel_distance: ${travel_distance}`);

    position += travel_distance;
  }

  return position.toString();
};

// Problem 2
const problem_2 = (inputPath: string, verbose: boolean): string => {
  const WAYPOINTS = "roygbv";
  const waypoints_index = new Map<string, number>(WAYPOINTS.split("").map((c, i) => [c, i]));

  const program = parseInput(inputPath);

  // Count instructions
  const freq = new Map<string, number>(WAYPOINTS.split("").map((el) => [el, 0]));

  for (const instruction of program) {
    freq.set(instruction, freq.get(instruction)! + 1);
  }

  verbose && console.log("freq", freq);

  let distance = 0;
  let position = "r";

  while (true) {
    verbose && console.log(`position: ${position} distance: ${distance}`);

    const position_index = waypoints_index.get(position);
    assert(position_index !== undefined);

    let max_waypoint: string | undefined = undefined;
    let max_waypoint_distance: number = 0;

    for (const [instruction, count] of freq) {
      if (count === 0) {
        verbose && console.log(`\tWe have no "${instruction}" anymore.`);
        freq.delete(instruction);
        continue;
      }

      const instruction_index = waypoints_index.get(instruction);
      assert(instruction_index !== undefined);

      const instruction_distance =
        position_index < instruction_index
          ? instruction_index - position_index
          : 6 - (position_index - instruction_index);

      if (max_waypoint_distance < instruction_distance) {
        max_waypoint = instruction;
        max_waypoint_distance = instruction_distance;
      }
    }

    if (max_waypoint === undefined) {
      verbose && console.log("\tNo more instructions!");
      break;
    }

    verbose && console.log(`\tmax_waypoint: ${max_waypoint} max_waypoint_distance: ${max_waypoint_distance}`);

    position = max_waypoint;
    distance += max_waypoint_distance;
    freq.set(max_waypoint, freq.get(max_waypoint)! - 1);
  }

  return distance.toString();
};

runCli({
  problem_1_input_path: INPUT_PATH,
  problem_1_sample_input_path: P1_SAMPLE_INPUT_PATH,

  problem_2_input_path: INPUT_PATH,
  problem_2_sample_input_path: P2_SAMPLE_INPUT_PATH,

  problem_1_fn: problem_1,
  problem_2_fn: problem_2,
});
