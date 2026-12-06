# [Advent of Code 2026](https://adventofcode.com/2026/)

My solutions for Advent of Code 2026 in TypeScript + [Bun](https://bun.sh)!

## Running

Install Bun (via [mise](https://mise.jdx.dev/)) and the dev dependencies:

```sh
mise install
bun install
```

Solutions are run through their tests, which check each part against the example and the puzzle input:

```sh
bun test                                   # every day
bun test src/day-01                        # one day
bun test src/day-01 -t "problem 1 sample"  # one part
```

Set `DEBUG` to print the intermediate values a solution logs:

```sh
DEBUG=1 bun test src/day-01 -t "problem 1 sample"
```
