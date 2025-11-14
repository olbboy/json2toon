var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
const P = "null", V = "true", H = "false";
const x = { comma: ",", tab: "	", pipe: "|" }, O = x.comma;
function W(e) {
  return e.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/\t/g, "\\t");
}
function q(e) {
  let t = "", n = 0;
  for (; n < e.length; ) {
    if (e[n] === "\\") {
      if (n + 1 >= e.length) throw new SyntaxError("Invalid escape sequence: backslash at end of string");
      const i = e[n + 1];
      if (i === "n") {
        t += `
`, n += 2;
        continue;
      }
      if (i === "t") {
        t += "	", n += 2;
        continue;
      }
      if (i === "r") {
        t += "\r", n += 2;
        continue;
      }
      if (i === "\\") {
        t += "\\", n += 2;
        continue;
      }
      if (i === '"') {
        t += '"', n += 2;
        continue;
      }
      throw new SyntaxError(`Invalid escape sequence: \\${i}`);
    }
    t += e[n], n++;
  }
  return t;
}
function N(e, t) {
  let n = t + 1;
  for (; n < e.length; ) {
    if (e[n] === "\\" && n + 1 < e.length) {
      n += 2;
      continue;
    }
    if (e[n] === '"') return n;
    n++;
  }
  return -1;
}
function X(e, t, n = 0) {
  let i = false, r = n;
  for (; r < e.length; ) {
    if (e[r] === "\\" && r + 1 < e.length && i) {
      r += 2;
      continue;
    }
    if (e[r] === '"') {
      i = !i, r++;
      continue;
    }
    if (e[r] === t && !i) return r;
    r++;
  }
  return -1;
}
function b(e) {
  if (e === null) return null;
  if (typeof e == "string" || typeof e == "boolean") return e;
  if (typeof e == "number") return Object.is(e, -0) ? 0 : Number.isFinite(e) ? e : null;
  if (typeof e == "bigint") return e >= Number.MIN_SAFE_INTEGER && e <= Number.MAX_SAFE_INTEGER ? Number(e) : e.toString();
  if (e instanceof Date) return e.toISOString();
  if (Array.isArray(e)) return e.map(b);
  if (e instanceof Set) return Array.from(e).map(b);
  if (e instanceof Map) return Object.fromEntries(Array.from(e, ([t, n]) => [String(t), b(n)]));
  if (le(e)) {
    const t = {};
    for (const n in e) Object.prototype.hasOwnProperty.call(e, n) && (t[n] = b(e[n]));
    return t;
  }
  return null;
}
function y(e) {
  return e === null || typeof e == "string" || typeof e == "number" || typeof e == "boolean";
}
function g(e) {
  return Array.isArray(e);
}
function m(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e);
}
function S(e) {
  return Object.keys(e).length === 0;
}
function le(e) {
  if (e === null || typeof e != "object") return false;
  const t = Object.getPrototypeOf(e);
  return t === null || t === Object.prototype;
}
function _(e) {
  return e.length === 0 || e.every((t) => y(t));
}
function ue(e) {
  return e.length === 0 || e.every((t) => g(t));
}
function G(e) {
  return e.length === 0 || e.every((t) => m(t));
}
function J(e) {
  return e === V || e === H || e === P;
}
function de(e) {
  if (!e || e.length > 1 && e[0] === "0" && e[1] !== ".") return false;
  const t = Number(e);
  return !Number.isNaN(t) && Number.isFinite(t);
}
function ae(e) {
  return /^[A-Z_][\w.]*$/i.test(e);
}
function he(e) {
  return /^[A-Z_]\w*$/i.test(e);
}
function me(e, t = O) {
  return !(!e || e !== e.trim() || J(e) || Ee(e) || e.includes(":") || e.includes('"') || e.includes("\\") || /[[\]{}]/.test(e) || /[\n\r\t]/.test(e) || e.includes(t) || e.startsWith("-"));
}
function Ee(e) {
  return /^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i.test(e) || /^0\d+$/.test(e);
}
const Y = Symbol("quotedKey");
function D(e, t) {
  const n = e.trimStart();
  let i = -1;
  if (n.startsWith('"')) {
    const a = N(n, 0);
    if (a === -1 || !n.slice(a + 1).startsWith("[")) return;
    const T = e.length - n.length + a + 1;
    i = e.indexOf("[", T);
  } else i = e.indexOf("[");
  if (i === -1) return;
  const r = e.indexOf("]", i);
  if (r === -1) return;
  let s = r + 1, f = s;
  const o = e.indexOf("{", r);
  if (o !== -1 && o < e.indexOf(":", r)) {
    const a = e.indexOf("}", o);
    a !== -1 && (f = a + 1);
  }
  if (s = e.indexOf(":", Math.max(r, f)), s === -1) return;
  let c;
  if (i > 0) {
    const a = e.slice(0, i).trim();
    c = a.startsWith('"') ? w(a) : a;
  }
  const l = e.slice(s + 1).trim(), u = e.slice(i + 1, r);
  let h;
  try {
    h = Oe(u, t);
  } catch {
    return;
  }
  const { length: d, delimiter: E } = h;
  let L;
  if (o !== -1 && o < s) {
    const a = e.indexOf("}", o);
    a !== -1 && a < s && (L = j(e.slice(o + 1, a), E).map((T) => w(T.trim())));
  }
  return { header: { key: c, length: d, delimiter: E, fields: L }, inlineValues: l || void 0 };
}
function Oe(e, t) {
  let n = e, i = t;
  n.endsWith("	") ? (i = x.tab, n = n.slice(0, -1)) : n.endsWith("|") && (i = x.pipe, n = n.slice(0, -1));
  const r = Number.parseInt(n, 10);
  if (Number.isNaN(r)) throw new TypeError(`Invalid array length: ${e}`);
  return { length: r, delimiter: i };
}
function j(e, t) {
  const n = [];
  let i = "", r = false, s = 0;
  for (; s < e.length; ) {
    const f = e[s];
    if (f === "\\" && s + 1 < e.length && r) {
      i += f + e[s + 1], s += 2;
      continue;
    }
    if (f === '"') {
      r = !r, i += f, s++;
      continue;
    }
    if (f === t && !r) {
      n.push(i.trim()), i = "", s++;
      continue;
    }
    i += f, s++;
  }
  return (i || n.length > 0) && n.push(i.trim()), n;
}
function Z(e) {
  return e.map((t) => B(t));
}
function B(e) {
  const t = e.trim();
  if (!t) return "";
  if (t.startsWith('"')) return w(t);
  if (J(t)) {
    if (t === V) return true;
    if (t === H) return false;
    if (t === P) return null;
  }
  if (de(t)) {
    const n = Number.parseFloat(t);
    return Object.is(n, -0) ? 0 : n;
  }
  return t;
}
function w(e) {
  const t = e.trim();
  if (t.startsWith('"')) {
    const n = N(t, 0);
    if (n === -1) throw new SyntaxError("Unterminated string: missing closing quote");
    if (n !== t.length - 1) throw new SyntaxError("Unexpected characters after closing quote");
    return q(t.slice(1, n));
  }
  return t;
}
function ye(e, t) {
  let n = t;
  for (; n < e.length && e[n] !== ":"; ) n++;
  if (n >= e.length || e[n] !== ":") throw new SyntaxError("Missing colon after key");
  const i = e.slice(t, n).trim();
  return n++, { key: i, end: n };
}
function Le(e, t) {
  const n = N(e, t);
  if (n === -1) throw new SyntaxError("Unterminated quoted key");
  const i = q(e.slice(t + 1, n));
  let r = n + 1;
  if (r >= e.length || e[r] !== ":") throw new SyntaxError("Missing colon after key");
  return r++, { key: i, end: r };
}
function ge(e, t) {
  const n = e[t] === '"';
  return { ...n ? Le(e, t) : ye(e, t), isQuoted: n };
}
function z(e) {
  return e.trim().startsWith("[") && X(e, ":") !== -1;
}
function Ae(e) {
  return X(e, ":") !== -1;
}
function p(e, t, n, i) {
  if (i.strict && e !== t) throw new RangeError(`Expected ${t} ${n}, but got ${e}`);
}
function Ie(e, t, n) {
  const i = e.peek();
  if ((i == null ? void 0 : i.depth) === t && i.content.startsWith("- ")) throw new RangeError(`Expected ${n} list array items, but found more`);
}
function Te(e, t, n) {
  const i = e.peek();
  if ((i == null ? void 0 : i.depth) === t && !i.content.startsWith("- ") && be(i.content, n.delimiter)) throw new RangeError(`Expected ${n.length} tabular rows, but found more`);
}
function v(e, t, n, i, r) {
  if (!i) return;
  const s = n.find((f) => f.lineNumber > e && f.lineNumber < t);
  if (s) throw new SyntaxError(`Line ${s.lineNumber}: Blank lines inside ${r} are not allowed in strict mode`);
}
function be(e, t) {
  const n = e.indexOf(":"), i = e.indexOf(t);
  return n === -1 || i !== -1 && i < n;
}
function Se(e, t) {
  const n = e.peek();
  if (!n) throw new ReferenceError("No content to decode");
  if (z(n.content)) {
    const i = D(n.content, O);
    if (i) return e.advance(), F(i.header, i.inlineValues, e, 0, t);
  }
  return e.length === 1 && !_e(n) ? B(n.content.trim()) : ee(e, 0, t);
}
function _e(e) {
  const t = e.content;
  if (t.startsWith('"')) {
    const n = N(t, 0);
    return n === -1 ? false : t.slice(n + 1).includes(":");
  } else return t.includes(":");
}
function ee(e, t, n) {
  const i = {}, r = /* @__PURE__ */ new Set();
  let s;
  for (; !e.atEnd(); ) {
    const f = e.peek();
    if (!f || f.depth < t) break;
    if (s === void 0 && f.depth >= t && (s = f.depth), f.depth === s) {
      e.advance();
      const { key: o, value: c, isQuoted: l } = U(f.content, e, s, n);
      i[o] = c, l && o.includes(".") && r.add(o);
    } else break;
  }
  return r.size > 0 && (i[Y] = r), i;
}
function U(e, t, n, i) {
  const r = D(e, O);
  if (r && r.header.key) {
    const l = F(r.header, r.inlineValues, t, n, i);
    return { key: r.header.key, value: l, followDepth: n + 1, isQuoted: false };
  }
  const { key: s, end: f, isQuoted: o } = ge(e, 0), c = e.slice(f).trim();
  if (!c) {
    const l = t.peek();
    return l && l.depth > n ? { key: s, value: ee(t, n + 1, i), followDepth: n + 1, isQuoted: o } : { key: s, value: {}, followDepth: n + 1, isQuoted: o };
  }
  return { key: s, value: B(c), followDepth: n + 1, isQuoted: o };
}
function F(e, t, n, i, r) {
  return t ? pe(e, t, r) : e.fields && e.fields.length > 0 ? $e(e, n, i, r) : ke(e, n, i, r);
}
function pe(e, t, n) {
  if (!t.trim()) return p(0, e.length, "inline array items", n), [];
  const i = Z(j(t, e.delimiter));
  return p(i.length, e.length, "inline array items", n), i;
}
function ke(e, t, n, i) {
  const r = [], s = n + 1;
  let f, o;
  for (; !t.atEnd() && r.length < e.length; ) {
    const c = t.peek();
    if (!c || c.depth < s) break;
    const l = c.content.startsWith("- ") || c.content === "-";
    if (c.depth === s && l) {
      f === void 0 && (f = c.lineNumber), o = c.lineNumber;
      const u = Ne(t, s, i);
      r.push(u);
      const h = t.current();
      h && (o = h.lineNumber);
    } else break;
  }
  return p(r.length, e.length, "list array items", i), i.strict && f !== void 0 && o !== void 0 && v(f, o, t.getBlankLines(), i.strict, "list array"), i.strict && Ie(t, s, e.length), r;
}
function $e(e, t, n, i) {
  const r = [], s = n + 1;
  let f, o;
  for (; !t.atEnd() && r.length < e.length; ) {
    const c = t.peek();
    if (!c || c.depth < s) break;
    if (c.depth === s) {
      f === void 0 && (f = c.lineNumber), o = c.lineNumber, t.advance();
      const l = j(c.content, e.delimiter);
      p(l.length, e.fields.length, "tabular row values", i);
      const u = Z(l), h = {};
      for (let d = 0; d < e.fields.length; d++) h[e.fields[d]] = u[d];
      r.push(h);
    } else break;
  }
  return p(r.length, e.length, "tabular rows", i), i.strict && f !== void 0 && o !== void 0 && v(f, o, t.getBlankLines(), i.strict, "tabular array"), i.strict && Te(t, s, e), r;
}
function Ne(e, t, n) {
  const i = e.next();
  if (!i) throw new ReferenceError("Expected list item");
  let r;
  if (i.content === "-") return {};
  if (i.content.startsWith("- ")) r = i.content.slice(2);
  else throw new SyntaxError('Expected list item to start with "- "');
  if (!r.trim()) return {};
  if (z(r)) {
    const s = D(r, O);
    if (s) return F(s.header, s.inlineValues, e, t, n);
  }
  return Ae(r) ? Be(i, e, t, n) : B(r);
}
function Be(e, t, n, i) {
  const { key: r, value: s, followDepth: f, isQuoted: o } = U(e.content.slice(2), t, n, i), c = { [r]: s }, l = /* @__PURE__ */ new Set();
  for (o && r.includes(".") && l.add(r); !t.atEnd(); ) {
    const u = t.peek();
    if (!u || u.depth < f) break;
    if (u.depth === f && !u.content.startsWith("- ")) {
      t.advance();
      const { key: h, value: d, isQuoted: E } = U(u.content, t, f, i);
      c[h] = d, E && h.includes(".") && l.add(h);
    } else break;
  }
  return l.size > 0 && (c[Y] = l), c;
}
var Ce = class {
  constructor(e, t = []) {
    __publicField(this, "lines");
    __publicField(this, "index");
    __publicField(this, "blankLines");
    this.lines = e, this.index = 0, this.blankLines = t;
  }
  getBlankLines() {
    return this.blankLines;
  }
  peek() {
    return this.lines[this.index];
  }
  next() {
    return this.lines[this.index++];
  }
  current() {
    return this.index > 0 ? this.lines[this.index - 1] : void 0;
  }
  advance() {
    this.index++;
  }
  atEnd() {
    return this.index >= this.lines.length;
  }
  get length() {
    return this.lines.length;
  }
  peekAtDepth(e) {
    const t = this.peek();
    return (t == null ? void 0 : t.depth) === e ? t : void 0;
  }
};
function Re(e, t, n) {
  if (!e.trim()) return { lines: [], blankLines: [] };
  const i = e.split(`
`), r = [], s = [];
  for (let f = 0; f < i.length; f++) {
    const o = i[f], c = f + 1;
    let l = 0;
    for (; l < o.length && o[l] === " "; ) l++;
    const u = o.slice(l);
    if (!u.trim()) {
      const d = M(l, t);
      s.push({ lineNumber: c, indent: l, depth: d });
      continue;
    }
    const h = M(l, t);
    if (n) {
      let d = 0;
      for (; d < o.length && (o[d] === " " || o[d] === "	"); ) d++;
      if (o.slice(0, d).includes("	")) throw new SyntaxError(`Line ${c}: Tabs are not allowed in indentation in strict mode`);
      if (l > 0 && l % t !== 0) throw new SyntaxError(`Line ${c}: Indentation must be exact multiple of ${t}, but found ${l} spaces`);
    }
    r.push({ raw: o, indent: l, content: u, depth: h, lineNumber: c });
  }
  return { lines: r, blankLines: s };
}
function M(e, t) {
  return Math.floor(e / t);
}
function xe(e, t, n, i, r, s, f) {
  if (i.keyFolding !== "safe" || !m(t)) return;
  const { segments: o, tail: c, leafValue: l } = we(e, t, f ?? i.flattenDepth);
  if (o.length < 2 || !o.every((d) => he(d))) return;
  const u = Ue(o), h = s ? `${s}.${u}` : u;
  if (!n.includes(u) && !(r && r.has(h))) return { foldedKey: u, remainder: c, leafValue: l, segmentCount: o.length };
}
function we(e, t, n) {
  const i = [e];
  let r = t;
  for (; i.length < n && m(r); ) {
    const s = Object.keys(r);
    if (s.length !== 1) break;
    const f = s[0], o = r[f];
    i.push(f), r = o;
  }
  return !m(r) || S(r) ? { segments: i, tail: void 0, leafValue: r } : { segments: i, tail: r, leafValue: r };
}
function Ue(e) {
  return e.join(".");
}
function A(e, t) {
  return e === null ? P : typeof e == "boolean" || typeof e == "number" ? String(e) : Ke(e, t);
}
function Ke(e, t = O) {
  return me(e, t) ? e : `"${W(e)}"`;
}
function k(e) {
  return ae(e) ? e : `"${W(e)}"`;
}
function te(e, t = O) {
  return e.map((n) => A(n, t)).join(t);
}
function I(e, t) {
  const n = t == null ? void 0 : t.key, i = t == null ? void 0 : t.fields, r = (t == null ? void 0 : t.delimiter) ?? ",";
  let s = "";
  if (n && (s += k(n)), s += `[${e}${r !== O ? r : ""}]`, i) {
    const f = i.map((o) => k(o));
    s += `{${f.join(r)}}`;
  }
  return s += ":", s;
}
var Pe = class {
  constructor(e) {
    __publicField(this, "lines", []);
    __publicField(this, "indentationString");
    this.indentationString = " ".repeat(e);
  }
  push(e, t) {
    const n = this.indentationString.repeat(e);
    this.lines.push(n + t);
  }
  pushListItem(e, t) {
    this.push(e, `- ${t}`);
  }
  toString() {
    return this.lines.join(`
`);
  }
};
function De(e, t) {
  if (y(e)) return A(e, t.delimiter);
  const n = new Pe(t.indent);
  return g(e) ? K(void 0, e, n, 0, t) : m(e) && $(e, n, 0, t), n.toString();
}
function $(e, t, n, i, r, s, f) {
  const o = Object.keys(e);
  n === 0 && !r && (r = new Set(o.filter((l) => l.includes("."))));
  const c = f ?? i.flattenDepth;
  for (const [l, u] of Object.entries(e)) ne(l, u, t, n, i, o, r, s, c);
}
function ne(e, t, n, i, r, s, f, o, c) {
  const l = o ? `${o}.${e}` : e, u = c ?? r.flattenDepth;
  if (r.keyFolding === "safe" && s) {
    const d = xe(e, t, s, r, f, o, u);
    if (d) {
      const { foldedKey: E, remainder: L, leafValue: a, segmentCount: T } = d, R = k(E);
      if (L === void 0) {
        if (y(a)) {
          n.push(i, `${R}: ${A(a, r.delimiter)}`);
          return;
        } else if (g(a)) {
          K(E, a, n, i, r);
          return;
        } else if (m(a) && S(a)) {
          n.push(i, `${R}:`);
          return;
        }
      }
      if (m(L)) {
        n.push(i, `${R}:`);
        const oe = u - T, ce = o ? `${o}.${E}` : E;
        $(L, n, i + 1, r, f, ce, oe);
        return;
      }
    }
  }
  const h = k(e);
  y(t) ? n.push(i, `${h}: ${A(t, r.delimiter)}`) : g(t) ? K(e, t, n, i, r) : m(t) && (n.push(i, `${h}:`), S(t) || $(t, n, i + 1, r, f, l, u));
}
function K(e, t, n, i, r) {
  if (t.length === 0) {
    const s = I(0, { key: e, delimiter: r.delimiter });
    n.push(i, s);
    return;
  }
  if (_(t)) {
    const s = C(t, r.delimiter, e);
    n.push(i, s);
    return;
  }
  if (ue(t) && t.every((s) => _(s))) {
    je(e, t, n, i, r);
    return;
  }
  if (G(t)) {
    const s = ie(t);
    s ? Fe(e, t, s, n, i, r) : Q(e, t, n, i, r);
    return;
  }
  Q(e, t, n, i, r);
}
function je(e, t, n, i, r) {
  const s = I(t.length, { key: e, delimiter: r.delimiter });
  n.push(i, s);
  for (const f of t) if (_(f)) {
    const o = C(f, r.delimiter);
    n.pushListItem(i + 1, o);
  }
}
function C(e, t, n) {
  const i = I(e.length, { key: n, delimiter: t }), r = te(e, t);
  return e.length === 0 ? i : `${i} ${r}`;
}
function Fe(e, t, n, i, r, s) {
  const f = I(t.length, { key: e, fields: n, delimiter: s.delimiter });
  i.push(r, `${f}`), re(t, n, i, r + 1, s);
}
function ie(e) {
  if (e.length === 0) return;
  const t = e[0], n = Object.keys(t);
  if (n.length !== 0 && Me(e, n)) return n;
}
function Me(e, t) {
  for (const n of e) {
    if (Object.keys(n).length !== t.length) return false;
    for (const i of t) if (!(i in n) || !y(n[i])) return false;
  }
  return true;
}
function re(e, t, n, i, r) {
  for (const s of e) {
    const f = te(t.map((o) => s[o]), r.delimiter);
    n.push(i, f);
  }
}
function Q(e, t, n, i, r) {
  const s = I(t.length, { key: e, delimiter: r.delimiter });
  n.push(i, s);
  for (const f of t) fe(f, n, i + 1, r);
}
function se(e, t, n, i) {
  if (S(e)) {
    t.push(n, "-");
    return;
  }
  const r = Object.entries(e), [s, f] = r[0], o = k(s);
  if (y(f)) t.pushListItem(n, `${o}: ${A(f, i.delimiter)}`);
  else if (g(f)) if (_(f)) {
    const c = C(f, i.delimiter, s);
    t.pushListItem(n, c);
  } else if (G(f)) {
    const c = ie(f);
    if (c) {
      const l = I(f.length, { key: s, fields: c, delimiter: i.delimiter });
      t.pushListItem(n, l), re(f, c, t, n + 1, i);
    } else {
      t.pushListItem(n, `${o}[${f.length}]:`);
      for (const l of f) se(l, t, n + 1, i);
    }
  } else {
    t.pushListItem(n, `${o}[${f.length}]:`);
    for (const c of f) fe(c, t, n + 1, i);
  }
  else m(f) && (t.pushListItem(n, `${o}:`), S(f) || $(f, t, n + 2, i));
  for (let c = 1; c < r.length; c++) {
    const [l, u] = r[c];
    ne(l, u, t, n + 1, i);
  }
}
function fe(e, t, n, i) {
  if (y(e)) t.pushListItem(n, A(e, i.delimiter));
  else if (g(e) && _(e)) {
    const r = C(e, i.delimiter);
    t.pushListItem(n, r);
  } else m(e) && se(e, t, n, i);
}
function He(e, t) {
  return De(b(e), Qe(t));
}
function We(e, t) {
  const n = Ve(), i = Re(e, n.indent, n.strict);
  return i.lines.length === 0 ? {} : Se(new Ce(i.lines, i.blankLines), n);
}
function Qe(e) {
  return { indent: (e == null ? void 0 : e.indent) ?? 2, delimiter: (e == null ? void 0 : e.delimiter) ?? O, keyFolding: (e == null ? void 0 : e.keyFolding) ?? "off", flattenDepth: (e == null ? void 0 : e.flattenDepth) ?? Number.POSITIVE_INFINITY };
}
function Ve(e) {
  return { indent: 2, strict: true, expandPaths: "off" };
}
export {
  We as d,
  He as e
};
