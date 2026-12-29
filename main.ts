// CSV column count (Node 22, standard library only).
// Reads CSV lines from stdin and writes one integer per line: the
// number of fields on that line. A comma separates fields only when
// it is outside a double-quoted section; a double quote opens a
// quoted section that runs to the next double quote, and a doubled
// double quote inside a quoted section is one literal quote. An
// empty line has one field. Lines are counted independently, so a
// quote left open at end of line does not carry to the next line.
//
// v2: one pass over the raw bytes. Comma, quote and newline are
// ASCII and no byte of a multi-byte UTF-8 sequence equals an ASCII
// byte, so byte scanning is exact without decoding. Toggling the
// in-quotes flag on every quote byte gives the same field count as
// explicitly consuming doubled quotes: the two quotes of a doubled
// pair are adjacent, so no comma can fall between them and the flag
// ends the pair in the same state either way.
import { readFileSync, writeSync } from 'fs';

const buf = readFileSync(0);
const counts: number[] = [];
let fields = 1;
let inQuotes = false;
let dirty = false; // current line has at least one byte

for (let i = 0; i < buf.length; i++) {
  const c = buf[i];
  if (c === 10) { // '\n'
    counts.push(fields);
    fields = 1;
    inQuotes = false;
    dirty = false;
  } else {
    dirty = true;
    if (c === 34) inQuotes = !inQuotes; // '"'
    else if (c === 44 && !inQuotes) fields++; // ','
  }
}
if (dirty) counts.push(fields);

if (counts.length > 0) writeSync(1, counts.join('\n') + '\n');
