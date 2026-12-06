export const formatDuration = (ns: number): string => {
  if (ns < 1_000) return `${ns.toFixed(0)} ns`;
  if (ns < 1_000_000) return `${(ns / 1_000).toFixed(0)} µs`;
  if (ns < 1_000_000_000) return `${(ns / 1_000_000).toFixed(2)} ms`;
  return `${(ns / 1_000_000_000).toFixed(2)} s`;
};

export const timeIt = <T>(fn: () => T): { result: T; elapsedNs: number } => {
  const start = Bun.nanoseconds();
  const result = fn();
  return { result, elapsedNs: Bun.nanoseconds() - start };
};
