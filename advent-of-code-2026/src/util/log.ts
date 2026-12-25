import { inspect } from "node:util";

const enabled = Boolean(process.env.DEBUG);

let depth = 0;

/** Increases the indentation of following `log` calls by one tab. */
export const log_indent = (): void => {
  if (enabled) depth++;
};

/** Decreases the indentation of following `log` calls by one tab. */
export const log_dedent = (): void => {
  if (enabled) depth = Math.max(0, depth - 1);
};

/** Resets the indentation, e.g. between tests. */
export const log_reset = (): void => {
  depth = 0;
};

/**
 * Runs `fn` with `log` indented by one tab. The indentation is restored even when `fn` throws or returns early.
 * `fn` runs whether or not logging is enabled.
 */
export const log_scope = <T>(fn: () => T): T => {
  log_indent();

  try {
    return fn();
  } finally {
    log_dedent();
  }
};

const format = (arg: unknown): string =>
  typeof arg === "string" ? arg : inspect(arg, { breakLength: Number.POSITIVE_INFINITY, compact: true, depth: null });

/**
 * Logs only when the DEBUG env var is set, e.g. `DEBUG=1 bun test src/day-01`.
 * Prefer `log("message", { key: value })`. `log()` with no arguments prints an empty line, without indentation. Every call prints a single line, indented by the current depth
 * (see `log_indent`/`log_scope`).
 */
export const log: (...args: unknown[]) => void = enabled
  ? (...args) => {
      if (args.length === 0) {
        console.log();
        return;
      }

      console.log("\t".repeat(depth) + args.map(format).join(" "));
    }
  : () => {};
