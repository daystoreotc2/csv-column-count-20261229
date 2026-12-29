# Build log

1. Read requirements: stdin CSV lines, field count per line, quoted sections with doubled-quote escapes, `main.ts` (Node 22).
2. Wrote v1 (UTF-8 decode, split, explicit doubled-quote state machine); 267 fuzz/edge cases vs reference: 0 bad.
3. Benchmarked v2 byte scan vs v1 on 14.8 MB / 200k-row CSV: 311ms -> 259ms best of 5.
4. Revised `main.ts` to v2 single byte pass with in-quotes toggle.
5. Final-file check: 267 cases, 0 bad, exit 0. README badges verified slug+repo.
