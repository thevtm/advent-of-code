import assert from "node:assert";
import { log, log_dedent, log_indent } from "../util/log.ts";

const parse_input = (input: string): string[] => {
  return input.split(" ");
};

// [A]
const DIGIT_BTN_REGEX = /\[(\d)\]/;

const make_digit_btn_fn = (btn_str: string) => {
  const regex_match = btn_str.match(DIGIT_BTN_REGEX);

  assert(regex_match !== null);
  assert(regex_match[1] !== undefined);

  const btn_value = Number.parseInt(regex_match[1], 10);

  assert(Number.isFinite(btn_value));

  log("parsed [A] btn", { btn_str, value: btn_value });

  return (val: number) => val * 10 + btn_value;
};

// [*A]
const MULT_BTN_REGEX = /\[\*(\d)\]/;

const make_mult_btn_fn = (btn_str: string) => {
  const regex_match = btn_str.match(MULT_BTN_REGEX);

  assert(regex_match !== null);
  assert(regex_match[1] !== undefined);

  const btn_value = Number.parseInt(regex_match[1], 10);

  assert(Number.isFinite(btn_value));

  log("parsed [*A] btn", { btn_str, value: btn_value });

  return (val: number) => val * btn_value;
};

// [/A]
const DIV_BTN_REGEX = /\[\/(\d)\]/;

const make_div_btn_fn = (btn_str: string) => {
  const regex_match = btn_str.match(DIV_BTN_REGEX);

  assert(regex_match !== null);
  assert(regex_match[1] !== undefined);

  const btn_value = Number.parseInt(regex_match[1], 10);

  assert(Number.isFinite(btn_value));

  log("parsed [/A] btn", { btn_str, value: btn_value });

  return (val: number) => Math.floor(val / btn_value);
};

// [A->B]
const REPLACE_BTN_REGEX = /\[(\d)->(\d)\]/;

const make_replace_btn_fn = (btn_str: string) => {
  const regex_match = btn_str.match(REPLACE_BTN_REGEX);

  assert(regex_match !== null);
  assert(regex_match[1] !== undefined);
  assert(regex_match[2] !== undefined);

  const from_digit = regex_match[1];
  const to_digit = regex_match[2];

  assert(from_digit.length === 1);
  assert(to_digit.length === 1);

  log("parsed [A->B] btn", { btn_str, from: from_digit, to: to_digit });

  return (val: number) => Number.parseInt(val.toString().replaceAll(from_digit, to_digit), 10);
};

// [oct]
const OCT_BTN_REGEX = /\[oct\]/;

const make_oct_btn_fn = (btn_str: string) => {
  const regex_match = btn_str.match(OCT_BTN_REGEX);

  assert(regex_match !== null);

  log("parsed [oct] btn", { btn_str });

  return (val: number) => Number.parseInt(val.toString(8), 10);
};

// [bksp]
const BKSP_BTN_REGEX = /\[bksp\]/;

const make_bksp_btn_fn = (btn_str: string) => {
  const regex_match = btn_str.match(BKSP_BTN_REGEX);

  assert(regex_match !== null);

  log("parsed [bksp] btn", { btn_str });

  return (val: number) => Math.floor(val / 10);
};

// Parse Buttons
const parse_btn_fns = (btn_strs: string[]) => {
  const btn_fns = [];

  for (const btn_str of btn_strs) {
    if (btn_str.match(DIGIT_BTN_REGEX)) {
      btn_fns.push(make_digit_btn_fn(btn_str));
    } else if (btn_str.match(MULT_BTN_REGEX)) {
      btn_fns.push(make_mult_btn_fn(btn_str));
    } else if (btn_str.match(DIV_BTN_REGEX)) {
      btn_fns.push(make_div_btn_fn(btn_str));
    } else if (btn_str.match(REPLACE_BTN_REGEX)) {
      btn_fns.push(make_replace_btn_fn(btn_str));
    } else if (btn_str.match(OCT_BTN_REGEX)) {
      btn_fns.push(make_oct_btn_fn(btn_str));
    } else if (btn_str.match(BKSP_BTN_REGEX)) {
      btn_fns.push(make_bksp_btn_fn(btn_str));
    } else {
      throw new Error(`Unknown button "${btn_str}"`);
    }
  }

  return btn_fns;
};

// Problem 1
export const problem_1 = (input: string): number => {
  const btn_strs = parse_input(input);

  log("input", { input, btn_strs });

  const btn_fns = parse_btn_fns(btn_strs);

  log();

  const possible_nums = new Set<number>();
  let sum = 0;

  for (const first_fn of btn_fns) {
    for (const second_fn of btn_fns) {
      for (const third_fn of btn_fns) {
        const num = first_fn(second_fn(third_fn(0)));

        if (!possible_nums.has(num)) {
          possible_nums.add(num);
          sum += num;

          log("found new num", { num, sum });
        }
      }
    }
  }

  return sum;
};

// Problem 2
export const problem_2 = (input: string): number => {
  const btn_strs = parse_input(input);

  log("input", { input, btn_strs });

  const btn_fns = parse_btn_fns(btn_strs);

  log();

  const seen_nums = new Set<number>([0]);
  const stack: number[] = [0];
  let sum = 0;

  log_indent();

  while (stack.length > 0) {
    const num = stack.pop()!;

    for (const btn_fn of btn_fns) {
      const new_num = btn_fn(num);

      if (new_num === num) continue;
      if (seen_nums.has(new_num)) continue;
      if (new_num > 9999) continue;

      seen_nums.add(new_num);
      stack.push(new_num);
      sum += new_num;

      log("found new num", { new_num, from: num, sum });
    }
  }

  log_dedent();

  return sum;
};
