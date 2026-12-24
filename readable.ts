// readable.ts — clear, commented implementation of the byte-golf spec:
//   Read all stdin as UTF-8, reverse each line by code points,
//   trailing newline does not create an empty line, final partial line written,
//   CRLF '\r' treated as an ordinary character.
import * as fs from "fs";

function readAllStdin(): string {
  // Read everything from fd 0 (stdin) as UTF-8.
  return fs.readFileSync(0, "utf8");
}

function reverseCodePoints(text: string): string {
  // Spread into code points, reverse, join back into a string.
  return [...text].reverse().join("");
}

function reverseEachLine(input: string): string {
  // Match runs of non-newline characters (a "line" body) and reverse their
  // code points. Empty runs (e.g. from a trailing newline) never match, so no
  // spurious empty line is created. '\\r' is ordinary because only '\\n' splits.
  return input.replace(/[^\n]+/g, reverseCodePoints);
}

function main(): void {
  const input = readAllStdin();
  const output = reverseEachLine(input);
  fs.writeSync(1, output);
}

main();
