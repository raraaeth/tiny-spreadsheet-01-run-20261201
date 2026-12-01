# tiny-spreadsheet-01-run-20261201

A tiny spreadsheet formula evaluator in TypeScript (Node 22, no dependencies).

Reads `/input/<id>/workbook.txt` (i001..i010) and writes `/output/<id>/values.txt`
with one `ref\tvalue` line per formula cell, in file order.

Run: `node main.ts`

Implements the SPEC exactly: precedence, coercions, 17 functions, Excel
serial dates, and circular-reference detection (#CIRC!).

Practice score: 1,000,000 / 1,000,000 (baseline 300,000).
