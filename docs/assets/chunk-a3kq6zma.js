import {
  toRix,
  fromRix
} from "./chunk-sr5vzhwk.js";
import"./chunk-m4dbpwgt.js";
import {
  algebraicToRix2
} from "./chunk-2m68fwst.js";
import {
  det3,
  rank2,
  rref2,
  solve3,
  inverse2,
  nullspace2,
  multiply2,
  charpoly2,
  eigenvalues2,
  eigenvectors2,
  power2,
  trace2,
  pseudoinverse2,
  leastSquares3
} from "./chunk-fgx2yqkc.js";
import"./chunk-qc91myqt.js";
import"./chunk-0d8qnnj5.js";
import"./chunk-zymm6edv.js";
import"./chunk-2c3gy847.js";
import"./chunk-m7bhp41a.js";

// ../../rix-bridge/src/curated/linalg.js
function matrixArg(value, who) {
  const rows = fromRix(value);
  if (!Array.isArray(rows) || rows.length === 0)
    throw new Error(`${who} expects a matrix such as [[1, 2], [3, 4]]`);
  return rows;
}
var vectorArg = (value, who) => {
  const v = matrixArg(value, who);
  return Array.isArray(v[0]) ? v : v.map((x) => [x]);
};
function matrixToRix(m, { column = false } = {}) {
  if (m === null || m === undefined)
    return null;
  const rows = m.toArray();
  if (column && m.cols === 1)
    return toRix(rows.map((r) => r[0]));
  return toRix(rows);
}
var record = (fields) => ({ type: "map", entries: new Map(Object.entries(fields)) });
var exactOf = (job) => typeof job?.exact === "function" ? job.exact() : job;
var HELPERS = new Map([
  ["Det", ([a]) => toRix(exactOf(det3(matrixArg(a, ".shelf.linalg.Det"))))],
  ["Rank", ([a]) => toRix(exactOf(rank2(matrixArg(a, ".shelf.linalg.Rank"))))],
  ["Trace", ([a]) => toRix(exactOf(trace2(matrixArg(a, ".shelf.linalg.Trace"))))],
  ["Rref", ([a]) => {
    const { matrix, pivots } = exactOf(rref2(matrixArg(a, ".shelf.linalg.Rref")));
    return record({ matrix: matrixToRix(matrix), pivots: toRix(pivots.map((p) => p + 1)) });
  }],
  ["Solve", ([a, b]) => {
    const out = exactOf(solve3(matrixArg(a, ".shelf.linalg.Solve"), vectorArg(b, ".shelf.linalg.Solve")));
    if (out.status === "none")
      return null;
    const x = matrixToRix(out.x, { column: true });
    if (out.status === "unique")
      return x;
    return record({ particular: x, basis: { type: "sequence", values: out.basis.map((v) => matrixToRix(v, { column: true })) } });
  }],
  ["Inverse", ([a]) => matrixToRix(exactOf(inverse2(matrixArg(a, ".shelf.linalg.Inverse"))))],
  ["Nullspace", ([a]) => ({ type: "sequence", values: exactOf(nullspace2(matrixArg(a, ".shelf.linalg.Nullspace"))).map((v) => matrixToRix(v, { column: true })) })],
  ["Multiply", ([a, b]) => matrixToRix(exactOf(multiply2(matrixArg(a, ".shelf.linalg.Multiply"), matrixArg(b, ".shelf.linalg.Multiply"))))],
  ["Power", ([a, k]) => matrixToRix(exactOf(power2(matrixArg(a, ".shelf.linalg.Power"), Number(fromRix(k).numerator))))],
  ["Charpoly", ([a]) => toRix(exactOf(charpoly2(matrixArg(a, ".shelf.linalg.Charpoly"))))],
  ["Eigenvalues", ([a]) => {
    const { real = [], complex = [] } = exactOf(eigenvalues2(matrixArg(a, ".shelf.linalg.Eigenvalues")));
    return {
      type: "sequence",
      values: [...real, ...complex].map((e) => record({ value: algebraicToRix2(e.value), multiplicity: toRix(e.multiplicity) }))
    };
  }],
  ["Eigenvectors", ([a]) => {
    const found = exactOf(eigenvectors2(matrixArg(a, ".shelf.linalg.Eigenvectors")));
    return {
      type: "sequence",
      values: found.filter((e) => e.vectors?.length).map((e) => record({
        value: e.value?.poly ? algebraicToRix2(e.value) : toRix(e.value),
        multiplicity: toRix(e.multiplicity),
        vectors: { type: "sequence", values: e.vectors.map((v) => matrixToRix(v, { column: true })) }
      }))
    };
  }],
  ["LeastSquares", ([a, b]) => {
    const out = exactOf(leastSquares3(matrixArg(a, ".shelf.linalg.LeastSquares"), vectorArg(b, ".shelf.linalg.LeastSquares")));
    return matrixToRix(out?.x ?? out, { column: true });
  }],
  ["Pseudoinverse", ([a]) => matrixToRix(exactOf(pseudoinverse2(matrixArg(a, ".shelf.linalg.Pseudoinverse"))))]
]);
export {
  HELPERS
};

//# debugId=BC32F81087D4533064756E2164756E21
//# sourceMappingURL=chunk-a3kq6zma.js.map
