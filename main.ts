// SPDX-License-Identifier: MIT
// Cat Hotel Review: One Line, No Mercy — entry (Node 22, standard library only):
// writes one fixed one-line cat hotel review to /output/entry.txt. The judge
// reads exactly the bytes written, so the review carries no trailing line end.
// The string never changes, so both grader runs produce identical bytes.
//
// Locally, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// One fixed line (139 characters, one line, plain text): a cat rates its human
// as a hotel — four stars for the heated bed, the full minibar and birds on
// demand — then marks the stay down for the staff's turndown service, which
// folded the blanket with the guest still in it. Food, bed, staff and service
const REVIEW =
  'Four stars: heated bed, full minibar, birds on demand — but the staff folded my blanket with me still in it and called it turndown service.';

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), REVIEW);
