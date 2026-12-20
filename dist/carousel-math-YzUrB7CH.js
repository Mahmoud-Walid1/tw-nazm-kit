function o(n, i) {
  if (i <= 0) return 0;
  const r = n % i;
  return r < 0 ? r + i : r;
}
function a(n, i, r) {
  if (r <= 1) return 0;
  const e = o(i, r);
  let f = o(n, r) - e;
  return f < 0 && (f += r), f > r / 2 && (f -= r), f;
}
export {
  a as r,
  o as w
};
