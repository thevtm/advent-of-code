/** Logs only when the DEBUG env var is set, e.g. `DEBUG=1 bun test src/day-01`. */
export const log: (...args: unknown[]) => void = process.env.DEBUG ? console.log : () => {};
