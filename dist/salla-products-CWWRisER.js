import { t as d, w as A, r as y, b as _ } from "./theme-vars-BYL3ouGi.js";
function m(t) {
  if (typeof t == "number")
    return Number.isFinite(t) && t >= 0 ? t : void 0;
  if (typeof t == "string") {
    const i = t.replace(/[^\d.,-]/g, "").replace(/,/g, "");
    if (!i) return;
    const e = Number(i);
    return Number.isFinite(e) && e >= 0 ? e : void 0;
  }
  const r = y(t);
  if (r.amount !== void 0) return m(r.amount);
}
function x(t, r) {
  if (t === void 0 || r === void 0 || t <= 0 || r <= t)
    return;
  const i = Math.round((r - t) / r * 100);
  return i < 1 ? 1 : i > 99 ? 99 : i;
}
function F(t) {
  return Number.isInteger(t) ? String(t) : t.toFixed(2).replace(/\.00$/, "");
}
function I(t) {
  return t.trim().toUpperCase() === "SAR" || t.includes("ر.س") || t.includes("ريال");
}
function b(t, r = "SAR") {
  if (typeof t == "string") {
    const n = t.trim();
    if (!n) return;
    const c = m(n), s = /[^\d.,\s-]/.test(n);
    if (c !== void 0) {
      if (I(s ? n : r))
        return { amount: F(c), currency: "SAR", isSar: !0 };
      const a = n.replace(/[\d.,\s-]+/g, "").trim() || r;
      return { amount: F(c), currency: a, isSar: !1 };
    }
    return { amount: n, currency: "", isSar: !1 };
  }
  const i = y(t), e = d(i.currency) || r || "SAR", o = m(t);
  if (o !== void 0)
    return {
      amount: F(o),
      currency: e,
      isSar: I(e)
    };
}
function P(t, r = "SAR") {
  const i = b(t, r);
  if (i)
    return i.isSar ? `${i.amount} ر.س` : i.currency ? `${i.amount} ${i.currency}` : i.amount;
}
function G(t, r, i) {
  const e = y(t), o = d(e.title).slice(0, 90), n = A(e.url);
  if (!o || !n) return;
  const c = m(e.price), s = m(e.regularPrice), v = b(e.price, "SAR"), a = s !== void 0 && (c === void 0 || s > c) ? b(s, "SAR") : void 0, p = P(e.price) ?? (d(e.price) || void 0), l = s !== void 0 && (c === void 0 || s > c) ? P(s) : void 0, f = Number(e.rating), u = Number.isFinite(f) && f > 0 && f <= 5 ? Math.round(f * 10) / 10 : void 0, g = d(e.badge).slice(0, 28), h = _(e.isDigital, !0), w = g || (h ? i : void 0);
  return {
    id: `manual-${r}-${o.slice(0, 16)}`,
    title: o,
    url: n,
    image: A(e.image),
    price: p,
    regularPrice: l,
    priceDisplay: v,
    regularPriceDisplay: a,
    discountPercent: x(c, s),
    rating: u,
    inStock: _(e.inStock, !0),
    badge: w,
    isDynamic: !1
  };
}
function O(t, r) {
  const i = y(t), e = i.id, o = typeof e == "number" || typeof e == "string" ? String(e).trim() : "", n = d(i.name ?? i.title).slice(0, 90), c = A(i.url);
  if (!n || !c) return;
  const s = y(i.image), v = A(s.url ?? i.thumbnail ?? i.image), a = d(i.currency) || "SAR", p = m(i.sale_price), l = m(i.price), f = m(i.regular_price), u = p !== void 0 && p > 0 && (l === void 0 || p < l) ? p : l, g = f !== void 0 && u !== void 0 && f > u ? f : l !== void 0 && u !== void 0 && l > u ? l : void 0, h = b(u ?? i.price, a), w = g !== void 0 ? b(g, a) : void 0, j = P(u ?? i.price, a), C = g !== void 0 ? P(g, a) : void 0, $ = y(i.rating), S = Number($.stars ?? i.rating), R = Number($.count), L = Number.isFinite(S) && S > 0 && S <= 5 ? Math.round(S * 10) / 10 : void 0, T = Number.isFinite(R) && R > 0 ? Math.round(R) : void 0, M = d(i.status).toLowerCase(), N = i.is_available, U = typeof N == "boolean" ? N : M !== "out" && M !== "out-of-stock", k = d(i.promotion_title).slice(0, 28), D = d(i.type).toLowerCase(), q = D === "digital" || D === "codes" || D === "donating", B = k || r;
  return {
    id: o ? `salla-${o}` : `salla-${n.slice(0, 16)}`,
    sallaProductId: o || void 0,
    title: n,
    url: c,
    image: v,
    price: j,
    regularPrice: C,
    priceDisplay: h,
    regularPriceDisplay: w,
    discountPercent: x(u, g),
    rating: L,
    ratingCount: T,
    inStock: U,
    badge: B,
    isDynamic: !0
  };
}
function z() {
  if (typeof window > "u") return;
  const t = window;
  return t.salla ?? t.Salla;
}
async function H(t) {
  var o;
  const r = z(), i = (o = r == null ? void 0 : r.product) == null ? void 0 : o.fetch;
  if (typeof i != "function")
    return { items: [], available: !1 };
  const e = {
    source: t.source,
    limit: t.limit,
    page: 1
  };
  if (t.source === "categories") {
    if (t.categoryIds.length === 0) return { items: [], available: !0 };
    e.source_value = t.categoryIds;
  } else if (t.source === "selected") {
    if (t.productIds.length === 0) return { items: [], available: !0 };
    e.source_value = t.productIds;
  }
  try {
    const n = await i(e);
    return { items: (Array.isArray(n == null ? void 0 : n.data) ? n.data : []).slice(0, t.limit).flatMap((v) => {
      const a = O(v, t.defaultBadge);
      return a ? [a] : [];
    }), available: !0 };
  } catch {
    return { items: [], available: !0 };
  }
}
async function J(t) {
  var e;
  const r = z(), i = (e = r == null ? void 0 : r.cart) == null ? void 0 : e.addItem;
  if (typeof i != "function" || !t) return !1;
  try {
    return await i({ id: t, quantity: 1 }), !0;
  } catch {
    return !1;
  }
}
export {
  J as a,
  H as f,
  G as n
};
