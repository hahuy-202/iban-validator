import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const input = readFileSync("/input/" + name);
let lines = 0;
for (let p = input.indexOf(10); p !== -1; p = input.indexOf(10, p + 1)) lines++;
if (input.length && input[input.length - 1] !== 10) lines++;

const out = Buffer.allocUnsafe(lines * 11);
let o = 0;
const chars = new Uint8Array(64);

let start = 0;
for (let i = 0; i <= input.length; i++) {
  if (i < input.length && input[i] !== 10) continue;
  if (i === input.length && start === i) break;

  let n = 0;
  for (let j = start; j < i; j++) {
    let c = input[j];
    if (c === 32 || c === 13) continue;
    if (c >= 97 && c <= 122) c -= 32;
    if (n < 64) chars[n] = c;
    n++;
  }
  start = i + 1;

  const hasCc =
    n >= 2 && chars[0] >= 65 && chars[0] <= 90 && chars[1] >= 65 && chars[1] <= 90;
  out[o++] = hasCc ? chars[0] : 88;
  out[o++] = hasCc ? chars[1] : 88;
  out[o++] = 32;

  let valid =
    hasCc &&
    n >= 15 &&
    n <= 34 &&
    chars[2] >= 48 &&
    chars[2] <= 57 &&
    chars[3] >= 48 &&
    chars[3] <= 57;
  if (valid) {
    let rem = 0;
    for (let k = 0; k < n; k++) {
      const c = chars[k < n - 4 ? k + 4 : k - (n - 4)];
      if (c >= 48 && c <= 57) {
        rem = (rem * 10 + c - 48) % 97;
      } else if (c >= 65 && c <= 90) {
        rem = (rem * 100 + c - 55) % 97;
      } else {
        valid = false;
        break;
      }
    }
    valid = valid && rem === 1;
  }

  if (valid) {
    out[o++] = 86; out[o++] = 65; out[o++] = 76; out[o++] = 73; out[o++] = 68;
  } else {
    out[o++] = 73; out[o++] = 78; out[o++] = 86; out[o++] = 65;
    out[o++] = 76; out[o++] = 73; out[o++] = 68;
  }
  out[o++] = 10;
}

writeFileSync("/output/" + name.replace(/\.in$/, ".out"), out.subarray(0, o));
