import {
  rixString,
  exact2,
  toRix,
  fromRix
} from "./chunk-sr5vzhwk.js";
import"./chunk-m4dbpwgt.js";
import {
  algebraicToRix2,
  algebraicFromRix2,
  coefficientsFromRix2
} from "./chunk-2m68fwst.js";
import {
  continuedFraction2,
  convergents2,
  fromContinuedFraction2
} from "./chunk-gccgrcf4.js";
import {
  options
} from "./chunk-0d8qnnj5.js";
import {
  cosPi2,
  sinPi2,
  tanPi2
} from "./chunk-khz4er8b.js";
import {
  factorInteger2,
  totient2
} from "./chunk-zymm6edv.js";
import"./chunk-2c3gy847.js";
import {
  factor3,
  isReal2,
  roots3,
  minimalPolynomial2,
  add3,
  sub3,
  mul3,
  div3,
  pow3,
  compare3,
  nthRoot2,
  sqrt5,
  format2
} from "./chunk-m7bhp41a.js";

// ../../rix-bridge/src/curated/algebraic.js
var num = (value, who) => algebraicFromRix2(value, who);
var whole = (value, who) => {
  const q = fromRix(value);
  if (!q || q.denominator !== 1n)
    throw new Error(`${who} expects a whole number`);
  return q.numerator;
};
var ratioPair = (value, who) => {
  const q = fromRix(value);
  if (!q || typeof q.numerator !== "bigint")
    throw new Error(`${who} expects an exact rational`);
  return [q.numerator, q.denominator];
};
var binary = (op, who) => ([a, b]) => algebraicToRix2(op(num(a, who), num(b, who)));
var rootRecords = (found) => ({
  type: "sequence",
  values: found.map((r) => toRixRecord({ value: algebraicToRix2(r.value), multiplicity: r.multiplicity }))
});
var toRixRecord = (fields) => ({ type: "map", entries: new Map(Object.entries(fields).map(([k, v]) => [k, typeof v === "number" ? exact2(v) : v])) });
var HELPERS = new Map([
  ["Sqrt", ([x]) => algebraicToRix2(sqrt5(num(x, ".shelf.algebraic.Sqrt")))],
  ["Root", ([x, n]) => algebraicToRix2(nthRoot2(num(x, ".shelf.algebraic.Root"), Number(whole(n, ".shelf.algebraic.Root"))))],
  ["Add", binary(add3, ".shelf.algebraic.Add")],
  ["Sub", binary(sub3, ".shelf.algebraic.Sub")],
  ["Mul", binary(mul3, ".shelf.algebraic.Mul")],
  ["Div", binary(div3, ".shelf.algebraic.Div")],
  ["Pow", ([x, k]) => algebraicToRix2(pow3(num(x, ".shelf.algebraic.Pow"), Number(whole(k, ".shelf.algebraic.Pow"))))],
  ["Compare", ([a, b]) => exact2(compare3(num(a, ".shelf.algebraic.Compare"), num(b, ".shelf.algebraic.Compare")))],
  ["Format", ([x]) => rixString(format2(num(x, ".shelf.algebraic.Format")))],
  ["Roots", ([p, o]) => rootRecords(roots3(coefficientsFromRix2(p, ".shelf.algebraic.Roots"), { complex: Boolean(options(o).complex) }))],
  ["Factor", ([p]) => {
    const { content, factors } = factor3(coefficientsFromRix2(p, ".shelf.algebraic.Factor").map(([n, d]) => {
      if (d !== 1n)
        throw new Error(".shelf.algebraic.Factor expects integer coefficients");
      return n;
    }));
    return toRix({ content, factors: factors.map((f) => ({ factor: f.factor, multiplicity: f.multiplicity })) });
  }],
  ["MinimalPolynomial", ([x]) => toRix(minimalPolynomial2(num(x, ".shelf.algebraic.MinimalPolynomial")))],
  ["Enclose", ([x, o]) => {
    const a = num(x, ".shelf.algebraic.Enclose");
    const bits = Math.ceil((options(o).digits ?? 20) * Math.log2(10)) + 2;
    if (isReal2(a)) {
      const [low, high] = a.interval(bits);
      return toRix({ low, high });
    }
    const box = a.box(bits);
    return toRix({ re: { low: box.re[0], high: box.re[1] }, im: { low: box.im[0], high: box.im[1] } });
  }],
  ["CosPi", ([r]) => algebraicToRix2(cosPi2(ratioPair(r, ".shelf.algebraic.CosPi")))],
  ["SinPi", ([r]) => algebraicToRix2(sinPi2(ratioPair(r, ".shelf.algebraic.SinPi")))],
  ["TanPi", ([r]) => algebraicToRix2(tanPi2(ratioPair(r, ".shelf.algebraic.TanPi")))],
  ["ContinuedFraction", ([x, n]) => toRix(continuedFraction2(num(x, ".shelf.algebraic.ContinuedFraction"), n ? Number(whole(n, ".shelf.algebraic.ContinuedFraction")) : 20))],
  ["Convergents", ([terms]) => toRix(convergents2(fromRix(terms).map((t) => t.numerator)))],
  ["FromContinuedFraction", ([terms, period]) => algebraicToRix2(fromContinuedFraction2(fromRix(terms).map((t) => t.numerator), period ? fromRix(period).map((t) => t.numerator) : null))],
  ["FactorInteger", ([n]) => toRix(factorInteger2(whole(n, ".shelf.algebraic.FactorInteger")))],
  ["Totient", ([n]) => toRix(totient2(whole(n, ".shelf.algebraic.Totient")))]
]);
export {
  HELPERS
};

//# debugId=7E15AA0DAB61D09664756E2164756E21
//# sourceMappingURL=chunk-w8y0qwpq.js.map
