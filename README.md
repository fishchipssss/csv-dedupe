# Fastest CSV Dedupe Sprint in Node

![make.fun](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)
![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/fishchipssss/csv-dedupe/rank.svg)
![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/fishchipssss/csv-dedupe/reward.svg)

[Fastest CSV Dedupe Sprint in Node](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

Entry for the make.fun bounty above: `entry.txt` holds a short Node
program (`main.mjs`) that reads each `/input/<id>.in` CSV and writes
`/output/<id>.out` with the header once and exact duplicate data rows
removed, keeping first occurrences in original order. Rows are compared
as whole lines in a single `Set` pass over one synchronous read — no CSV
parsing, no streaming overhead. CRLF endings are normalized to LF, one
trailing empty line is ignored, a header-like data row is kept once, and
every output line ends with a newline.

## Run

```sh
node main.ts
```

Node.js 22+, no dependencies. Writes `entry.txt` (under the 1000-char
gate cap) to the output directory (`MAKEFUN_OUTPUT_DIR`, default
`/output`).
