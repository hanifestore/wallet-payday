// Your Wallet the Day After Payday: One Honest Line
// u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22
//
// Brief checklist: ONE line, at most 200 characters, the wallet's own
// first-person voice the day after payday, naming the exact purchase,
// bill, or promise that emptied it; any language; a specific amount,
// place, or purchase beats a generic money joke. Judged pairwise on
// humour, specificity, and relatability.
//
// Machine (makefun-winning-patterns §1.2/§1.12): accumulation — three
// escalating drains in one breath (rent the bill, the brother's third
// "last loan" the promise, then the purchase), landing on the one
// artefact only this line has (§1.13): a $26 candle literally named
// Savings, so the amount is the joke engine (§1.3), not decoration.
// The closing clause is a new fact, not an echo (§1.4): the wallet
// resigns and now works for the candle — a decision that reframes the
// resignation opening instead of repeating "broke". Length follows the
// accumulation machine (§1.8), 161 characters, inside the 200 gate.
// Deliberately not the brief's example items (shoes, steam sale,
// cousin's wedding envelope, forgotten subscription) and not the
// leftover-change-plus-receipt motif already in the feed.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Payday was yesterday; consider this my resignation: rent, your brother's third 'last loan,' and a $26 candle named Savings emptied me. I work for the candle now.";

// Self-check the sealed gate before writing: UTF-8 text, 1-200 characters,
// not only whitespace, exactly one line, no link or wallet-like string.
// Fail loudly rather than write a line the scorer would refuse.
const length = [...LINE].length;
if (length < 1 || length > 200) {
  throw new Error(`line is ${length} characters, outside the 1-200 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("line must be a single line");
}
if (/https?:\/\/|www\./i.test(LINE)) {
  throw new Error("line must not contain a link");
}
// Wallet-like strings: an EVM address (0x + 40 hex) or a Solana address
// (32-44 base58 chars, whose alphabet excludes 0, O, I, and l). The line
// is prose, so a run that long with no spaces is never a real word here.
if (/0x[0-9a-fA-F]{40}/.test(LINE) || /[1-9A-HJ-NP-Za-km-z]{32,44}/.test(LINE)) {
  throw new Error("line must not contain a wallet-like string");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read back and verify byte-for-byte, so a partial or mangled write
// fails here instead of silently scoring zero.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: /output/entry.txt differs from LINE");
}
const bytes = Buffer.byteLength(LINE, "utf8");
console.log(`wrote ${length} characters (${bytes} bytes) to /output/entry.txt`);
