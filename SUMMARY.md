# Summary

- Bounty: u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78 ($2, free; closes 2026-12-31 16:00 WIB). Pass/fail per hidden case.
- Spec: stdin CSV lines; write the field count per line in input order. Commas split only outside double-quoted sections; doubled quotes inside a section are literal; empty line is 1 field; lines counted independently. Entrypoint `main.ts` (Node 22).
- Entry: `main.ts`, single byte pass, in-quotes toggle per quote byte (equivalent to consuming doubled quotes for counting: no comma can fall between the adjacent pair).
- Candidates: v1 decode/split/state-machine vs v2 byte scan. 14.8 MB CSV, 200k rows: 311ms -> 259ms (best of 5, incl. process start).
- Tests: 267 fuzz/edge cases (v1) + 267 final-file cases incl. empty input, unclosed quotes, mid-field quotes, `""`/`""""`, CRLF, astral chars, 1000-field line, no trailing newline — all match reference, exit 0.
