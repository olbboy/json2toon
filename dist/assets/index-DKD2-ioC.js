var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { e as Df, d as Ff } from "./toon-DfE8ucDV.js";
import { e as If, G as Uf } from "./tokenizer-eR_WF0b2.js";
(function() {
  const v = document.createElement("link").relList;
  if (v && v.supports && v.supports("modulepreload")) return;
  for (const _ of document.querySelectorAll('link[rel="modulepreload"]')) N(_);
  new MutationObserver((_) => {
    for (const L of _) if (L.type === "childList") for (const I of L.addedNodes) I.tagName === "LINK" && I.rel === "modulepreload" && N(I);
  }).observe(document, { childList: true, subtree: true });
  function a(_) {
    const L = {};
    return _.integrity && (L.integrity = _.integrity), _.referrerPolicy && (L.referrerPolicy = _.referrerPolicy), _.crossOrigin === "use-credentials" ? L.credentials = "include" : _.crossOrigin === "anonymous" ? L.credentials = "omit" : L.credentials = "same-origin", L;
  }
  function N(_) {
    if (_.ep) return;
    _.ep = true;
    const L = a(_);
    fetch(_.href, L);
  }
})();
var Eu = { exports: {} }, gr = {}, Cu = { exports: {} }, B = {};
/**
* @license React
* react.production.min.js
*
* Copyright (c) Facebook, Inc. and its affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var Ca;
function Af() {
  if (Ca) return B;
  Ca = 1;
  var x = Symbol.for("react.element"), v = Symbol.for("react.portal"), a = Symbol.for("react.fragment"), N = Symbol.for("react.strict_mode"), _ = Symbol.for("react.profiler"), L = Symbol.for("react.provider"), I = Symbol.for("react.context"), $ = Symbol.for("react.forward_ref"), W = Symbol.for("react.suspense"), re = Symbol.for("react.memo"), Q = Symbol.for("react.lazy"), G = Symbol.iterator;
  function V(f) {
    return f === null || typeof f != "object" ? null : (f = G && f[G] || f["@@iterator"], typeof f == "function" ? f : null);
  }
  var ve = { isMounted: function() {
    return false;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, xe = Object.assign, U = {};
  function J(f, y, A) {
    this.props = f, this.context = y, this.refs = U, this.updater = A || ve;
  }
  J.prototype.isReactComponent = {}, J.prototype.setState = function(f, y) {
    if (typeof f != "object" && typeof f != "function" && f != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, f, y, "setState");
  }, J.prototype.forceUpdate = function(f) {
    this.updater.enqueueForceUpdate(this, f, "forceUpdate");
  };
  function Ne() {
  }
  Ne.prototype = J.prototype;
  function ye(f, y, A) {
    this.props = f, this.context = y, this.refs = U, this.updater = A || ve;
  }
  var fe = ye.prototype = new Ne();
  fe.constructor = ye, xe(fe, J.prototype), fe.isPureReactComponent = true;
  var ue = Array.isArray, Ve = Object.prototype.hasOwnProperty, Pe = { current: null }, Le = { key: true, ref: true, __self: true, __source: true };
  function Be(f, y, A) {
    var H, Y = {}, X = null, te = null;
    if (y != null) for (H in y.ref !== void 0 && (te = y.ref), y.key !== void 0 && (X = "" + y.key), y) Ve.call(y, H) && !Le.hasOwnProperty(H) && (Y[H] = y[H]);
    var b = arguments.length - 2;
    if (b === 1) Y.children = A;
    else if (1 < b) {
      for (var ie = Array(b), Ye = 0; Ye < b; Ye++) ie[Ye] = arguments[Ye + 2];
      Y.children = ie;
    }
    if (f && f.defaultProps) for (H in b = f.defaultProps, b) Y[H] === void 0 && (Y[H] = b[H]);
    return { $$typeof: x, type: f, key: X, ref: te, props: Y, _owner: Pe.current };
  }
  function mt(f, y) {
    return { $$typeof: x, type: f.type, key: y, ref: f.ref, props: f.props, _owner: f._owner };
  }
  function q(f) {
    return typeof f == "object" && f !== null && f.$$typeof === x;
  }
  function Ee(f) {
    var y = { "=": "=0", ":": "=2" };
    return "$" + f.replace(/[=:]/g, function(A) {
      return y[A];
    });
  }
  var Oe = /\/+/g;
  function Ie(f, y) {
    return typeof f == "object" && f !== null && f.key != null ? Ee("" + f.key) : y.toString(36);
  }
  function ut(f, y, A, H, Y) {
    var X = typeof f;
    (X === "undefined" || X === "boolean") && (f = null);
    var te = false;
    if (f === null) te = true;
    else switch (X) {
      case "string":
      case "number":
        te = true;
        break;
      case "object":
        switch (f.$$typeof) {
          case x:
          case v:
            te = true;
        }
    }
    if (te) return te = f, Y = Y(te), f = H === "" ? "." + Ie(te, 0) : H, ue(Y) ? (A = "", f != null && (A = f.replace(Oe, "$&/") + "/"), ut(Y, y, A, "", function(Ye) {
      return Ye;
    })) : Y != null && (q(Y) && (Y = mt(Y, A + (!Y.key || te && te.key === Y.key ? "" : ("" + Y.key).replace(Oe, "$&/") + "/") + f)), y.push(Y)), 1;
    if (te = 0, H = H === "" ? "." : H + ":", ue(f)) for (var b = 0; b < f.length; b++) {
      X = f[b];
      var ie = H + Ie(X, b);
      te += ut(X, y, A, ie, Y);
    }
    else if (ie = V(f), typeof ie == "function") for (f = ie.call(f), b = 0; !(X = f.next()).done; ) X = X.value, ie = H + Ie(X, b++), te += ut(X, y, A, ie, Y);
    else if (X === "object") throw y = String(f), Error("Objects are not valid as a React child (found: " + (y === "[object Object]" ? "object with keys {" + Object.keys(f).join(", ") + "}" : y) + "). If you meant to render a collection of children, use an array instead.");
    return te;
  }
  function ht(f, y, A) {
    if (f == null) return f;
    var H = [], Y = 0;
    return ut(f, H, "", "", function(X) {
      return y.call(A, X, Y++);
    }), H;
  }
  function He(f) {
    if (f._status === -1) {
      var y = f._result;
      y = y(), y.then(function(A) {
        (f._status === 0 || f._status === -1) && (f._status = 1, f._result = A);
      }, function(A) {
        (f._status === 0 || f._status === -1) && (f._status = 2, f._result = A);
      }), f._status === -1 && (f._status = 0, f._result = y);
    }
    if (f._status === 1) return f._result.default;
    throw f._result;
  }
  var de = { current: null }, E = { transition: null }, D = { ReactCurrentDispatcher: de, ReactCurrentBatchConfig: E, ReactCurrentOwner: Pe };
  function P() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return B.Children = { map: ht, forEach: function(f, y, A) {
    ht(f, function() {
      y.apply(this, arguments);
    }, A);
  }, count: function(f) {
    var y = 0;
    return ht(f, function() {
      y++;
    }), y;
  }, toArray: function(f) {
    return ht(f, function(y) {
      return y;
    }) || [];
  }, only: function(f) {
    if (!q(f)) throw Error("React.Children.only expected to receive a single React element child.");
    return f;
  } }, B.Component = J, B.Fragment = a, B.Profiler = _, B.PureComponent = ye, B.StrictMode = N, B.Suspense = W, B.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = D, B.act = P, B.cloneElement = function(f, y, A) {
    if (f == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + f + ".");
    var H = xe({}, f.props), Y = f.key, X = f.ref, te = f._owner;
    if (y != null) {
      if (y.ref !== void 0 && (X = y.ref, te = Pe.current), y.key !== void 0 && (Y = "" + y.key), f.type && f.type.defaultProps) var b = f.type.defaultProps;
      for (ie in y) Ve.call(y, ie) && !Le.hasOwnProperty(ie) && (H[ie] = y[ie] === void 0 && b !== void 0 ? b[ie] : y[ie]);
    }
    var ie = arguments.length - 2;
    if (ie === 1) H.children = A;
    else if (1 < ie) {
      b = Array(ie);
      for (var Ye = 0; Ye < ie; Ye++) b[Ye] = arguments[Ye + 2];
      H.children = b;
    }
    return { $$typeof: x, type: f.type, key: Y, ref: X, props: H, _owner: te };
  }, B.createContext = function(f) {
    return f = { $$typeof: I, _currentValue: f, _currentValue2: f, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, f.Provider = { $$typeof: L, _context: f }, f.Consumer = f;
  }, B.createElement = Be, B.createFactory = function(f) {
    var y = Be.bind(null, f);
    return y.type = f, y;
  }, B.createRef = function() {
    return { current: null };
  }, B.forwardRef = function(f) {
    return { $$typeof: $, render: f };
  }, B.isValidElement = q, B.lazy = function(f) {
    return { $$typeof: Q, _payload: { _status: -1, _result: f }, _init: He };
  }, B.memo = function(f, y) {
    return { $$typeof: re, type: f, compare: y === void 0 ? null : y };
  }, B.startTransition = function(f) {
    var y = E.transition;
    E.transition = {};
    try {
      f();
    } finally {
      E.transition = y;
    }
  }, B.unstable_act = P, B.useCallback = function(f, y) {
    return de.current.useCallback(f, y);
  }, B.useContext = function(f) {
    return de.current.useContext(f);
  }, B.useDebugValue = function() {
  }, B.useDeferredValue = function(f) {
    return de.current.useDeferredValue(f);
  }, B.useEffect = function(f, y) {
    return de.current.useEffect(f, y);
  }, B.useId = function() {
    return de.current.useId();
  }, B.useImperativeHandle = function(f, y, A) {
    return de.current.useImperativeHandle(f, y, A);
  }, B.useInsertionEffect = function(f, y) {
    return de.current.useInsertionEffect(f, y);
  }, B.useLayoutEffect = function(f, y) {
    return de.current.useLayoutEffect(f, y);
  }, B.useMemo = function(f, y) {
    return de.current.useMemo(f, y);
  }, B.useReducer = function(f, y, A) {
    return de.current.useReducer(f, y, A);
  }, B.useRef = function(f) {
    return de.current.useRef(f);
  }, B.useState = function(f) {
    return de.current.useState(f);
  }, B.useSyncExternalStore = function(f, y, A) {
    return de.current.useSyncExternalStore(f, y, A);
  }, B.useTransition = function() {
    return de.current.useTransition();
  }, B.version = "18.3.1", B;
}
var _a;
function ju() {
  return _a || (_a = 1, Cu.exports = Af()), Cu.exports;
}
/**
* @license React
* react-jsx-runtime.production.min.js
*
* Copyright (c) Facebook, Inc. and its affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var Ta;
function Vf() {
  if (Ta) return gr;
  Ta = 1;
  var x = ju(), v = Symbol.for("react.element"), a = Symbol.for("react.fragment"), N = Object.prototype.hasOwnProperty, _ = x.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, L = { key: true, ref: true, __self: true, __source: true };
  function I($, W, re) {
    var Q, G = {}, V = null, ve = null;
    re !== void 0 && (V = "" + re), W.key !== void 0 && (V = "" + W.key), W.ref !== void 0 && (ve = W.ref);
    for (Q in W) N.call(W, Q) && !L.hasOwnProperty(Q) && (G[Q] = W[Q]);
    if ($ && $.defaultProps) for (Q in W = $.defaultProps, W) G[Q] === void 0 && (G[Q] = W[Q]);
    return { $$typeof: v, type: $, key: V, ref: ve, props: G, _owner: _.current };
  }
  return gr.Fragment = a, gr.jsx = I, gr.jsxs = I, gr;
}
var Pa;
function Bf() {
  return Pa || (Pa = 1, Eu.exports = Vf()), Eu.exports;
}
var S = Bf(), we = ju(), Ol = {}, _u = { exports: {} }, Ge = {}, Tu = { exports: {} }, Pu = {};
/**
* @license React
* scheduler.production.min.js
*
* Copyright (c) Facebook, Inc. and its affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var Oa;
function Hf() {
  return Oa || (Oa = 1, (function(x) {
    function v(E, D) {
      var P = E.length;
      E.push(D);
      e: for (; 0 < P; ) {
        var f = P - 1 >>> 1, y = E[f];
        if (0 < _(y, D)) E[f] = D, E[P] = y, P = f;
        else break e;
      }
    }
    function a(E) {
      return E.length === 0 ? null : E[0];
    }
    function N(E) {
      if (E.length === 0) return null;
      var D = E[0], P = E.pop();
      if (P !== D) {
        E[0] = P;
        e: for (var f = 0, y = E.length, A = y >>> 1; f < A; ) {
          var H = 2 * (f + 1) - 1, Y = E[H], X = H + 1, te = E[X];
          if (0 > _(Y, P)) X < y && 0 > _(te, Y) ? (E[f] = te, E[X] = P, f = X) : (E[f] = Y, E[H] = P, f = H);
          else if (X < y && 0 > _(te, P)) E[f] = te, E[X] = P, f = X;
          else break e;
        }
      }
      return D;
    }
    function _(E, D) {
      var P = E.sortIndex - D.sortIndex;
      return P !== 0 ? P : E.id - D.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var L = performance;
      x.unstable_now = function() {
        return L.now();
      };
    } else {
      var I = Date, $ = I.now();
      x.unstable_now = function() {
        return I.now() - $;
      };
    }
    var W = [], re = [], Q = 1, G = null, V = 3, ve = false, xe = false, U = false, J = typeof setTimeout == "function" ? setTimeout : null, Ne = typeof clearTimeout == "function" ? clearTimeout : null, ye = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function fe(E) {
      for (var D = a(re); D !== null; ) {
        if (D.callback === null) N(re);
        else if (D.startTime <= E) N(re), D.sortIndex = D.expirationTime, v(W, D);
        else break;
        D = a(re);
      }
    }
    function ue(E) {
      if (U = false, fe(E), !xe) if (a(W) !== null) xe = true, He(Ve);
      else {
        var D = a(re);
        D !== null && de(ue, D.startTime - E);
      }
    }
    function Ve(E, D) {
      xe = false, U && (U = false, Ne(Be), Be = -1), ve = true;
      var P = V;
      try {
        for (fe(D), G = a(W); G !== null && (!(G.expirationTime > D) || E && !Ee()); ) {
          var f = G.callback;
          if (typeof f == "function") {
            G.callback = null, V = G.priorityLevel;
            var y = f(G.expirationTime <= D);
            D = x.unstable_now(), typeof y == "function" ? G.callback = y : G === a(W) && N(W), fe(D);
          } else N(W);
          G = a(W);
        }
        if (G !== null) var A = true;
        else {
          var H = a(re);
          H !== null && de(ue, H.startTime - D), A = false;
        }
        return A;
      } finally {
        G = null, V = P, ve = false;
      }
    }
    var Pe = false, Le = null, Be = -1, mt = 5, q = -1;
    function Ee() {
      return !(x.unstable_now() - q < mt);
    }
    function Oe() {
      if (Le !== null) {
        var E = x.unstable_now();
        q = E;
        var D = true;
        try {
          D = Le(true, E);
        } finally {
          D ? Ie() : (Pe = false, Le = null);
        }
      } else Pe = false;
    }
    var Ie;
    if (typeof ye == "function") Ie = function() {
      ye(Oe);
    };
    else if (typeof MessageChannel < "u") {
      var ut = new MessageChannel(), ht = ut.port2;
      ut.port1.onmessage = Oe, Ie = function() {
        ht.postMessage(null);
      };
    } else Ie = function() {
      J(Oe, 0);
    };
    function He(E) {
      Le = E, Pe || (Pe = true, Ie());
    }
    function de(E, D) {
      Be = J(function() {
        E(x.unstable_now());
      }, D);
    }
    x.unstable_IdlePriority = 5, x.unstable_ImmediatePriority = 1, x.unstable_LowPriority = 4, x.unstable_NormalPriority = 3, x.unstable_Profiling = null, x.unstable_UserBlockingPriority = 2, x.unstable_cancelCallback = function(E) {
      E.callback = null;
    }, x.unstable_continueExecution = function() {
      xe || ve || (xe = true, He(Ve));
    }, x.unstable_forceFrameRate = function(E) {
      0 > E || 125 < E ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : mt = 0 < E ? Math.floor(1e3 / E) : 5;
    }, x.unstable_getCurrentPriorityLevel = function() {
      return V;
    }, x.unstable_getFirstCallbackNode = function() {
      return a(W);
    }, x.unstable_next = function(E) {
      switch (V) {
        case 1:
        case 2:
        case 3:
          var D = 3;
          break;
        default:
          D = V;
      }
      var P = V;
      V = D;
      try {
        return E();
      } finally {
        V = P;
      }
    }, x.unstable_pauseExecution = function() {
    }, x.unstable_requestPaint = function() {
    }, x.unstable_runWithPriority = function(E, D) {
      switch (E) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          E = 3;
      }
      var P = V;
      V = E;
      try {
        return D();
      } finally {
        V = P;
      }
    }, x.unstable_scheduleCallback = function(E, D, P) {
      var f = x.unstable_now();
      switch (typeof P == "object" && P !== null ? (P = P.delay, P = typeof P == "number" && 0 < P ? f + P : f) : P = f, E) {
        case 1:
          var y = -1;
          break;
        case 2:
          y = 250;
          break;
        case 5:
          y = 1073741823;
          break;
        case 4:
          y = 1e4;
          break;
        default:
          y = 5e3;
      }
      return y = P + y, E = { id: Q++, callback: D, priorityLevel: E, startTime: P, expirationTime: y, sortIndex: -1 }, P > f ? (E.sortIndex = P, v(re, E), a(W) === null && E === a(re) && (U ? (Ne(Be), Be = -1) : U = true, de(ue, P - f))) : (E.sortIndex = y, v(W, E), xe || ve || (xe = true, He(Ve))), E;
    }, x.unstable_shouldYield = Ee, x.unstable_wrapCallback = function(E) {
      var D = V;
      return function() {
        var P = V;
        V = D;
        try {
          return E.apply(this, arguments);
        } finally {
          V = P;
        }
      };
    };
  })(Pu)), Pu;
}
var ja;
function Wf() {
  return ja || (ja = 1, Tu.exports = Hf()), Tu.exports;
}
/**
* @license React
* react-dom.production.min.js
*
* Copyright (c) Facebook, Inc. and its affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var za;
function Qf() {
  if (za) return Ge;
  za = 1;
  var x = ju(), v = Wf();
  function a(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var N = /* @__PURE__ */ new Set(), _ = {};
  function L(e, t) {
    I(e, t), I(e + "Capture", t);
  }
  function I(e, t) {
    for (_[e] = t, e = 0; e < t.length; e++) N.add(t[e]);
  }
  var $ = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), W = Object.prototype.hasOwnProperty, re = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Q = {}, G = {};
  function V(e) {
    return W.call(G, e) ? true : W.call(Q, e) ? false : re.test(e) ? G[e] = true : (Q[e] = true, false);
  }
  function ve(e, t, n, r) {
    if (n !== null && n.type === 0) return false;
    switch (typeof t) {
      case "function":
      case "symbol":
        return true;
      case "boolean":
        return r ? false : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
      default:
        return false;
    }
  }
  function xe(e, t, n, r) {
    if (t === null || typeof t > "u" || ve(e, t, n, r)) return true;
    if (r) return false;
    if (n !== null) switch (n.type) {
      case 3:
        return !t;
      case 4:
        return t === false;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
    return false;
  }
  function U(e, t, n, r, l, o, u) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = o, this.removeEmptyString = u;
  }
  var J = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    J[e] = new U(e, 0, false, e, null, false, false);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    J[t] = new U(t, 1, false, e[1], null, false, false);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    J[e] = new U(e, 2, false, e.toLowerCase(), null, false, false);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    J[e] = new U(e, 2, false, e, null, false, false);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    J[e] = new U(e, 3, false, e.toLowerCase(), null, false, false);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    J[e] = new U(e, 3, true, e, null, false, false);
  }), ["capture", "download"].forEach(function(e) {
    J[e] = new U(e, 4, false, e, null, false, false);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    J[e] = new U(e, 6, false, e, null, false, false);
  }), ["rowSpan", "start"].forEach(function(e) {
    J[e] = new U(e, 5, false, e.toLowerCase(), null, false, false);
  });
  var Ne = /[\-:]([a-z])/g;
  function ye(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(Ne, ye);
    J[t] = new U(t, 1, false, e, null, false, false);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(Ne, ye);
    J[t] = new U(t, 1, false, e, "http://www.w3.org/1999/xlink", false, false);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(Ne, ye);
    J[t] = new U(t, 1, false, e, "http://www.w3.org/XML/1998/namespace", false, false);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    J[e] = new U(e, 1, false, e.toLowerCase(), null, false, false);
  }), J.xlinkHref = new U("xlinkHref", 1, false, "xlink:href", "http://www.w3.org/1999/xlink", true, false), ["src", "href", "action", "formAction"].forEach(function(e) {
    J[e] = new U(e, 1, false, e.toLowerCase(), null, true, true);
  });
  function fe(e, t, n, r) {
    var l = J.hasOwnProperty(t) ? J[t] : null;
    (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (xe(t, n, l, r) && (n = null), r || l === null ? V(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? false : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === true ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var ue = x.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Ve = Symbol.for("react.element"), Pe = Symbol.for("react.portal"), Le = Symbol.for("react.fragment"), Be = Symbol.for("react.strict_mode"), mt = Symbol.for("react.profiler"), q = Symbol.for("react.provider"), Ee = Symbol.for("react.context"), Oe = Symbol.for("react.forward_ref"), Ie = Symbol.for("react.suspense"), ut = Symbol.for("react.suspense_list"), ht = Symbol.for("react.memo"), He = Symbol.for("react.lazy"), de = Symbol.for("react.offscreen"), E = Symbol.iterator;
  function D(e) {
    return e === null || typeof e != "object" ? null : (e = E && e[E] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var P = Object.assign, f;
  function y(e) {
    if (f === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      f = t && t[1] || "";
    }
    return `
` + f + e;
  }
  var A = false;
  function H(e, t) {
    if (!e || A) return "";
    A = true;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (t) if (t = function() {
        throw Error();
      }, Object.defineProperty(t.prototype, "props", { set: function() {
        throw Error();
      } }), typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(t, []);
        } catch (m) {
          var r = m;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (m) {
          r = m;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (m) {
          r = m;
        }
        e();
      }
    } catch (m) {
      if (m && r && typeof m.stack == "string") {
        for (var l = m.stack.split(`
`), o = r.stack.split(`
`), u = l.length - 1, i = o.length - 1; 1 <= u && 0 <= i && l[u] !== o[i]; ) i--;
        for (; 1 <= u && 0 <= i; u--, i--) if (l[u] !== o[i]) {
          if (u !== 1 || i !== 1) do
            if (u--, i--, 0 > i || l[u] !== o[i]) {
              var s = `
` + l[u].replace(" at new ", " at ");
              return e.displayName && s.includes("<anonymous>") && (s = s.replace("<anonymous>", e.displayName)), s;
            }
          while (1 <= u && 0 <= i);
          break;
        }
      }
    } finally {
      A = false, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? y(e) : "";
  }
  function Y(e) {
    switch (e.tag) {
      case 5:
        return y(e.type);
      case 16:
        return y("Lazy");
      case 13:
        return y("Suspense");
      case 19:
        return y("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = H(e.type, false), e;
      case 11:
        return e = H(e.type.render, false), e;
      case 1:
        return e = H(e.type, true), e;
      default:
        return "";
    }
  }
  function X(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case Le:
        return "Fragment";
      case Pe:
        return "Portal";
      case mt:
        return "Profiler";
      case Be:
        return "StrictMode";
      case Ie:
        return "Suspense";
      case ut:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case Ee:
        return (e.displayName || "Context") + ".Consumer";
      case q:
        return (e._context.displayName || "Context") + ".Provider";
      case Oe:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case ht:
        return t = e.displayName || null, t !== null ? t : X(e.type) || "Memo";
      case He:
        t = e._payload, e = e._init;
        try {
          return X(e(t));
        } catch {
        }
    }
    return null;
  }
  function te(e) {
    var t = e.type;
    switch (e.tag) {
      case 24:
        return "Cache";
      case 9:
        return (t.displayName || "Context") + ".Consumer";
      case 10:
        return (t._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
      case 7:
        return "Fragment";
      case 5:
        return t;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return X(t);
      case 8:
        return t === Be ? "StrictMode" : "Mode";
      case 22:
        return "Offscreen";
      case 12:
        return "Profiler";
      case 21:
        return "Scope";
      case 13:
        return "Suspense";
      case 19:
        return "SuspenseList";
      case 25:
        return "TracingMarker";
      case 1:
      case 0:
      case 17:
      case 2:
      case 14:
      case 15:
        if (typeof t == "function") return t.displayName || t.name || null;
        if (typeof t == "string") return t;
    }
    return null;
  }
  function b(e) {
    switch (typeof e) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function ie(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Ye(e) {
    var t = ie(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var l = n.get, o = n.set;
      return Object.defineProperty(e, t, { configurable: true, get: function() {
        return l.call(this);
      }, set: function(u) {
        r = "" + u, o.call(this, u);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return r;
      }, setValue: function(u) {
        r = "" + u;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function wr(e) {
    e._valueTracker || (e._valueTracker = Ye(e));
  }
  function zu(e) {
    if (!e) return false;
    var t = e._valueTracker;
    if (!t) return true;
    var n = t.getValue(), r = "";
    return e && (r = ie(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), true) : false;
  }
  function kr(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function jl(e, t) {
    var n = t.checked;
    return P({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function Lu(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = b(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function Ru(e, t) {
    t = t.checked, t != null && fe(e, "checked", t, false);
  }
  function zl(e, t) {
    Ru(e, t);
    var n = b(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? Ll(e, t.type, n) : t.hasOwnProperty("defaultValue") && Ll(e, t.type, b(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function Mu(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function Ll(e, t, n) {
    (t !== "number" || kr(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var Rn = Array.isArray;
  function sn(e, t, n, r) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < n.length; l++) t["$" + n[l]] = true;
      for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = true);
    } else {
      for (n = "" + b(n), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === n) {
          e[l].selected = true, r && (e[l].defaultSelected = true);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = true);
    }
  }
  function Rl(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(a(91));
    return P({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function Du(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(a(92));
        if (Rn(n)) {
          if (1 < n.length) throw Error(a(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: b(n) };
  }
  function Fu(e, t) {
    var n = b(t.value), r = b(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
  }
  function Iu(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function Uu(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function Ml(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? Uu(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var Sr, Au = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, r, l);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (Sr = Sr || document.createElement("div"), Sr.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Sr.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function Mn(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Dn = { animationIterationCount: true, aspectRatio: true, borderImageOutset: true, borderImageSlice: true, borderImageWidth: true, boxFlex: true, boxFlexGroup: true, boxOrdinalGroup: true, columnCount: true, columns: true, flex: true, flexGrow: true, flexPositive: true, flexShrink: true, flexNegative: true, flexOrder: true, gridArea: true, gridRow: true, gridRowEnd: true, gridRowSpan: true, gridRowStart: true, gridColumn: true, gridColumnEnd: true, gridColumnSpan: true, gridColumnStart: true, fontWeight: true, lineClamp: true, lineHeight: true, opacity: true, order: true, orphans: true, tabSize: true, widows: true, zIndex: true, zoom: true, fillOpacity: true, floodOpacity: true, stopOpacity: true, strokeDasharray: true, strokeDashoffset: true, strokeMiterlimit: true, strokeOpacity: true, strokeWidth: true }, Ua = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Dn).forEach(function(e) {
    Ua.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), Dn[t] = Dn[e];
    });
  });
  function Vu(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Dn.hasOwnProperty(e) && Dn[e] ? ("" + t).trim() : t + "px";
  }
  function Bu(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, l = Vu(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
    }
  }
  var Aa = P({ menuitem: true }, { area: true, base: true, br: true, col: true, embed: true, hr: true, img: true, input: true, keygen: true, link: true, meta: true, param: true, source: true, track: true, wbr: true });
  function Dl(e, t) {
    if (t) {
      if (Aa[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(a(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(a(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(a(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(a(62));
    }
  }
  function Fl(e, t) {
    if (e.indexOf("-") === -1) return typeof t.is == "string";
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return false;
      default:
        return true;
    }
  }
  var Il = null;
  function Ul(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Al = null, an = null, cn = null;
  function Hu(e) {
    if (e = rr(e)) {
      if (typeof Al != "function") throw Error(a(280));
      var t = e.stateNode;
      t && (t = Qr(t), Al(e.stateNode, e.type, t));
    }
  }
  function Wu(e) {
    an ? cn ? cn.push(e) : cn = [e] : an = e;
  }
  function Qu() {
    if (an) {
      var e = an, t = cn;
      if (cn = an = null, Hu(e), t) for (e = 0; e < t.length; e++) Hu(t[e]);
    }
  }
  function $u(e, t) {
    return e(t);
  }
  function Ju() {
  }
  var Vl = false;
  function Ku(e, t, n) {
    if (Vl) return e(t, n);
    Vl = true;
    try {
      return $u(e, t, n);
    } finally {
      Vl = false, (an !== null || cn !== null) && (Ju(), Qu());
    }
  }
  function Fn(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = Qr(n);
    if (r === null) return null;
    n = r[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
        break e;
      default:
        e = false;
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(a(231, t, typeof n));
    return n;
  }
  var Bl = false;
  if ($) try {
    var In = {};
    Object.defineProperty(In, "passive", { get: function() {
      Bl = true;
    } }), window.addEventListener("test", In, In), window.removeEventListener("test", In, In);
  } catch {
    Bl = false;
  }
  function Va(e, t, n, r, l, o, u, i, s) {
    var m = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, m);
    } catch (g) {
      this.onError(g);
    }
  }
  var Un = false, xr = null, Nr = false, Hl = null, Ba = { onError: function(e) {
    Un = true, xr = e;
  } };
  function Ha(e, t, n, r, l, o, u, i, s) {
    Un = false, xr = null, Va.apply(Ba, arguments);
  }
  function Wa(e, t, n, r, l, o, u, i, s) {
    if (Ha.apply(this, arguments), Un) {
      if (Un) {
        var m = xr;
        Un = false, xr = null;
      } else throw Error(a(198));
      Nr || (Nr = true, Hl = m);
    }
  }
  function Gt(e) {
    var t = e, n = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do
        t = e, (t.flags & 4098) !== 0 && (n = t.return), e = t.return;
      while (e);
    }
    return t.tag === 3 ? n : null;
  }
  function Gu(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Yu(e) {
    if (Gt(e) !== e) throw Error(a(188));
  }
  function Qa(e) {
    var t = e.alternate;
    if (!t) {
      if (t = Gt(e), t === null) throw Error(a(188));
      return t !== e ? null : e;
    }
    for (var n = e, r = t; ; ) {
      var l = n.return;
      if (l === null) break;
      var o = l.alternate;
      if (o === null) {
        if (r = l.return, r !== null) {
          n = r;
          continue;
        }
        break;
      }
      if (l.child === o.child) {
        for (o = l.child; o; ) {
          if (o === n) return Yu(l), e;
          if (o === r) return Yu(l), t;
          o = o.sibling;
        }
        throw Error(a(188));
      }
      if (n.return !== r.return) n = l, r = o;
      else {
        for (var u = false, i = l.child; i; ) {
          if (i === n) {
            u = true, n = l, r = o;
            break;
          }
          if (i === r) {
            u = true, r = l, n = o;
            break;
          }
          i = i.sibling;
        }
        if (!u) {
          for (i = o.child; i; ) {
            if (i === n) {
              u = true, n = o, r = l;
              break;
            }
            if (i === r) {
              u = true, r = o, n = l;
              break;
            }
            i = i.sibling;
          }
          if (!u) throw Error(a(189));
        }
      }
      if (n.alternate !== r) throw Error(a(190));
    }
    if (n.tag !== 3) throw Error(a(188));
    return n.stateNode.current === n ? e : t;
  }
  function Xu(e) {
    return e = Qa(e), e !== null ? Zu(e) : null;
  }
  function Zu(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = Zu(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var qu = v.unstable_scheduleCallback, bu = v.unstable_cancelCallback, $a = v.unstable_shouldYield, Ja = v.unstable_requestPaint, me = v.unstable_now, Ka = v.unstable_getCurrentPriorityLevel, Wl = v.unstable_ImmediatePriority, ei = v.unstable_UserBlockingPriority, Er = v.unstable_NormalPriority, Ga = v.unstable_LowPriority, ti = v.unstable_IdlePriority, Cr = null, vt = null;
  function Ya(e) {
    if (vt && typeof vt.onCommitFiberRoot == "function") try {
      vt.onCommitFiberRoot(Cr, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var it = Math.clz32 ? Math.clz32 : qa, Xa = Math.log, Za = Math.LN2;
  function qa(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Xa(e) / Za | 0) | 0;
  }
  var _r = 64, Tr = 4194304;
  function An(e) {
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return e & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return e;
    }
  }
  function Pr(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0, l = e.suspendedLanes, o = e.pingedLanes, u = n & 268435455;
    if (u !== 0) {
      var i = u & ~l;
      i !== 0 ? r = An(i) : (o &= u, o !== 0 && (r = An(o)));
    } else u = n & ~l, u !== 0 ? r = An(u) : o !== 0 && (r = An(o));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & l) === 0 && (l = r & -r, o = t & -t, l >= o || l === 16 && (o & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - it(t), l = 1 << n, r |= e[n], t &= ~l;
    return r;
  }
  function ba(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
        return t + 250;
      case 8:
      case 16:
      case 32:
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function ec(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
      var u = 31 - it(o), i = 1 << u, s = l[u];
      s === -1 ? ((i & n) === 0 || (i & r) !== 0) && (l[u] = ba(i, t)) : s <= t && (e.expiredLanes |= i), o &= ~i;
    }
  }
  function Ql(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function ni() {
    var e = _r;
    return _r <<= 1, (_r & 4194240) === 0 && (_r = 64), e;
  }
  function $l(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Vn(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - it(t), e[t] = n;
  }
  function tc(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - it(n), o = 1 << l;
      t[l] = 0, r[l] = -1, e[l] = -1, n &= ~o;
    }
  }
  function Jl(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - it(n), l = 1 << r;
      l & t | e[r] & t && (e[r] |= t), n &= ~l;
    }
  }
  var ee = 0;
  function ri(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var li, Kl, oi, ui, ii, Gl = false, Or = [], Ot = null, jt = null, zt = null, Bn = /* @__PURE__ */ new Map(), Hn = /* @__PURE__ */ new Map(), Lt = [], nc = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function si(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Ot = null;
        break;
      case "dragenter":
      case "dragleave":
        jt = null;
        break;
      case "mouseover":
      case "mouseout":
        zt = null;
        break;
      case "pointerover":
      case "pointerout":
        Bn.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Hn.delete(t.pointerId);
    }
  }
  function Wn(e, t, n, r, l, o) {
    return e === null || e.nativeEvent !== o ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: o, targetContainers: [l] }, t !== null && (t = rr(t), t !== null && Kl(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function rc(e, t, n, r, l) {
    switch (t) {
      case "focusin":
        return Ot = Wn(Ot, e, t, n, r, l), true;
      case "dragenter":
        return jt = Wn(jt, e, t, n, r, l), true;
      case "mouseover":
        return zt = Wn(zt, e, t, n, r, l), true;
      case "pointerover":
        var o = l.pointerId;
        return Bn.set(o, Wn(Bn.get(o) || null, e, t, n, r, l)), true;
      case "gotpointercapture":
        return o = l.pointerId, Hn.set(o, Wn(Hn.get(o) || null, e, t, n, r, l)), true;
    }
    return false;
  }
  function ai(e) {
    var t = Yt(e.target);
    if (t !== null) {
      var n = Gt(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = Gu(n), t !== null) {
            e.blockedOn = t, ii(e.priority, function() {
              oi(n);
            });
            return;
          }
        } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function jr(e) {
    if (e.blockedOn !== null) return false;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Xl(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        Il = r, n.target.dispatchEvent(r), Il = null;
      } else return t = rr(n), t !== null && Kl(t), e.blockedOn = n, false;
      t.shift();
    }
    return true;
  }
  function ci(e, t, n) {
    jr(e) && n.delete(t);
  }
  function lc() {
    Gl = false, Ot !== null && jr(Ot) && (Ot = null), jt !== null && jr(jt) && (jt = null), zt !== null && jr(zt) && (zt = null), Bn.forEach(ci), Hn.forEach(ci);
  }
  function Qn(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Gl || (Gl = true, v.unstable_scheduleCallback(v.unstable_NormalPriority, lc)));
  }
  function $n(e) {
    function t(l) {
      return Qn(l, e);
    }
    if (0 < Or.length) {
      Qn(Or[0], e);
      for (var n = 1; n < Or.length; n++) {
        var r = Or[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (Ot !== null && Qn(Ot, e), jt !== null && Qn(jt, e), zt !== null && Qn(zt, e), Bn.forEach(t), Hn.forEach(t), n = 0; n < Lt.length; n++) r = Lt[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Lt.length && (n = Lt[0], n.blockedOn === null); ) ai(n), n.blockedOn === null && Lt.shift();
  }
  var fn = ue.ReactCurrentBatchConfig, zr = true;
  function oc(e, t, n, r) {
    var l = ee, o = fn.transition;
    fn.transition = null;
    try {
      ee = 1, Yl(e, t, n, r);
    } finally {
      ee = l, fn.transition = o;
    }
  }
  function uc(e, t, n, r) {
    var l = ee, o = fn.transition;
    fn.transition = null;
    try {
      ee = 4, Yl(e, t, n, r);
    } finally {
      ee = l, fn.transition = o;
    }
  }
  function Yl(e, t, n, r) {
    if (zr) {
      var l = Xl(e, t, n, r);
      if (l === null) mo(e, t, r, Lr, n), si(e, r);
      else if (rc(l, e, t, n, r)) r.stopPropagation();
      else if (si(e, r), t & 4 && -1 < nc.indexOf(e)) {
        for (; l !== null; ) {
          var o = rr(l);
          if (o !== null && li(o), o = Xl(e, t, n, r), o === null && mo(e, t, r, Lr, n), o === l) break;
          l = o;
        }
        l !== null && r.stopPropagation();
      } else mo(e, t, r, null, n);
    }
  }
  var Lr = null;
  function Xl(e, t, n, r) {
    if (Lr = null, e = Ul(r), e = Yt(e), e !== null) if (t = Gt(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = Gu(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Lr = e, null;
  }
  function fi(e) {
    switch (e) {
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 1;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "toggle":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 4;
      case "message":
        switch (Ka()) {
          case Wl:
            return 1;
          case ei:
            return 4;
          case Er:
          case Ga:
            return 16;
          case ti:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Rt = null, Zl = null, Rr = null;
  function di() {
    if (Rr) return Rr;
    var e, t = Zl, n = t.length, r, l = "value" in Rt ? Rt.value : Rt.textContent, o = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var u = n - e;
    for (r = 1; r <= u && t[n - r] === l[o - r]; r++) ;
    return Rr = l.slice(e, 1 < r ? 1 - r : void 0);
  }
  function Mr(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Dr() {
    return true;
  }
  function pi() {
    return false;
  }
  function Xe(e) {
    function t(n, r, l, o, u) {
      this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = o, this.target = u, this.currentTarget = null;
      for (var i in e) e.hasOwnProperty(i) && (n = e[i], this[i] = n ? n(o) : o[i]);
      return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === false) ? Dr : pi, this.isPropagationStopped = pi, this;
    }
    return P(t.prototype, { preventDefault: function() {
      this.defaultPrevented = true;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = false), this.isDefaultPrevented = Dr);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = true), this.isPropagationStopped = Dr);
    }, persist: function() {
    }, isPersistent: Dr }), t;
  }
  var dn = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, ql = Xe(dn), Jn = P({}, dn, { view: 0, detail: 0 }), ic = Xe(Jn), bl, eo, Kn, Fr = P({}, Jn, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: no, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== Kn && (Kn && e.type === "mousemove" ? (bl = e.screenX - Kn.screenX, eo = e.screenY - Kn.screenY) : eo = bl = 0, Kn = e), bl);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : eo;
  } }), mi = Xe(Fr), sc = P({}, Fr, { dataTransfer: 0 }), ac = Xe(sc), cc = P({}, Jn, { relatedTarget: 0 }), to = Xe(cc), fc = P({}, dn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), dc = Xe(fc), pc = P({}, dn, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), mc = Xe(pc), hc = P({}, dn, { data: 0 }), hi = Xe(hc), vc = { Esc: "Escape", Spacebar: " ", Left: "ArrowLeft", Up: "ArrowUp", Right: "ArrowRight", Down: "ArrowDown", Del: "Delete", Win: "OS", Menu: "ContextMenu", Apps: "ContextMenu", Scroll: "ScrollLock", MozPrintableKey: "Unidentified" }, yc = { 8: "Backspace", 9: "Tab", 12: "Clear", 13: "Enter", 16: "Shift", 17: "Control", 18: "Alt", 19: "Pause", 20: "CapsLock", 27: "Escape", 32: " ", 33: "PageUp", 34: "PageDown", 35: "End", 36: "Home", 37: "ArrowLeft", 38: "ArrowUp", 39: "ArrowRight", 40: "ArrowDown", 45: "Insert", 46: "Delete", 112: "F1", 113: "F2", 114: "F3", 115: "F4", 116: "F5", 117: "F6", 118: "F7", 119: "F8", 120: "F9", 121: "F10", 122: "F11", 123: "F12", 144: "NumLock", 145: "ScrollLock", 224: "Meta" }, gc = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function wc(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = gc[e]) ? !!t[e] : false;
  }
  function no() {
    return wc;
  }
  var kc = P({}, Jn, { key: function(e) {
    if (e.key) {
      var t = vc[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Mr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? yc[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: no, charCode: function(e) {
    return e.type === "keypress" ? Mr(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Mr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), Sc = Xe(kc), xc = P({}, Fr, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), vi = Xe(xc), Nc = P({}, Jn, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: no }), Ec = Xe(Nc), Cc = P({}, dn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), _c = Xe(Cc), Tc = P({}, Fr, { deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  }, deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  }, deltaZ: 0, deltaMode: 0 }), Pc = Xe(Tc), Oc = [9, 13, 27, 32], ro = $ && "CompositionEvent" in window, Gn = null;
  $ && "documentMode" in document && (Gn = document.documentMode);
  var jc = $ && "TextEvent" in window && !Gn, yi = $ && (!ro || Gn && 8 < Gn && 11 >= Gn), gi = " ", wi = false;
  function ki(e, t) {
    switch (e) {
      case "keyup":
        return Oc.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return true;
      default:
        return false;
    }
  }
  function Si(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var pn = false;
  function zc(e, t) {
    switch (e) {
      case "compositionend":
        return Si(t);
      case "keypress":
        return t.which !== 32 ? null : (wi = true, gi);
      case "textInput":
        return e = t.data, e === gi && wi ? null : e;
      default:
        return null;
    }
  }
  function Lc(e, t) {
    if (pn) return e === "compositionend" || !ro && ki(e, t) ? (e = di(), Rr = Zl = Rt = null, pn = false, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return yi && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Rc = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
  function xi(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Rc[e.type] : t === "textarea";
  }
  function Ni(e, t, n, r) {
    Wu(r), t = Br(t, "onChange"), 0 < t.length && (n = new ql("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var Yn = null, Xn = null;
  function Mc(e) {
    Bi(e, 0);
  }
  function Ir(e) {
    var t = gn(e);
    if (zu(t)) return e;
  }
  function Dc(e, t) {
    if (e === "change") return t;
  }
  var Ei = false;
  if ($) {
    var lo;
    if ($) {
      var oo = "oninput" in document;
      if (!oo) {
        var Ci = document.createElement("div");
        Ci.setAttribute("oninput", "return;"), oo = typeof Ci.oninput == "function";
      }
      lo = oo;
    } else lo = false;
    Ei = lo && (!document.documentMode || 9 < document.documentMode);
  }
  function _i() {
    Yn && (Yn.detachEvent("onpropertychange", Ti), Xn = Yn = null);
  }
  function Ti(e) {
    if (e.propertyName === "value" && Ir(Xn)) {
      var t = [];
      Ni(t, Xn, e, Ul(e)), Ku(Mc, t);
    }
  }
  function Fc(e, t, n) {
    e === "focusin" ? (_i(), Yn = t, Xn = n, Yn.attachEvent("onpropertychange", Ti)) : e === "focusout" && _i();
  }
  function Ic(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Ir(Xn);
  }
  function Uc(e, t) {
    if (e === "click") return Ir(t);
  }
  function Ac(e, t) {
    if (e === "input" || e === "change") return Ir(t);
  }
  function Vc(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var st = typeof Object.is == "function" ? Object.is : Vc;
  function Zn(e, t) {
    if (st(e, t)) return true;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return false;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return false;
    for (r = 0; r < n.length; r++) {
      var l = n[r];
      if (!W.call(t, l) || !st(e[l], t[l])) return false;
    }
    return true;
  }
  function Pi(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Oi(e, t) {
    var n = Pi(e);
    e = 0;
    for (var r; n; ) {
      if (n.nodeType === 3) {
        if (r = e + n.textContent.length, e <= t && r >= t) return { node: n, offset: t - e };
        e = r;
      }
      e: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = Pi(n);
    }
  }
  function ji(e, t) {
    return e && t ? e === t ? true : e && e.nodeType === 3 ? false : t && t.nodeType === 3 ? ji(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : false : false;
  }
  function zi() {
    for (var e = window, t = kr(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = false;
      }
      if (n) e = t.contentWindow;
      else break;
      t = kr(e.document);
    }
    return t;
  }
  function uo(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function Bc(e) {
    var t = zi(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && ji(n.ownerDocument.documentElement, n)) {
      if (r !== null && uo(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, o = Math.min(r.start, l);
          r = r.end === void 0 ? o : Math.min(r.end, l), !e.extend && o > r && (l = r, r = o, o = l), l = Oi(n, o);
          var u = Oi(n, r);
          l && u && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== u.node || e.focusOffset !== u.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), o > r ? (e.addRange(t), e.extend(u.node, u.offset)) : (t.setEnd(u.node, u.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var Hc = $ && "documentMode" in document && 11 >= document.documentMode, mn = null, io = null, qn = null, so = false;
  function Li(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    so || mn == null || mn !== kr(r) || (r = mn, "selectionStart" in r && uo(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), qn && Zn(qn, r) || (qn = r, r = Br(io, "onSelect"), 0 < r.length && (t = new ql("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = mn)));
  }
  function Ur(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var hn = { animationend: Ur("Animation", "AnimationEnd"), animationiteration: Ur("Animation", "AnimationIteration"), animationstart: Ur("Animation", "AnimationStart"), transitionend: Ur("Transition", "TransitionEnd") }, ao = {}, Ri = {};
  $ && (Ri = document.createElement("div").style, "AnimationEvent" in window || (delete hn.animationend.animation, delete hn.animationiteration.animation, delete hn.animationstart.animation), "TransitionEvent" in window || delete hn.transitionend.transition);
  function Ar(e) {
    if (ao[e]) return ao[e];
    if (!hn[e]) return e;
    var t = hn[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in Ri) return ao[e] = t[n];
    return e;
  }
  var Mi = Ar("animationend"), Di = Ar("animationiteration"), Fi = Ar("animationstart"), Ii = Ar("transitionend"), Ui = /* @__PURE__ */ new Map(), Ai = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Mt(e, t) {
    Ui.set(e, t), L(t, [e]);
  }
  for (var co = 0; co < Ai.length; co++) {
    var fo = Ai[co], Wc = fo.toLowerCase(), Qc = fo[0].toUpperCase() + fo.slice(1);
    Mt(Wc, "on" + Qc);
  }
  Mt(Mi, "onAnimationEnd"), Mt(Di, "onAnimationIteration"), Mt(Fi, "onAnimationStart"), Mt("dblclick", "onDoubleClick"), Mt("focusin", "onFocus"), Mt("focusout", "onBlur"), Mt(Ii, "onTransitionEnd"), I("onMouseEnter", ["mouseout", "mouseover"]), I("onMouseLeave", ["mouseout", "mouseover"]), I("onPointerEnter", ["pointerout", "pointerover"]), I("onPointerLeave", ["pointerout", "pointerover"]), L("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), L("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), L("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), L("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), L("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), L("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var bn = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), $c = new Set("cancel close invalid load scroll toggle".split(" ").concat(bn));
  function Vi(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, Wa(r, t, void 0, e), e.currentTarget = null;
  }
  function Bi(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], l = r.event;
      r = r.listeners;
      e: {
        var o = void 0;
        if (t) for (var u = r.length - 1; 0 <= u; u--) {
          var i = r[u], s = i.instance, m = i.currentTarget;
          if (i = i.listener, s !== o && l.isPropagationStopped()) break e;
          Vi(l, i, m), o = s;
        }
        else for (u = 0; u < r.length; u++) {
          if (i = r[u], s = i.instance, m = i.currentTarget, i = i.listener, s !== o && l.isPropagationStopped()) break e;
          Vi(l, i, m), o = s;
        }
      }
    }
    if (Nr) throw e = Hl, Nr = false, Hl = null, e;
  }
  function le(e, t) {
    var n = t[ko];
    n === void 0 && (n = t[ko] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (Hi(t, e, 2, false), n.add(r));
  }
  function po(e, t, n) {
    var r = 0;
    t && (r |= 4), Hi(n, e, r, t);
  }
  var Vr = "_reactListening" + Math.random().toString(36).slice(2);
  function er(e) {
    if (!e[Vr]) {
      e[Vr] = true, N.forEach(function(n) {
        n !== "selectionchange" && ($c.has(n) || po(n, false, e), po(n, true, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Vr] || (t[Vr] = true, po("selectionchange", false, t));
    }
  }
  function Hi(e, t, n, r) {
    switch (fi(t)) {
      case 1:
        var l = oc;
        break;
      case 4:
        l = uc;
        break;
      default:
        l = Yl;
    }
    n = l.bind(null, t, n, e), l = void 0, !Bl || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = true), r ? l !== void 0 ? e.addEventListener(t, n, { capture: true, passive: l }) : e.addEventListener(t, n, true) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, false);
  }
  function mo(e, t, n, r, l) {
    var o = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null) e: for (; ; ) {
      if (r === null) return;
      var u = r.tag;
      if (u === 3 || u === 4) {
        var i = r.stateNode.containerInfo;
        if (i === l || i.nodeType === 8 && i.parentNode === l) break;
        if (u === 4) for (u = r.return; u !== null; ) {
          var s = u.tag;
          if ((s === 3 || s === 4) && (s = u.stateNode.containerInfo, s === l || s.nodeType === 8 && s.parentNode === l)) return;
          u = u.return;
        }
        for (; i !== null; ) {
          if (u = Yt(i), u === null) return;
          if (s = u.tag, s === 5 || s === 6) {
            r = o = u;
            continue e;
          }
          i = i.parentNode;
        }
      }
      r = r.return;
    }
    Ku(function() {
      var m = o, g = Ul(n), w = [];
      e: {
        var h = Ui.get(e);
        if (h !== void 0) {
          var C = ql, O = e;
          switch (e) {
            case "keypress":
              if (Mr(n) === 0) break e;
            case "keydown":
            case "keyup":
              C = Sc;
              break;
            case "focusin":
              O = "focus", C = to;
              break;
            case "focusout":
              O = "blur", C = to;
              break;
            case "beforeblur":
            case "afterblur":
              C = to;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              C = mi;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              C = ac;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              C = Ec;
              break;
            case Mi:
            case Di:
            case Fi:
              C = dc;
              break;
            case Ii:
              C = _c;
              break;
            case "scroll":
              C = ic;
              break;
            case "wheel":
              C = Pc;
              break;
            case "copy":
            case "cut":
            case "paste":
              C = mc;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              C = vi;
          }
          var j = (t & 4) !== 0, he = !j && e === "scroll", d = j ? h !== null ? h + "Capture" : null : h;
          j = [];
          for (var c = m, p; c !== null; ) {
            p = c;
            var k = p.stateNode;
            if (p.tag === 5 && k !== null && (p = k, d !== null && (k = Fn(c, d), k != null && j.push(tr(c, k, p)))), he) break;
            c = c.return;
          }
          0 < j.length && (h = new C(h, O, null, n, g), w.push({ event: h, listeners: j }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (h = e === "mouseover" || e === "pointerover", C = e === "mouseout" || e === "pointerout", h && n !== Il && (O = n.relatedTarget || n.fromElement) && (Yt(O) || O[St])) break e;
          if ((C || h) && (h = g.window === g ? g : (h = g.ownerDocument) ? h.defaultView || h.parentWindow : window, C ? (O = n.relatedTarget || n.toElement, C = m, O = O ? Yt(O) : null, O !== null && (he = Gt(O), O !== he || O.tag !== 5 && O.tag !== 6) && (O = null)) : (C = null, O = m), C !== O)) {
            if (j = mi, k = "onMouseLeave", d = "onMouseEnter", c = "mouse", (e === "pointerout" || e === "pointerover") && (j = vi, k = "onPointerLeave", d = "onPointerEnter", c = "pointer"), he = C == null ? h : gn(C), p = O == null ? h : gn(O), h = new j(k, c + "leave", C, n, g), h.target = he, h.relatedTarget = p, k = null, Yt(g) === m && (j = new j(d, c + "enter", O, n, g), j.target = p, j.relatedTarget = he, k = j), he = k, C && O) t: {
              for (j = C, d = O, c = 0, p = j; p; p = vn(p)) c++;
              for (p = 0, k = d; k; k = vn(k)) p++;
              for (; 0 < c - p; ) j = vn(j), c--;
              for (; 0 < p - c; ) d = vn(d), p--;
              for (; c--; ) {
                if (j === d || d !== null && j === d.alternate) break t;
                j = vn(j), d = vn(d);
              }
              j = null;
            }
            else j = null;
            C !== null && Wi(w, h, C, j, false), O !== null && he !== null && Wi(w, he, O, j, true);
          }
        }
        e: {
          if (h = m ? gn(m) : window, C = h.nodeName && h.nodeName.toLowerCase(), C === "select" || C === "input" && h.type === "file") var z = Dc;
          else if (xi(h)) if (Ei) z = Ac;
          else {
            z = Ic;
            var R = Fc;
          }
          else (C = h.nodeName) && C.toLowerCase() === "input" && (h.type === "checkbox" || h.type === "radio") && (z = Uc);
          if (z && (z = z(e, m))) {
            Ni(w, z, n, g);
            break e;
          }
          R && R(e, h, m), e === "focusout" && (R = h._wrapperState) && R.controlled && h.type === "number" && Ll(h, "number", h.value);
        }
        switch (R = m ? gn(m) : window, e) {
          case "focusin":
            (xi(R) || R.contentEditable === "true") && (mn = R, io = m, qn = null);
            break;
          case "focusout":
            qn = io = mn = null;
            break;
          case "mousedown":
            so = true;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            so = false, Li(w, n, g);
            break;
          case "selectionchange":
            if (Hc) break;
          case "keydown":
          case "keyup":
            Li(w, n, g);
        }
        var M;
        if (ro) e: {
          switch (e) {
            case "compositionstart":
              var F = "onCompositionStart";
              break e;
            case "compositionend":
              F = "onCompositionEnd";
              break e;
            case "compositionupdate":
              F = "onCompositionUpdate";
              break e;
          }
          F = void 0;
        }
        else pn ? ki(e, n) && (F = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (F = "onCompositionStart");
        F && (yi && n.locale !== "ko" && (pn || F !== "onCompositionStart" ? F === "onCompositionEnd" && pn && (M = di()) : (Rt = g, Zl = "value" in Rt ? Rt.value : Rt.textContent, pn = true)), R = Br(m, F), 0 < R.length && (F = new hi(F, e, null, n, g), w.push({ event: F, listeners: R }), M ? F.data = M : (M = Si(n), M !== null && (F.data = M)))), (M = jc ? zc(e, n) : Lc(e, n)) && (m = Br(m, "onBeforeInput"), 0 < m.length && (g = new hi("onBeforeInput", "beforeinput", null, n, g), w.push({ event: g, listeners: m }), g.data = M));
      }
      Bi(w, t);
    });
  }
  function tr(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Br(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var l = e, o = l.stateNode;
      l.tag === 5 && o !== null && (l = o, o = Fn(e, n), o != null && r.unshift(tr(e, o, l)), o = Fn(e, t), o != null && r.push(tr(e, o, l))), e = e.return;
    }
    return r;
  }
  function vn(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Wi(e, t, n, r, l) {
    for (var o = t._reactName, u = []; n !== null && n !== r; ) {
      var i = n, s = i.alternate, m = i.stateNode;
      if (s !== null && s === r) break;
      i.tag === 5 && m !== null && (i = m, l ? (s = Fn(n, o), s != null && u.unshift(tr(n, s, i))) : l || (s = Fn(n, o), s != null && u.push(tr(n, s, i)))), n = n.return;
    }
    u.length !== 0 && e.push({ event: t, listeners: u });
  }
  var Jc = /\r\n?/g, Kc = /\u0000|\uFFFD/g;
  function Qi(e) {
    return (typeof e == "string" ? e : "" + e).replace(Jc, `
`).replace(Kc, "");
  }
  function Hr(e, t, n) {
    if (t = Qi(t), Qi(e) !== t && n) throw Error(a(425));
  }
  function Wr() {
  }
  var ho = null, vo = null;
  function yo(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var go = typeof setTimeout == "function" ? setTimeout : void 0, Gc = typeof clearTimeout == "function" ? clearTimeout : void 0, $i = typeof Promise == "function" ? Promise : void 0, Yc = typeof queueMicrotask == "function" ? queueMicrotask : typeof $i < "u" ? function(e) {
    return $i.resolve(null).then(e).catch(Xc);
  } : go;
  function Xc(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function wo(e, t) {
    var n = t, r = 0;
    do {
      var l = n.nextSibling;
      if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
        if (r === 0) {
          e.removeChild(l), $n(t);
          return;
        }
        r--;
      } else n !== "$" && n !== "$?" && n !== "$!" || r++;
      n = l;
    } while (n);
    $n(t);
  }
  function Dt(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
        if (t === "/$") return null;
      }
    }
    return e;
  }
  function Ji(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?") {
          if (t === 0) return e;
          t--;
        } else n === "/$" && t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  var yn = Math.random().toString(36).slice(2), yt = "__reactFiber$" + yn, nr = "__reactProps$" + yn, St = "__reactContainer$" + yn, ko = "__reactEvents$" + yn, Zc = "__reactListeners$" + yn, qc = "__reactHandles$" + yn;
  function Yt(e) {
    var t = e[yt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[St] || n[yt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Ji(e); e !== null; ) {
          if (n = e[yt]) return n;
          e = Ji(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function rr(e) {
    return e = e[yt] || e[St], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function gn(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(a(33));
  }
  function Qr(e) {
    return e[nr] || null;
  }
  var So = [], wn = -1;
  function Ft(e) {
    return { current: e };
  }
  function oe(e) {
    0 > wn || (e.current = So[wn], So[wn] = null, wn--);
  }
  function ne(e, t) {
    wn++, So[wn] = e.current, e.current = t;
  }
  var It = {}, Re = Ft(It), We = Ft(false), Xt = It;
  function kn(e, t) {
    var n = e.type.contextTypes;
    if (!n) return It;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var l = {}, o;
    for (o in n) l[o] = t[o];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function Qe(e) {
    return e = e.childContextTypes, e != null;
  }
  function $r() {
    oe(We), oe(Re);
  }
  function Ki(e, t, n) {
    if (Re.current !== It) throw Error(a(168));
    ne(Re, t), ne(We, n);
  }
  function Gi(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var l in r) if (!(l in t)) throw Error(a(108, te(e) || "Unknown", l));
    return P({}, n, r);
  }
  function Jr(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || It, Xt = Re.current, ne(Re, e), ne(We, We.current), true;
  }
  function Yi(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(a(169));
    n ? (e = Gi(e, t, Xt), r.__reactInternalMemoizedMergedChildContext = e, oe(We), oe(Re), ne(Re, e)) : oe(We), ne(We, n);
  }
  var xt = null, Kr = false, xo = false;
  function Xi(e) {
    xt === null ? xt = [e] : xt.push(e);
  }
  function bc(e) {
    Kr = true, Xi(e);
  }
  function Ut() {
    if (!xo && xt !== null) {
      xo = true;
      var e = 0, t = ee;
      try {
        var n = xt;
        for (ee = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(true);
          while (r !== null);
        }
        xt = null, Kr = false;
      } catch (l) {
        throw xt !== null && (xt = xt.slice(e + 1)), qu(Wl, Ut), l;
      } finally {
        ee = t, xo = false;
      }
    }
    return null;
  }
  var Sn = [], xn = 0, Gr = null, Yr = 0, et = [], tt = 0, Zt = null, Nt = 1, Et = "";
  function qt(e, t) {
    Sn[xn++] = Yr, Sn[xn++] = Gr, Gr = e, Yr = t;
  }
  function Zi(e, t, n) {
    et[tt++] = Nt, et[tt++] = Et, et[tt++] = Zt, Zt = e;
    var r = Nt;
    e = Et;
    var l = 32 - it(r) - 1;
    r &= ~(1 << l), n += 1;
    var o = 32 - it(t) + l;
    if (30 < o) {
      var u = l - l % 5;
      o = (r & (1 << u) - 1).toString(32), r >>= u, l -= u, Nt = 1 << 32 - it(t) + l | n << l | r, Et = o + e;
    } else Nt = 1 << o | n << l | r, Et = e;
  }
  function No(e) {
    e.return !== null && (qt(e, 1), Zi(e, 1, 0));
  }
  function Eo(e) {
    for (; e === Gr; ) Gr = Sn[--xn], Sn[xn] = null, Yr = Sn[--xn], Sn[xn] = null;
    for (; e === Zt; ) Zt = et[--tt], et[tt] = null, Et = et[--tt], et[tt] = null, Nt = et[--tt], et[tt] = null;
  }
  var Ze = null, qe = null, se = false, at = null;
  function qi(e, t) {
    var n = ot(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function bi(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Ze = e, qe = Dt(t.firstChild), true) : false;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Ze = e, qe = null, true) : false;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Zt !== null ? { id: Nt, overflow: Et } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = ot(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Ze = e, qe = null, true) : false;
      default:
        return false;
    }
  }
  function Co(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function _o(e) {
    if (se) {
      var t = qe;
      if (t) {
        var n = t;
        if (!bi(e, t)) {
          if (Co(e)) throw Error(a(418));
          t = Dt(n.nextSibling);
          var r = Ze;
          t && bi(e, t) ? qi(r, n) : (e.flags = e.flags & -4097 | 2, se = false, Ze = e);
        }
      } else {
        if (Co(e)) throw Error(a(418));
        e.flags = e.flags & -4097 | 2, se = false, Ze = e;
      }
    }
  }
  function es(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    Ze = e;
  }
  function Xr(e) {
    if (e !== Ze) return false;
    if (!se) return es(e), se = true, false;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !yo(e.type, e.memoizedProps)), t && (t = qe)) {
      if (Co(e)) throw ts(), Error(a(418));
      for (; t; ) qi(e, t), t = Dt(t.nextSibling);
    }
    if (es(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(a(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                qe = Dt(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        qe = null;
      }
    } else qe = Ze ? Dt(e.stateNode.nextSibling) : null;
    return true;
  }
  function ts() {
    for (var e = qe; e; ) e = Dt(e.nextSibling);
  }
  function Nn() {
    qe = Ze = null, se = false;
  }
  function To(e) {
    at === null ? at = [e] : at.push(e);
  }
  var ef = ue.ReactCurrentBatchConfig;
  function lr(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(a(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(a(147, e));
        var l = r, o = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === o ? t.ref : (t = function(u) {
          var i = l.refs;
          u === null ? delete i[o] : i[o] = u;
        }, t._stringRef = o, t);
      }
      if (typeof e != "string") throw Error(a(284));
      if (!n._owner) throw Error(a(290, e));
    }
    return e;
  }
  function Zr(e, t) {
    throw e = Object.prototype.toString.call(t), Error(a(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function ns(e) {
    var t = e._init;
    return t(e._payload);
  }
  function rs(e) {
    function t(d, c) {
      if (e) {
        var p = d.deletions;
        p === null ? (d.deletions = [c], d.flags |= 16) : p.push(c);
      }
    }
    function n(d, c) {
      if (!e) return null;
      for (; c !== null; ) t(d, c), c = c.sibling;
      return null;
    }
    function r(d, c) {
      for (d = /* @__PURE__ */ new Map(); c !== null; ) c.key !== null ? d.set(c.key, c) : d.set(c.index, c), c = c.sibling;
      return d;
    }
    function l(d, c) {
      return d = Jt(d, c), d.index = 0, d.sibling = null, d;
    }
    function o(d, c, p) {
      return d.index = p, e ? (p = d.alternate, p !== null ? (p = p.index, p < c ? (d.flags |= 2, c) : p) : (d.flags |= 2, c)) : (d.flags |= 1048576, c);
    }
    function u(d) {
      return e && d.alternate === null && (d.flags |= 2), d;
    }
    function i(d, c, p, k) {
      return c === null || c.tag !== 6 ? (c = gu(p, d.mode, k), c.return = d, c) : (c = l(c, p), c.return = d, c);
    }
    function s(d, c, p, k) {
      var z = p.type;
      return z === Le ? g(d, c, p.props.children, k, p.key) : c !== null && (c.elementType === z || typeof z == "object" && z !== null && z.$$typeof === He && ns(z) === c.type) ? (k = l(c, p.props), k.ref = lr(d, c, p), k.return = d, k) : (k = Sl(p.type, p.key, p.props, null, d.mode, k), k.ref = lr(d, c, p), k.return = d, k);
    }
    function m(d, c, p, k) {
      return c === null || c.tag !== 4 || c.stateNode.containerInfo !== p.containerInfo || c.stateNode.implementation !== p.implementation ? (c = wu(p, d.mode, k), c.return = d, c) : (c = l(c, p.children || []), c.return = d, c);
    }
    function g(d, c, p, k, z) {
      return c === null || c.tag !== 7 ? (c = un(p, d.mode, k, z), c.return = d, c) : (c = l(c, p), c.return = d, c);
    }
    function w(d, c, p) {
      if (typeof c == "string" && c !== "" || typeof c == "number") return c = gu("" + c, d.mode, p), c.return = d, c;
      if (typeof c == "object" && c !== null) {
        switch (c.$$typeof) {
          case Ve:
            return p = Sl(c.type, c.key, c.props, null, d.mode, p), p.ref = lr(d, null, c), p.return = d, p;
          case Pe:
            return c = wu(c, d.mode, p), c.return = d, c;
          case He:
            var k = c._init;
            return w(d, k(c._payload), p);
        }
        if (Rn(c) || D(c)) return c = un(c, d.mode, p, null), c.return = d, c;
        Zr(d, c);
      }
      return null;
    }
    function h(d, c, p, k) {
      var z = c !== null ? c.key : null;
      if (typeof p == "string" && p !== "" || typeof p == "number") return z !== null ? null : i(d, c, "" + p, k);
      if (typeof p == "object" && p !== null) {
        switch (p.$$typeof) {
          case Ve:
            return p.key === z ? s(d, c, p, k) : null;
          case Pe:
            return p.key === z ? m(d, c, p, k) : null;
          case He:
            return z = p._init, h(d, c, z(p._payload), k);
        }
        if (Rn(p) || D(p)) return z !== null ? null : g(d, c, p, k, null);
        Zr(d, p);
      }
      return null;
    }
    function C(d, c, p, k, z) {
      if (typeof k == "string" && k !== "" || typeof k == "number") return d = d.get(p) || null, i(c, d, "" + k, z);
      if (typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case Ve:
            return d = d.get(k.key === null ? p : k.key) || null, s(c, d, k, z);
          case Pe:
            return d = d.get(k.key === null ? p : k.key) || null, m(c, d, k, z);
          case He:
            var R = k._init;
            return C(d, c, p, R(k._payload), z);
        }
        if (Rn(k) || D(k)) return d = d.get(p) || null, g(c, d, k, z, null);
        Zr(c, k);
      }
      return null;
    }
    function O(d, c, p, k) {
      for (var z = null, R = null, M = c, F = c = 0, Te = null; M !== null && F < p.length; F++) {
        M.index > F ? (Te = M, M = null) : Te = M.sibling;
        var Z = h(d, M, p[F], k);
        if (Z === null) {
          M === null && (M = Te);
          break;
        }
        e && M && Z.alternate === null && t(d, M), c = o(Z, c, F), R === null ? z = Z : R.sibling = Z, R = Z, M = Te;
      }
      if (F === p.length) return n(d, M), se && qt(d, F), z;
      if (M === null) {
        for (; F < p.length; F++) M = w(d, p[F], k), M !== null && (c = o(M, c, F), R === null ? z = M : R.sibling = M, R = M);
        return se && qt(d, F), z;
      }
      for (M = r(d, M); F < p.length; F++) Te = C(M, d, F, p[F], k), Te !== null && (e && Te.alternate !== null && M.delete(Te.key === null ? F : Te.key), c = o(Te, c, F), R === null ? z = Te : R.sibling = Te, R = Te);
      return e && M.forEach(function(Kt) {
        return t(d, Kt);
      }), se && qt(d, F), z;
    }
    function j(d, c, p, k) {
      var z = D(p);
      if (typeof z != "function") throw Error(a(150));
      if (p = z.call(p), p == null) throw Error(a(151));
      for (var R = z = null, M = c, F = c = 0, Te = null, Z = p.next(); M !== null && !Z.done; F++, Z = p.next()) {
        M.index > F ? (Te = M, M = null) : Te = M.sibling;
        var Kt = h(d, M, Z.value, k);
        if (Kt === null) {
          M === null && (M = Te);
          break;
        }
        e && M && Kt.alternate === null && t(d, M), c = o(Kt, c, F), R === null ? z = Kt : R.sibling = Kt, R = Kt, M = Te;
      }
      if (Z.done) return n(d, M), se && qt(d, F), z;
      if (M === null) {
        for (; !Z.done; F++, Z = p.next()) Z = w(d, Z.value, k), Z !== null && (c = o(Z, c, F), R === null ? z = Z : R.sibling = Z, R = Z);
        return se && qt(d, F), z;
      }
      for (M = r(d, M); !Z.done; F++, Z = p.next()) Z = C(M, d, F, Z.value, k), Z !== null && (e && Z.alternate !== null && M.delete(Z.key === null ? F : Z.key), c = o(Z, c, F), R === null ? z = Z : R.sibling = Z, R = Z);
      return e && M.forEach(function(Mf) {
        return t(d, Mf);
      }), se && qt(d, F), z;
    }
    function he(d, c, p, k) {
      if (typeof p == "object" && p !== null && p.type === Le && p.key === null && (p = p.props.children), typeof p == "object" && p !== null) {
        switch (p.$$typeof) {
          case Ve:
            e: {
              for (var z = p.key, R = c; R !== null; ) {
                if (R.key === z) {
                  if (z = p.type, z === Le) {
                    if (R.tag === 7) {
                      n(d, R.sibling), c = l(R, p.props.children), c.return = d, d = c;
                      break e;
                    }
                  } else if (R.elementType === z || typeof z == "object" && z !== null && z.$$typeof === He && ns(z) === R.type) {
                    n(d, R.sibling), c = l(R, p.props), c.ref = lr(d, R, p), c.return = d, d = c;
                    break e;
                  }
                  n(d, R);
                  break;
                } else t(d, R);
                R = R.sibling;
              }
              p.type === Le ? (c = un(p.props.children, d.mode, k, p.key), c.return = d, d = c) : (k = Sl(p.type, p.key, p.props, null, d.mode, k), k.ref = lr(d, c, p), k.return = d, d = k);
            }
            return u(d);
          case Pe:
            e: {
              for (R = p.key; c !== null; ) {
                if (c.key === R) if (c.tag === 4 && c.stateNode.containerInfo === p.containerInfo && c.stateNode.implementation === p.implementation) {
                  n(d, c.sibling), c = l(c, p.children || []), c.return = d, d = c;
                  break e;
                } else {
                  n(d, c);
                  break;
                }
                else t(d, c);
                c = c.sibling;
              }
              c = wu(p, d.mode, k), c.return = d, d = c;
            }
            return u(d);
          case He:
            return R = p._init, he(d, c, R(p._payload), k);
        }
        if (Rn(p)) return O(d, c, p, k);
        if (D(p)) return j(d, c, p, k);
        Zr(d, p);
      }
      return typeof p == "string" && p !== "" || typeof p == "number" ? (p = "" + p, c !== null && c.tag === 6 ? (n(d, c.sibling), c = l(c, p), c.return = d, d = c) : (n(d, c), c = gu(p, d.mode, k), c.return = d, d = c), u(d)) : n(d, c);
    }
    return he;
  }
  var En = rs(true), ls = rs(false), qr = Ft(null), br = null, Cn = null, Po = null;
  function Oo() {
    Po = Cn = br = null;
  }
  function jo(e) {
    var t = qr.current;
    oe(qr), e._currentValue = t;
  }
  function zo(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function _n(e, t) {
    br = e, Po = Cn = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && ($e = true), e.firstContext = null);
  }
  function nt(e) {
    var t = e._currentValue;
    if (Po !== e) if (e = { context: e, memoizedValue: t, next: null }, Cn === null) {
      if (br === null) throw Error(a(308));
      Cn = e, br.dependencies = { lanes: 0, firstContext: e };
    } else Cn = Cn.next = e;
    return t;
  }
  var bt = null;
  function Lo(e) {
    bt === null ? bt = [e] : bt.push(e);
  }
  function os(e, t, n, r) {
    var l = t.interleaved;
    return l === null ? (n.next = n, Lo(t)) : (n.next = l.next, l.next = n), t.interleaved = n, Ct(e, r);
  }
  function Ct(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var At = false;
  function Ro(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function us(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function _t(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Vt(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (K & 2) !== 0) {
      var l = r.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, Ct(e, n);
    }
    return l = r.interleaved, l === null ? (t.next = t, Lo(r)) : (t.next = l.next, l.next = t), r.interleaved = t, Ct(e, n);
  }
  function el(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Jl(e, n);
    }
  }
  function is(e, t) {
    var n = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
      var l = null, o = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var u = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          o === null ? l = o = u : o = o.next = u, n = n.next;
        } while (n !== null);
        o === null ? l = o = t : o = o.next = t;
      } else l = o = t;
      n = { baseState: r.baseState, firstBaseUpdate: l, lastBaseUpdate: o, shared: r.shared, effects: r.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function tl(e, t, n, r) {
    var l = e.updateQueue;
    At = false;
    var o = l.firstBaseUpdate, u = l.lastBaseUpdate, i = l.shared.pending;
    if (i !== null) {
      l.shared.pending = null;
      var s = i, m = s.next;
      s.next = null, u === null ? o = m : u.next = m, u = s;
      var g = e.alternate;
      g !== null && (g = g.updateQueue, i = g.lastBaseUpdate, i !== u && (i === null ? g.firstBaseUpdate = m : i.next = m, g.lastBaseUpdate = s));
    }
    if (o !== null) {
      var w = l.baseState;
      u = 0, g = m = s = null, i = o;
      do {
        var h = i.lane, C = i.eventTime;
        if ((r & h) === h) {
          g !== null && (g = g.next = { eventTime: C, lane: 0, tag: i.tag, payload: i.payload, callback: i.callback, next: null });
          e: {
            var O = e, j = i;
            switch (h = t, C = n, j.tag) {
              case 1:
                if (O = j.payload, typeof O == "function") {
                  w = O.call(C, w, h);
                  break e;
                }
                w = O;
                break e;
              case 3:
                O.flags = O.flags & -65537 | 128;
              case 0:
                if (O = j.payload, h = typeof O == "function" ? O.call(C, w, h) : O, h == null) break e;
                w = P({}, w, h);
                break e;
              case 2:
                At = true;
            }
          }
          i.callback !== null && i.lane !== 0 && (e.flags |= 64, h = l.effects, h === null ? l.effects = [i] : h.push(i));
        } else C = { eventTime: C, lane: h, tag: i.tag, payload: i.payload, callback: i.callback, next: null }, g === null ? (m = g = C, s = w) : g = g.next = C, u |= h;
        if (i = i.next, i === null) {
          if (i = l.shared.pending, i === null) break;
          h = i, i = h.next, h.next = null, l.lastBaseUpdate = h, l.shared.pending = null;
        }
      } while (true);
      if (g === null && (s = w), l.baseState = s, l.firstBaseUpdate = m, l.lastBaseUpdate = g, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          u |= l.lane, l = l.next;
        while (l !== t);
      } else o === null && (l.shared.lanes = 0);
      nn |= u, e.lanes = u, e.memoizedState = w;
    }
  }
  function ss(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], l = r.callback;
      if (l !== null) {
        if (r.callback = null, r = n, typeof l != "function") throw Error(a(191, l));
        l.call(r);
      }
    }
  }
  var or = {}, gt = Ft(or), ur = Ft(or), ir = Ft(or);
  function en(e) {
    if (e === or) throw Error(a(174));
    return e;
  }
  function Mo(e, t) {
    switch (ne(ir, t), ne(ur, e), ne(gt, or), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Ml(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Ml(t, e);
    }
    oe(gt), ne(gt, t);
  }
  function Tn() {
    oe(gt), oe(ur), oe(ir);
  }
  function as(e) {
    en(ir.current);
    var t = en(gt.current), n = Ml(t, e.type);
    t !== n && (ne(ur, e), ne(gt, n));
  }
  function Do(e) {
    ur.current === e && (oe(gt), oe(ur));
  }
  var ae = Ft(0);
  function nl(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!")) return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var Fo = [];
  function Io() {
    for (var e = 0; e < Fo.length; e++) Fo[e]._workInProgressVersionPrimary = null;
    Fo.length = 0;
  }
  var rl = ue.ReactCurrentDispatcher, Uo = ue.ReactCurrentBatchConfig, tn = 0, ce = null, ke = null, Ce = null, ll = false, sr = false, ar = 0, tf = 0;
  function Me() {
    throw Error(a(321));
  }
  function Ao(e, t) {
    if (t === null) return false;
    for (var n = 0; n < t.length && n < e.length; n++) if (!st(e[n], t[n])) return false;
    return true;
  }
  function Vo(e, t, n, r, l, o) {
    if (tn = o, ce = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, rl.current = e === null || e.memoizedState === null ? of : uf, e = n(r, l), sr) {
      o = 0;
      do {
        if (sr = false, ar = 0, 25 <= o) throw Error(a(301));
        o += 1, Ce = ke = null, t.updateQueue = null, rl.current = sf, e = n(r, l);
      } while (sr);
    }
    if (rl.current = il, t = ke !== null && ke.next !== null, tn = 0, Ce = ke = ce = null, ll = false, t) throw Error(a(300));
    return e;
  }
  function Bo() {
    var e = ar !== 0;
    return ar = 0, e;
  }
  function wt() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return Ce === null ? ce.memoizedState = Ce = e : Ce = Ce.next = e, Ce;
  }
  function rt() {
    if (ke === null) {
      var e = ce.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = ke.next;
    var t = Ce === null ? ce.memoizedState : Ce.next;
    if (t !== null) Ce = t, ke = e;
    else {
      if (e === null) throw Error(a(310));
      ke = e, e = { memoizedState: ke.memoizedState, baseState: ke.baseState, baseQueue: ke.baseQueue, queue: ke.queue, next: null }, Ce === null ? ce.memoizedState = Ce = e : Ce = Ce.next = e;
    }
    return Ce;
  }
  function cr(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Ho(e) {
    var t = rt(), n = t.queue;
    if (n === null) throw Error(a(311));
    n.lastRenderedReducer = e;
    var r = ke, l = r.baseQueue, o = n.pending;
    if (o !== null) {
      if (l !== null) {
        var u = l.next;
        l.next = o.next, o.next = u;
      }
      r.baseQueue = l = o, n.pending = null;
    }
    if (l !== null) {
      o = l.next, r = r.baseState;
      var i = u = null, s = null, m = o;
      do {
        var g = m.lane;
        if ((tn & g) === g) s !== null && (s = s.next = { lane: 0, action: m.action, hasEagerState: m.hasEagerState, eagerState: m.eagerState, next: null }), r = m.hasEagerState ? m.eagerState : e(r, m.action);
        else {
          var w = { lane: g, action: m.action, hasEagerState: m.hasEagerState, eagerState: m.eagerState, next: null };
          s === null ? (i = s = w, u = r) : s = s.next = w, ce.lanes |= g, nn |= g;
        }
        m = m.next;
      } while (m !== null && m !== o);
      s === null ? u = r : s.next = i, st(r, t.memoizedState) || ($e = true), t.memoizedState = r, t.baseState = u, t.baseQueue = s, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        o = l.lane, ce.lanes |= o, nn |= o, l = l.next;
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function Wo(e) {
    var t = rt(), n = t.queue;
    if (n === null) throw Error(a(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch, l = n.pending, o = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var u = l = l.next;
      do
        o = e(o, u.action), u = u.next;
      while (u !== l);
      st(o, t.memoizedState) || ($e = true), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
    }
    return [o, r];
  }
  function cs() {
  }
  function fs(e, t) {
    var n = ce, r = rt(), l = t(), o = !st(r.memoizedState, l);
    if (o && (r.memoizedState = l, $e = true), r = r.queue, Qo(ms.bind(null, n, r, e), [e]), r.getSnapshot !== t || o || Ce !== null && Ce.memoizedState.tag & 1) {
      if (n.flags |= 2048, fr(9, ps.bind(null, n, r, l, t), void 0, null), _e === null) throw Error(a(349));
      (tn & 30) !== 0 || ds(n, t, l);
    }
    return l;
  }
  function ds(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = ce.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ce.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function ps(e, t, n, r) {
    t.value = n, t.getSnapshot = r, hs(t) && vs(e);
  }
  function ms(e, t, n) {
    return n(function() {
      hs(t) && vs(e);
    });
  }
  function hs(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !st(e, n);
    } catch {
      return true;
    }
  }
  function vs(e) {
    var t = Ct(e, 1);
    t !== null && pt(t, e, 1, -1);
  }
  function ys(e) {
    var t = wt();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: cr, lastRenderedState: e }, t.queue = e, e = e.dispatch = lf.bind(null, ce, e), [t.memoizedState, e];
  }
  function fr(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = ce.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ce.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function gs() {
    return rt().memoizedState;
  }
  function ol(e, t, n, r) {
    var l = wt();
    ce.flags |= e, l.memoizedState = fr(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function ul(e, t, n, r) {
    var l = rt();
    r = r === void 0 ? null : r;
    var o = void 0;
    if (ke !== null) {
      var u = ke.memoizedState;
      if (o = u.destroy, r !== null && Ao(r, u.deps)) {
        l.memoizedState = fr(t, n, o, r);
        return;
      }
    }
    ce.flags |= e, l.memoizedState = fr(1 | t, n, o, r);
  }
  function ws(e, t) {
    return ol(8390656, 8, e, t);
  }
  function Qo(e, t) {
    return ul(2048, 8, e, t);
  }
  function ks(e, t) {
    return ul(4, 2, e, t);
  }
  function Ss(e, t) {
    return ul(4, 4, e, t);
  }
  function xs(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function Ns(e, t, n) {
    return n = n != null ? n.concat([e]) : null, ul(4, 4, xs.bind(null, t, e), n);
  }
  function $o() {
  }
  function Es(e, t) {
    var n = rt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Ao(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function Cs(e, t) {
    var n = rt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Ao(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function _s(e, t, n) {
    return (tn & 21) === 0 ? (e.baseState && (e.baseState = false, $e = true), e.memoizedState = n) : (st(n, t) || (n = ni(), ce.lanes |= n, nn |= n, e.baseState = true), t);
  }
  function nf(e, t) {
    var n = ee;
    ee = n !== 0 && 4 > n ? n : 4, e(true);
    var r = Uo.transition;
    Uo.transition = {};
    try {
      e(false), t();
    } finally {
      ee = n, Uo.transition = r;
    }
  }
  function Ts() {
    return rt().memoizedState;
  }
  function rf(e, t, n) {
    var r = Qt(e);
    if (n = { lane: r, action: n, hasEagerState: false, eagerState: null, next: null }, Ps(e)) Os(t, n);
    else if (n = os(e, t, n, r), n !== null) {
      var l = Ae();
      pt(n, e, r, l), js(n, t, r);
    }
  }
  function lf(e, t, n) {
    var r = Qt(e), l = { lane: r, action: n, hasEagerState: false, eagerState: null, next: null };
    if (Ps(e)) Os(t, l);
    else {
      var o = e.alternate;
      if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null)) try {
        var u = t.lastRenderedState, i = o(u, n);
        if (l.hasEagerState = true, l.eagerState = i, st(i, u)) {
          var s = t.interleaved;
          s === null ? (l.next = l, Lo(t)) : (l.next = s.next, s.next = l), t.interleaved = l;
          return;
        }
      } catch {
      } finally {
      }
      n = os(e, t, l, r), n !== null && (l = Ae(), pt(n, e, r, l), js(n, t, r));
    }
  }
  function Ps(e) {
    var t = e.alternate;
    return e === ce || t !== null && t === ce;
  }
  function Os(e, t) {
    sr = ll = true;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function js(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Jl(e, n);
    }
  }
  var il = { readContext: nt, useCallback: Me, useContext: Me, useEffect: Me, useImperativeHandle: Me, useInsertionEffect: Me, useLayoutEffect: Me, useMemo: Me, useReducer: Me, useRef: Me, useState: Me, useDebugValue: Me, useDeferredValue: Me, useTransition: Me, useMutableSource: Me, useSyncExternalStore: Me, useId: Me, unstable_isNewReconciler: false }, of = { readContext: nt, useCallback: function(e, t) {
    return wt().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: nt, useEffect: ws, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, ol(4194308, 4, xs.bind(null, t, e), n);
  }, useLayoutEffect: function(e, t) {
    return ol(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return ol(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = wt();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var r = wt();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = rf.bind(null, ce, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = wt();
    return e = { current: e }, t.memoizedState = e;
  }, useState: ys, useDebugValue: $o, useDeferredValue: function(e) {
    return wt().memoizedState = e;
  }, useTransition: function() {
    var e = ys(false), t = e[0];
    return e = nf.bind(null, e[1]), wt().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = ce, l = wt();
    if (se) {
      if (n === void 0) throw Error(a(407));
      n = n();
    } else {
      if (n = t(), _e === null) throw Error(a(349));
      (tn & 30) !== 0 || ds(r, t, n);
    }
    l.memoizedState = n;
    var o = { value: n, getSnapshot: t };
    return l.queue = o, ws(ms.bind(null, r, o, e), [e]), r.flags |= 2048, fr(9, ps.bind(null, r, o, n, t), void 0, null), n;
  }, useId: function() {
    var e = wt(), t = _e.identifierPrefix;
    if (se) {
      var n = Et, r = Nt;
      n = (r & ~(1 << 32 - it(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = ar++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = tf++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: false }, uf = { readContext: nt, useCallback: Es, useContext: nt, useEffect: Qo, useImperativeHandle: Ns, useInsertionEffect: ks, useLayoutEffect: Ss, useMemo: Cs, useReducer: Ho, useRef: gs, useState: function() {
    return Ho(cr);
  }, useDebugValue: $o, useDeferredValue: function(e) {
    var t = rt();
    return _s(t, ke.memoizedState, e);
  }, useTransition: function() {
    var e = Ho(cr)[0], t = rt().memoizedState;
    return [e, t];
  }, useMutableSource: cs, useSyncExternalStore: fs, useId: Ts, unstable_isNewReconciler: false }, sf = { readContext: nt, useCallback: Es, useContext: nt, useEffect: Qo, useImperativeHandle: Ns, useInsertionEffect: ks, useLayoutEffect: Ss, useMemo: Cs, useReducer: Wo, useRef: gs, useState: function() {
    return Wo(cr);
  }, useDebugValue: $o, useDeferredValue: function(e) {
    var t = rt();
    return ke === null ? t.memoizedState = e : _s(t, ke.memoizedState, e);
  }, useTransition: function() {
    var e = Wo(cr)[0], t = rt().memoizedState;
    return [e, t];
  }, useMutableSource: cs, useSyncExternalStore: fs, useId: Ts, unstable_isNewReconciler: false };
  function ct(e, t) {
    if (e && e.defaultProps) {
      t = P({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Jo(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : P({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var sl = { isMounted: function(e) {
    return (e = e._reactInternals) ? Gt(e) === e : false;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = Ae(), l = Qt(e), o = _t(r, l);
    o.payload = t, n != null && (o.callback = n), t = Vt(e, o, l), t !== null && (pt(t, e, l, r), el(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = Ae(), l = Qt(e), o = _t(r, l);
    o.tag = 1, o.payload = t, n != null && (o.callback = n), t = Vt(e, o, l), t !== null && (pt(t, e, l, r), el(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = Ae(), r = Qt(e), l = _t(n, r);
    l.tag = 2, t != null && (l.callback = t), t = Vt(e, l, r), t !== null && (pt(t, e, r, n), el(t, e, r));
  } };
  function zs(e, t, n, r, l, o, u) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, u) : t.prototype && t.prototype.isPureReactComponent ? !Zn(n, r) || !Zn(l, o) : true;
  }
  function Ls(e, t, n) {
    var r = false, l = It, o = t.contextType;
    return typeof o == "object" && o !== null ? o = nt(o) : (l = Qe(t) ? Xt : Re.current, r = t.contextTypes, o = (r = r != null) ? kn(e, l) : It), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = sl, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = o), t;
  }
  function Rs(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && sl.enqueueReplaceState(t, t.state, null);
  }
  function Ko(e, t, n, r) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, Ro(e);
    var o = t.contextType;
    typeof o == "object" && o !== null ? l.context = nt(o) : (o = Qe(t) ? Xt : Re.current, l.context = kn(e, o)), l.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (Jo(e, t, o, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && sl.enqueueReplaceState(l, l.state, null), tl(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function Pn(e, t) {
    try {
      var n = "", r = t;
      do
        n += Y(r), r = r.return;
      while (r);
      var l = n;
    } catch (o) {
      l = `
Error generating stack: ` + o.message + `
` + o.stack;
    }
    return { value: e, source: t, stack: l, digest: null };
  }
  function Go(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function Yo(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var af = typeof WeakMap == "function" ? WeakMap : Map;
  function Ms(e, t, n) {
    n = _t(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      hl || (hl = true, cu = r), Yo(e, t);
    }, n;
  }
  function Ds(e, t, n) {
    n = _t(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var l = t.value;
      n.payload = function() {
        return r(l);
      }, n.callback = function() {
        Yo(e, t);
      };
    }
    var o = e.stateNode;
    return o !== null && typeof o.componentDidCatch == "function" && (n.callback = function() {
      Yo(e, t), typeof r != "function" && (Ht === null ? Ht = /* @__PURE__ */ new Set([this]) : Ht.add(this));
      var u = t.stack;
      this.componentDidCatch(t.value, { componentStack: u !== null ? u : "" });
    }), n;
  }
  function Fs(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new af();
      var l = /* @__PURE__ */ new Set();
      r.set(t, l);
    } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
    l.has(n) || (l.add(n), e = Nf.bind(null, e, t, n), t.then(e, e));
  }
  function Is(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : true), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Us(e, t, n, r, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = _t(-1, 1), t.tag = 2, Vt(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var cf = ue.ReactCurrentOwner, $e = false;
  function Ue(e, t, n, r) {
    t.child = e === null ? ls(t, null, n, r) : En(t, e.child, n, r);
  }
  function As(e, t, n, r, l) {
    n = n.render;
    var o = t.ref;
    return _n(t, l), r = Vo(e, t, n, r, o, l), n = Bo(), e !== null && !$e ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Tt(e, t, l)) : (se && n && No(t), t.flags |= 1, Ue(e, t, r, l), t.child);
  }
  function Vs(e, t, n, r, l) {
    if (e === null) {
      var o = n.type;
      return typeof o == "function" && !yu(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, Bs(e, t, o, r, l)) : (e = Sl(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (o = e.child, (e.lanes & l) === 0) {
      var u = o.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Zn, n(u, r) && e.ref === t.ref) return Tt(e, t, l);
    }
    return t.flags |= 1, e = Jt(o, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Bs(e, t, n, r, l) {
    if (e !== null) {
      var o = e.memoizedProps;
      if (Zn(o, r) && e.ref === t.ref) if ($e = false, t.pendingProps = r = o, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && ($e = true);
      else return t.lanes = e.lanes, Tt(e, t, l);
    }
    return Xo(e, t, n, r, l);
  }
  function Hs(e, t, n) {
    var r = t.pendingProps, l = r.children, o = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, ne(jn, be), be |= n;
    else {
      if ((n & 1073741824) === 0) return e = o !== null ? o.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, ne(jn, be), be |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = o !== null ? o.baseLanes : n, ne(jn, be), be |= r;
    }
    else o !== null ? (r = o.baseLanes | n, t.memoizedState = null) : r = n, ne(jn, be), be |= r;
    return Ue(e, t, l, n), t.child;
  }
  function Ws(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Xo(e, t, n, r, l) {
    var o = Qe(n) ? Xt : Re.current;
    return o = kn(t, o), _n(t, l), n = Vo(e, t, n, r, o, l), r = Bo(), e !== null && !$e ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Tt(e, t, l)) : (se && r && No(t), t.flags |= 1, Ue(e, t, n, l), t.child);
  }
  function Qs(e, t, n, r, l) {
    if (Qe(n)) {
      var o = true;
      Jr(t);
    } else o = false;
    if (_n(t, l), t.stateNode === null) cl(e, t), Ls(t, n, r), Ko(t, n, r, l), r = true;
    else if (e === null) {
      var u = t.stateNode, i = t.memoizedProps;
      u.props = i;
      var s = u.context, m = n.contextType;
      typeof m == "object" && m !== null ? m = nt(m) : (m = Qe(n) ? Xt : Re.current, m = kn(t, m));
      var g = n.getDerivedStateFromProps, w = typeof g == "function" || typeof u.getSnapshotBeforeUpdate == "function";
      w || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (i !== r || s !== m) && Rs(t, u, r, m), At = false;
      var h = t.memoizedState;
      u.state = h, tl(t, r, u, l), s = t.memoizedState, i !== r || h !== s || We.current || At ? (typeof g == "function" && (Jo(t, n, g, r), s = t.memoizedState), (i = At || zs(t, n, i, r, h, s, m)) ? (w || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = s), u.props = r, u.state = s, u.context = m, r = i) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), r = false);
    } else {
      u = t.stateNode, us(e, t), i = t.memoizedProps, m = t.type === t.elementType ? i : ct(t.type, i), u.props = m, w = t.pendingProps, h = u.context, s = n.contextType, typeof s == "object" && s !== null ? s = nt(s) : (s = Qe(n) ? Xt : Re.current, s = kn(t, s));
      var C = n.getDerivedStateFromProps;
      (g = typeof C == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (i !== w || h !== s) && Rs(t, u, r, s), At = false, h = t.memoizedState, u.state = h, tl(t, r, u, l);
      var O = t.memoizedState;
      i !== w || h !== O || We.current || At ? (typeof C == "function" && (Jo(t, n, C, r), O = t.memoizedState), (m = At || zs(t, n, m, r, h, O, s) || false) ? (g || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(r, O, s), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(r, O, s)), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || i === e.memoizedProps && h === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === e.memoizedProps && h === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = O), u.props = r, u.state = O, u.context = s, r = m) : (typeof u.componentDidUpdate != "function" || i === e.memoizedProps && h === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === e.memoizedProps && h === e.memoizedState || (t.flags |= 1024), r = false);
    }
    return Zo(e, t, n, r, o, l);
  }
  function Zo(e, t, n, r, l, o) {
    Ws(e, t);
    var u = (t.flags & 128) !== 0;
    if (!r && !u) return l && Yi(t, n, false), Tt(e, t, o);
    r = t.stateNode, cf.current = t;
    var i = u && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && u ? (t.child = En(t, e.child, null, o), t.child = En(t, null, i, o)) : Ue(e, t, i, o), t.memoizedState = r.state, l && Yi(t, n, true), t.child;
  }
  function $s(e) {
    var t = e.stateNode;
    t.pendingContext ? Ki(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Ki(e, t.context, false), Mo(e, t.containerInfo);
  }
  function Js(e, t, n, r, l) {
    return Nn(), To(l), t.flags |= 256, Ue(e, t, n, r), t.child;
  }
  var qo = { dehydrated: null, treeContext: null, retryLane: 0 };
  function bo(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Ks(e, t, n) {
    var r = t.pendingProps, l = ae.current, o = false, u = (t.flags & 128) !== 0, i;
    if ((i = u) || (i = e !== null && e.memoizedState === null ? false : (l & 2) !== 0), i ? (o = true, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), ne(ae, l & 1), e === null) return _o(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (u = r.children, e = r.fallback, o ? (r = t.mode, o = t.child, u = { mode: "hidden", children: u }, (r & 1) === 0 && o !== null ? (o.childLanes = 0, o.pendingProps = u) : o = xl(u, r, 0, null), e = un(e, r, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = bo(n), t.memoizedState = qo, e) : eu(t, u));
    if (l = e.memoizedState, l !== null && (i = l.dehydrated, i !== null)) return ff(e, t, u, r, i, l, n);
    if (o) {
      o = r.fallback, u = t.mode, l = e.child, i = l.sibling;
      var s = { mode: "hidden", children: r.children };
      return (u & 1) === 0 && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = s, t.deletions = null) : (r = Jt(l, s), r.subtreeFlags = l.subtreeFlags & 14680064), i !== null ? o = Jt(i, o) : (o = un(o, u, n, null), o.flags |= 2), o.return = t, r.return = t, r.sibling = o, t.child = r, r = o, o = t.child, u = e.child.memoizedState, u = u === null ? bo(n) : { baseLanes: u.baseLanes | n, cachePool: null, transitions: u.transitions }, o.memoizedState = u, o.childLanes = e.childLanes & ~n, t.memoizedState = qo, r;
    }
    return o = e.child, e = o.sibling, r = Jt(o, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function eu(e, t) {
    return t = xl({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function al(e, t, n, r) {
    return r !== null && To(r), En(t, e.child, null, n), e = eu(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function ff(e, t, n, r, l, o, u) {
    if (n) return t.flags & 256 ? (t.flags &= -257, r = Go(Error(a(422))), al(e, t, u, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (o = r.fallback, l = t.mode, r = xl({ mode: "visible", children: r.children }, l, 0, null), o = un(o, l, u, null), o.flags |= 2, r.return = t, o.return = t, r.sibling = o, t.child = r, (t.mode & 1) !== 0 && En(t, e.child, null, u), t.child.memoizedState = bo(u), t.memoizedState = qo, o);
    if ((t.mode & 1) === 0) return al(e, t, u, null);
    if (l.data === "$!") {
      if (r = l.nextSibling && l.nextSibling.dataset, r) var i = r.dgst;
      return r = i, o = Error(a(419)), r = Go(o, r, void 0), al(e, t, u, r);
    }
    if (i = (u & e.childLanes) !== 0, $e || i) {
      if (r = _e, r !== null) {
        switch (u & -u) {
          case 4:
            l = 2;
            break;
          case 16:
            l = 8;
            break;
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            l = 32;
            break;
          case 536870912:
            l = 268435456;
            break;
          default:
            l = 0;
        }
        l = (l & (r.suspendedLanes | u)) !== 0 ? 0 : l, l !== 0 && l !== o.retryLane && (o.retryLane = l, Ct(e, l), pt(r, e, l, -1));
      }
      return vu(), r = Go(Error(a(421))), al(e, t, u, r);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Ef.bind(null, e), l._reactRetry = t, null) : (e = o.treeContext, qe = Dt(l.nextSibling), Ze = t, se = true, at = null, e !== null && (et[tt++] = Nt, et[tt++] = Et, et[tt++] = Zt, Nt = e.id, Et = e.overflow, Zt = t), t = eu(t, r.children), t.flags |= 4096, t);
  }
  function Gs(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), zo(e.return, t, n);
  }
  function tu(e, t, n, r, l) {
    var o = e.memoizedState;
    o === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = l);
  }
  function Ys(e, t, n) {
    var r = t.pendingProps, l = r.revealOrder, o = r.tail;
    if (Ue(e, t, r.children, n), r = ae.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Gs(e, n, t);
        else if (e.tag === 19) Gs(e, n, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
      r &= 1;
    }
    if (ne(ae, r), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (l) {
      case "forwards":
        for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && nl(e) === null && (l = n), n = n.sibling;
        n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), tu(t, false, l, n, o);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && nl(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        tu(t, true, n, null, o);
        break;
      case "together":
        tu(t, false, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function cl(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function Tt(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), nn |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(a(153));
    if (t.child !== null) {
      for (e = t.child, n = Jt(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = Jt(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function df(e, t, n) {
    switch (t.tag) {
      case 3:
        $s(t), Nn();
        break;
      case 5:
        as(t);
        break;
      case 1:
        Qe(t.type) && Jr(t);
        break;
      case 4:
        Mo(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, l = t.memoizedProps.value;
        ne(qr, r._currentValue), r._currentValue = l;
        break;
      case 13:
        if (r = t.memoizedState, r !== null) return r.dehydrated !== null ? (ne(ae, ae.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Ks(e, t, n) : (ne(ae, ae.current & 1), e = Tt(e, t, n), e !== null ? e.sibling : null);
        ne(ae, ae.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return Ys(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), ne(ae, ae.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Hs(e, t, n);
    }
    return Tt(e, t, n);
  }
  var Xs, nu, Zs, qs;
  Xs = function(e, t) {
    for (var n = t.child; n !== null; ) {
      if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
      else if (n.tag !== 4 && n.child !== null) {
        n.child.return = n, n = n.child;
        continue;
      }
      if (n === t) break;
      for (; n.sibling === null; ) {
        if (n.return === null || n.return === t) return;
        n = n.return;
      }
      n.sibling.return = n.return, n = n.sibling;
    }
  }, nu = function() {
  }, Zs = function(e, t, n, r) {
    var l = e.memoizedProps;
    if (l !== r) {
      e = t.stateNode, en(gt.current);
      var o = null;
      switch (n) {
        case "input":
          l = jl(e, l), r = jl(e, r), o = [];
          break;
        case "select":
          l = P({}, l, { value: void 0 }), r = P({}, r, { value: void 0 }), o = [];
          break;
        case "textarea":
          l = Rl(e, l), r = Rl(e, r), o = [];
          break;
        default:
          typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Wr);
      }
      Dl(n, r);
      var u;
      n = null;
      for (m in l) if (!r.hasOwnProperty(m) && l.hasOwnProperty(m) && l[m] != null) if (m === "style") {
        var i = l[m];
        for (u in i) i.hasOwnProperty(u) && (n || (n = {}), n[u] = "");
      } else m !== "dangerouslySetInnerHTML" && m !== "children" && m !== "suppressContentEditableWarning" && m !== "suppressHydrationWarning" && m !== "autoFocus" && (_.hasOwnProperty(m) ? o || (o = []) : (o = o || []).push(m, null));
      for (m in r) {
        var s = r[m];
        if (i = l == null ? void 0 : l[m], r.hasOwnProperty(m) && s !== i && (s != null || i != null)) if (m === "style") if (i) {
          for (u in i) !i.hasOwnProperty(u) || s && s.hasOwnProperty(u) || (n || (n = {}), n[u] = "");
          for (u in s) s.hasOwnProperty(u) && i[u] !== s[u] && (n || (n = {}), n[u] = s[u]);
        } else n || (o || (o = []), o.push(m, n)), n = s;
        else m === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, i = i ? i.__html : void 0, s != null && i !== s && (o = o || []).push(m, s)) : m === "children" ? typeof s != "string" && typeof s != "number" || (o = o || []).push(m, "" + s) : m !== "suppressContentEditableWarning" && m !== "suppressHydrationWarning" && (_.hasOwnProperty(m) ? (s != null && m === "onScroll" && le("scroll", e), o || i === s || (o = [])) : (o = o || []).push(m, s));
      }
      n && (o = o || []).push("style", n);
      var m = o;
      (t.updateQueue = m) && (t.flags |= 4);
    }
  }, qs = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function dr(e, t) {
    if (!se) switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null; ) t.alternate !== null && (n = t), t = t.sibling;
        n === null ? e.tail = null : n.sibling = null;
        break;
      case "collapsed":
        n = e.tail;
        for (var r = null; n !== null; ) n.alternate !== null && (r = n), n = n.sibling;
        r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
    }
  }
  function De(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
    if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
    else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t;
  }
  function pf(e, t, n) {
    var r = t.pendingProps;
    switch (Eo(t), t.tag) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return De(t), null;
      case 1:
        return Qe(t.type) && $r(), De(t), null;
      case 3:
        return r = t.stateNode, Tn(), oe(We), oe(Re), Io(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Xr(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, at !== null && (pu(at), at = null))), nu(e, t), De(t), null;
      case 5:
        Do(t);
        var l = en(ir.current);
        if (n = t.type, e !== null && t.stateNode != null) Zs(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(a(166));
            return De(t), null;
          }
          if (e = en(gt.current), Xr(t)) {
            r = t.stateNode, n = t.type;
            var o = t.memoizedProps;
            switch (r[yt] = t, r[nr] = o, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                le("cancel", r), le("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                le("load", r);
                break;
              case "video":
              case "audio":
                for (l = 0; l < bn.length; l++) le(bn[l], r);
                break;
              case "source":
                le("error", r);
                break;
              case "img":
              case "image":
              case "link":
                le("error", r), le("load", r);
                break;
              case "details":
                le("toggle", r);
                break;
              case "input":
                Lu(r, o), le("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!o.multiple }, le("invalid", r);
                break;
              case "textarea":
                Du(r, o), le("invalid", r);
            }
            Dl(n, o), l = null;
            for (var u in o) if (o.hasOwnProperty(u)) {
              var i = o[u];
              u === "children" ? typeof i == "string" ? r.textContent !== i && (o.suppressHydrationWarning !== true && Hr(r.textContent, i, e), l = ["children", i]) : typeof i == "number" && r.textContent !== "" + i && (o.suppressHydrationWarning !== true && Hr(r.textContent, i, e), l = ["children", "" + i]) : _.hasOwnProperty(u) && i != null && u === "onScroll" && le("scroll", r);
            }
            switch (n) {
              case "input":
                wr(r), Mu(r, o, true);
                break;
              case "textarea":
                wr(r), Iu(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof o.onClick == "function" && (r.onclick = Wr);
            }
            r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            u = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Uu(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = u.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = u.createElement(n, { is: r.is }) : (e = u.createElement(n), n === "select" && (u = e, r.multiple ? u.multiple = true : r.size && (u.size = r.size))) : e = u.createElementNS(e, n), e[yt] = t, e[nr] = r, Xs(e, t, false, false), t.stateNode = e;
            e: {
              switch (u = Fl(n, r), n) {
                case "dialog":
                  le("cancel", e), le("close", e), l = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  le("load", e), l = r;
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < bn.length; l++) le(bn[l], e);
                  l = r;
                  break;
                case "source":
                  le("error", e), l = r;
                  break;
                case "img":
                case "image":
                case "link":
                  le("error", e), le("load", e), l = r;
                  break;
                case "details":
                  le("toggle", e), l = r;
                  break;
                case "input":
                  Lu(e, r), l = jl(e, r), le("invalid", e);
                  break;
                case "option":
                  l = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, l = P({}, r, { value: void 0 }), le("invalid", e);
                  break;
                case "textarea":
                  Du(e, r), l = Rl(e, r), le("invalid", e);
                  break;
                default:
                  l = r;
              }
              Dl(n, l), i = l;
              for (o in i) if (i.hasOwnProperty(o)) {
                var s = i[o];
                o === "style" ? Bu(e, s) : o === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, s != null && Au(e, s)) : o === "children" ? typeof s == "string" ? (n !== "textarea" || s !== "") && Mn(e, s) : typeof s == "number" && Mn(e, "" + s) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (_.hasOwnProperty(o) ? s != null && o === "onScroll" && le("scroll", e) : s != null && fe(e, o, s, u));
              }
              switch (n) {
                case "input":
                  wr(e), Mu(e, r, false);
                  break;
                case "textarea":
                  wr(e), Iu(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + b(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, o = r.value, o != null ? sn(e, !!r.multiple, o, false) : r.defaultValue != null && sn(e, !!r.multiple, r.defaultValue, true);
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = Wr);
              }
              switch (n) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  r = !!r.autoFocus;
                  break e;
                case "img":
                  r = true;
                  break e;
                default:
                  r = false;
              }
            }
            r && (t.flags |= 4);
          }
          t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
        }
        return De(t), null;
      case 6:
        if (e && t.stateNode != null) qs(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(a(166));
          if (n = en(ir.current), en(gt.current), Xr(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[yt] = t, (o = r.nodeValue !== n) && (e = Ze, e !== null)) switch (e.tag) {
              case 3:
                Hr(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== true && Hr(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            o && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[yt] = t, t.stateNode = r;
        }
        return De(t), null;
      case 13:
        if (oe(ae), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (se && qe !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) ts(), Nn(), t.flags |= 98560, o = false;
          else if (o = Xr(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!o) throw Error(a(318));
              if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(a(317));
              o[yt] = t;
            } else Nn(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            De(t), o = false;
          } else at !== null && (pu(at), at = null), o = true;
          if (!o) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (ae.current & 1) !== 0 ? Se === 0 && (Se = 3) : vu())), t.updateQueue !== null && (t.flags |= 4), De(t), null);
      case 4:
        return Tn(), nu(e, t), e === null && er(t.stateNode.containerInfo), De(t), null;
      case 10:
        return jo(t.type._context), De(t), null;
      case 17:
        return Qe(t.type) && $r(), De(t), null;
      case 19:
        if (oe(ae), o = t.memoizedState, o === null) return De(t), null;
        if (r = (t.flags & 128) !== 0, u = o.rendering, u === null) if (r) dr(o, false);
        else {
          if (Se !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (u = nl(e), u !== null) {
              for (t.flags |= 128, dr(o, false), r = u.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) o = n, e = r, o.flags &= 14680066, u = o.alternate, u === null ? (o.childLanes = 0, o.lanes = e, o.child = null, o.subtreeFlags = 0, o.memoizedProps = null, o.memoizedState = null, o.updateQueue = null, o.dependencies = null, o.stateNode = null) : (o.childLanes = u.childLanes, o.lanes = u.lanes, o.child = u.child, o.subtreeFlags = 0, o.deletions = null, o.memoizedProps = u.memoizedProps, o.memoizedState = u.memoizedState, o.updateQueue = u.updateQueue, o.type = u.type, e = u.dependencies, o.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return ne(ae, ae.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          o.tail !== null && me() > zn && (t.flags |= 128, r = true, dr(o, false), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = nl(u), e !== null) {
            if (t.flags |= 128, r = true, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), dr(o, true), o.tail === null && o.tailMode === "hidden" && !u.alternate && !se) return De(t), null;
          } else 2 * me() - o.renderingStartTime > zn && n !== 1073741824 && (t.flags |= 128, r = true, dr(o, false), t.lanes = 4194304);
          o.isBackwards ? (u.sibling = t.child, t.child = u) : (n = o.last, n !== null ? n.sibling = u : t.child = u, o.last = u);
        }
        return o.tail !== null ? (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = me(), t.sibling = null, n = ae.current, ne(ae, r ? n & 1 | 2 : n & 1), t) : (De(t), null);
      case 22:
      case 23:
        return hu(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (be & 1073741824) !== 0 && (De(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : De(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(a(156, t.tag));
  }
  function mf(e, t) {
    switch (Eo(t), t.tag) {
      case 1:
        return Qe(t.type) && $r(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Tn(), oe(We), oe(Re), Io(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Do(t), null;
      case 13:
        if (oe(ae), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(a(340));
          Nn();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return oe(ae), null;
      case 4:
        return Tn(), null;
      case 10:
        return jo(t.type._context), null;
      case 22:
      case 23:
        return hu(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var fl = false, Fe = false, hf = typeof WeakSet == "function" ? WeakSet : Set, T = null;
  function On(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      pe(e, t, r);
    }
    else n.current = null;
  }
  function ru(e, t, n) {
    try {
      n();
    } catch (r) {
      pe(e, t, r);
    }
  }
  var bs = false;
  function vf(e, t) {
    if (ho = zr, e = zi(), uo(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var l = r.anchorOffset, o = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, o.nodeType;
          } catch {
            n = null;
            break e;
          }
          var u = 0, i = -1, s = -1, m = 0, g = 0, w = e, h = null;
          t: for (; ; ) {
            for (var C; w !== n || l !== 0 && w.nodeType !== 3 || (i = u + l), w !== o || r !== 0 && w.nodeType !== 3 || (s = u + r), w.nodeType === 3 && (u += w.nodeValue.length), (C = w.firstChild) !== null; ) h = w, w = C;
            for (; ; ) {
              if (w === e) break t;
              if (h === n && ++m === l && (i = u), h === o && ++g === r && (s = u), (C = w.nextSibling) !== null) break;
              w = h, h = w.parentNode;
            }
            w = C;
          }
          n = i === -1 || s === -1 ? null : { start: i, end: s };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (vo = { focusedElem: e, selectionRange: n }, zr = false, T = t; T !== null; ) if (t = T, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, T = e;
    else for (; T !== null; ) {
      t = T;
      try {
        var O = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (O !== null) {
              var j = O.memoizedProps, he = O.memoizedState, d = t.stateNode, c = d.getSnapshotBeforeUpdate(t.elementType === t.type ? j : ct(t.type, j), he);
              d.__reactInternalSnapshotBeforeUpdate = c;
            }
            break;
          case 3:
            var p = t.stateNode.containerInfo;
            p.nodeType === 1 ? p.textContent = "" : p.nodeType === 9 && p.documentElement && p.removeChild(p.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(a(163));
        }
      } catch (k) {
        pe(t, t.return, k);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, T = e;
        break;
      }
      T = t.return;
    }
    return O = bs, bs = false, O;
  }
  function pr(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var l = r = r.next;
      do {
        if ((l.tag & e) === e) {
          var o = l.destroy;
          l.destroy = void 0, o !== void 0 && ru(t, n, o);
        }
        l = l.next;
      } while (l !== r);
    }
  }
  function dl(e, t) {
    if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
      var n = t = t.next;
      do {
        if ((n.tag & e) === e) {
          var r = n.create;
          n.destroy = r();
        }
        n = n.next;
      } while (n !== t);
    }
  }
  function lu(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      switch (e.tag) {
        case 5:
          e = n;
          break;
        default:
          e = n;
      }
      typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function ea(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, ea(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[yt], delete t[nr], delete t[ko], delete t[Zc], delete t[qc])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function ta(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function na(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || ta(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function ou(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Wr));
    else if (r !== 4 && (e = e.child, e !== null)) for (ou(e, t, n), e = e.sibling; e !== null; ) ou(e, t, n), e = e.sibling;
  }
  function uu(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (uu(e, t, n), e = e.sibling; e !== null; ) uu(e, t, n), e = e.sibling;
  }
  var je = null, ft = false;
  function Bt(e, t, n) {
    for (n = n.child; n !== null; ) ra(e, t, n), n = n.sibling;
  }
  function ra(e, t, n) {
    if (vt && typeof vt.onCommitFiberUnmount == "function") try {
      vt.onCommitFiberUnmount(Cr, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        Fe || On(n, t);
      case 6:
        var r = je, l = ft;
        je = null, Bt(e, t, n), je = r, ft = l, je !== null && (ft ? (e = je, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : je.removeChild(n.stateNode));
        break;
      case 18:
        je !== null && (ft ? (e = je, n = n.stateNode, e.nodeType === 8 ? wo(e.parentNode, n) : e.nodeType === 1 && wo(e, n), $n(e)) : wo(je, n.stateNode));
        break;
      case 4:
        r = je, l = ft, je = n.stateNode.containerInfo, ft = true, Bt(e, t, n), je = r, ft = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Fe && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          l = r = r.next;
          do {
            var o = l, u = o.destroy;
            o = o.tag, u !== void 0 && ((o & 2) !== 0 || (o & 4) !== 0) && ru(n, t, u), l = l.next;
          } while (l !== r);
        }
        Bt(e, t, n);
        break;
      case 1:
        if (!Fe && (On(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (i) {
          pe(n, t, i);
        }
        Bt(e, t, n);
        break;
      case 21:
        Bt(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (Fe = (r = Fe) || n.memoizedState !== null, Bt(e, t, n), Fe = r) : Bt(e, t, n);
        break;
      default:
        Bt(e, t, n);
    }
  }
  function la(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new hf()), t.forEach(function(r) {
        var l = Cf.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(l, l));
      });
    }
  }
  function dt(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var l = n[r];
      try {
        var o = e, u = t, i = u;
        e: for (; i !== null; ) {
          switch (i.tag) {
            case 5:
              je = i.stateNode, ft = false;
              break e;
            case 3:
              je = i.stateNode.containerInfo, ft = true;
              break e;
            case 4:
              je = i.stateNode.containerInfo, ft = true;
              break e;
          }
          i = i.return;
        }
        if (je === null) throw Error(a(160));
        ra(o, u, l), je = null, ft = false;
        var s = l.alternate;
        s !== null && (s.return = null), l.return = null;
      } catch (m) {
        pe(l, t, m);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) oa(t, e), t = t.sibling;
  }
  function oa(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (dt(t, e), kt(e), r & 4) {
          try {
            pr(3, e, e.return), dl(3, e);
          } catch (j) {
            pe(e, e.return, j);
          }
          try {
            pr(5, e, e.return);
          } catch (j) {
            pe(e, e.return, j);
          }
        }
        break;
      case 1:
        dt(t, e), kt(e), r & 512 && n !== null && On(n, n.return);
        break;
      case 5:
        if (dt(t, e), kt(e), r & 512 && n !== null && On(n, n.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            Mn(l, "");
          } catch (j) {
            pe(e, e.return, j);
          }
        }
        if (r & 4 && (l = e.stateNode, l != null)) {
          var o = e.memoizedProps, u = n !== null ? n.memoizedProps : o, i = e.type, s = e.updateQueue;
          if (e.updateQueue = null, s !== null) try {
            i === "input" && o.type === "radio" && o.name != null && Ru(l, o), Fl(i, u);
            var m = Fl(i, o);
            for (u = 0; u < s.length; u += 2) {
              var g = s[u], w = s[u + 1];
              g === "style" ? Bu(l, w) : g === "dangerouslySetInnerHTML" ? Au(l, w) : g === "children" ? Mn(l, w) : fe(l, g, w, m);
            }
            switch (i) {
              case "input":
                zl(l, o);
                break;
              case "textarea":
                Fu(l, o);
                break;
              case "select":
                var h = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!o.multiple;
                var C = o.value;
                C != null ? sn(l, !!o.multiple, C, false) : h !== !!o.multiple && (o.defaultValue != null ? sn(l, !!o.multiple, o.defaultValue, true) : sn(l, !!o.multiple, o.multiple ? [] : "", false));
            }
            l[nr] = o;
          } catch (j) {
            pe(e, e.return, j);
          }
        }
        break;
      case 6:
        if (dt(t, e), kt(e), r & 4) {
          if (e.stateNode === null) throw Error(a(162));
          l = e.stateNode, o = e.memoizedProps;
          try {
            l.nodeValue = o;
          } catch (j) {
            pe(e, e.return, j);
          }
        }
        break;
      case 3:
        if (dt(t, e), kt(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          $n(t.containerInfo);
        } catch (j) {
          pe(e, e.return, j);
        }
        break;
      case 4:
        dt(t, e), kt(e);
        break;
      case 13:
        dt(t, e), kt(e), l = e.child, l.flags & 8192 && (o = l.memoizedState !== null, l.stateNode.isHidden = o, !o || l.alternate !== null && l.alternate.memoizedState !== null || (au = me())), r & 4 && la(e);
        break;
      case 22:
        if (g = n !== null && n.memoizedState !== null, e.mode & 1 ? (Fe = (m = Fe) || g, dt(t, e), Fe = m) : dt(t, e), kt(e), r & 8192) {
          if (m = e.memoizedState !== null, (e.stateNode.isHidden = m) && !g && (e.mode & 1) !== 0) for (T = e, g = e.child; g !== null; ) {
            for (w = T = g; T !== null; ) {
              switch (h = T, C = h.child, h.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  pr(4, h, h.return);
                  break;
                case 1:
                  On(h, h.return);
                  var O = h.stateNode;
                  if (typeof O.componentWillUnmount == "function") {
                    r = h, n = h.return;
                    try {
                      t = r, O.props = t.memoizedProps, O.state = t.memoizedState, O.componentWillUnmount();
                    } catch (j) {
                      pe(r, n, j);
                    }
                  }
                  break;
                case 5:
                  On(h, h.return);
                  break;
                case 22:
                  if (h.memoizedState !== null) {
                    sa(w);
                    continue;
                  }
              }
              C !== null ? (C.return = h, T = C) : sa(w);
            }
            g = g.sibling;
          }
          e: for (g = null, w = e; ; ) {
            if (w.tag === 5) {
              if (g === null) {
                g = w;
                try {
                  l = w.stateNode, m ? (o = l.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (i = w.stateNode, s = w.memoizedProps.style, u = s != null && s.hasOwnProperty("display") ? s.display : null, i.style.display = Vu("display", u));
                } catch (j) {
                  pe(e, e.return, j);
                }
              }
            } else if (w.tag === 6) {
              if (g === null) try {
                w.stateNode.nodeValue = m ? "" : w.memoizedProps;
              } catch (j) {
                pe(e, e.return, j);
              }
            } else if ((w.tag !== 22 && w.tag !== 23 || w.memoizedState === null || w === e) && w.child !== null) {
              w.child.return = w, w = w.child;
              continue;
            }
            if (w === e) break e;
            for (; w.sibling === null; ) {
              if (w.return === null || w.return === e) break e;
              g === w && (g = null), w = w.return;
            }
            g === w && (g = null), w.sibling.return = w.return, w = w.sibling;
          }
        }
        break;
      case 19:
        dt(t, e), kt(e), r & 4 && la(e);
        break;
      case 21:
        break;
      default:
        dt(t, e), kt(e);
    }
  }
  function kt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (ta(n)) {
              var r = n;
              break e;
            }
            n = n.return;
          }
          throw Error(a(160));
        }
        switch (r.tag) {
          case 5:
            var l = r.stateNode;
            r.flags & 32 && (Mn(l, ""), r.flags &= -33);
            var o = na(e);
            uu(e, o, l);
            break;
          case 3:
          case 4:
            var u = r.stateNode.containerInfo, i = na(e);
            ou(e, i, u);
            break;
          default:
            throw Error(a(161));
        }
      } catch (s) {
        pe(e, e.return, s);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function yf(e, t, n) {
    T = e, ua(e);
  }
  function ua(e, t, n) {
    for (var r = (e.mode & 1) !== 0; T !== null; ) {
      var l = T, o = l.child;
      if (l.tag === 22 && r) {
        var u = l.memoizedState !== null || fl;
        if (!u) {
          var i = l.alternate, s = i !== null && i.memoizedState !== null || Fe;
          i = fl;
          var m = Fe;
          if (fl = u, (Fe = s) && !m) for (T = l; T !== null; ) u = T, s = u.child, u.tag === 22 && u.memoizedState !== null ? aa(l) : s !== null ? (s.return = u, T = s) : aa(l);
          for (; o !== null; ) T = o, ua(o), o = o.sibling;
          T = l, fl = i, Fe = m;
        }
        ia(e);
      } else (l.subtreeFlags & 8772) !== 0 && o !== null ? (o.return = l, T = o) : ia(e);
    }
  }
  function ia(e) {
    for (; T !== null; ) {
      var t = T;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              Fe || dl(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !Fe) if (n === null) r.componentDidMount();
              else {
                var l = t.elementType === t.type ? n.memoizedProps : ct(t.type, n.memoizedProps);
                r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var o = t.updateQueue;
              o !== null && ss(t, o, r);
              break;
            case 3:
              var u = t.updateQueue;
              if (u !== null) {
                if (n = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    n = t.child.stateNode;
                    break;
                  case 1:
                    n = t.child.stateNode;
                }
                ss(t, u, n);
              }
              break;
            case 5:
              var i = t.stateNode;
              if (n === null && t.flags & 4) {
                n = i;
                var s = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    s.autoFocus && n.focus();
                    break;
                  case "img":
                    s.src && (n.src = s.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (t.memoizedState === null) {
                var m = t.alternate;
                if (m !== null) {
                  var g = m.memoizedState;
                  if (g !== null) {
                    var w = g.dehydrated;
                    w !== null && $n(w);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(a(163));
          }
          Fe || t.flags & 512 && lu(t);
        } catch (h) {
          pe(t, t.return, h);
        }
      }
      if (t === e) {
        T = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, T = n;
        break;
      }
      T = t.return;
    }
  }
  function sa(e) {
    for (; T !== null; ) {
      var t = T;
      if (t === e) {
        T = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, T = n;
        break;
      }
      T = t.return;
    }
  }
  function aa(e) {
    for (; T !== null; ) {
      var t = T;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              dl(4, t);
            } catch (s) {
              pe(t, n, s);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var l = t.return;
              try {
                r.componentDidMount();
              } catch (s) {
                pe(t, l, s);
              }
            }
            var o = t.return;
            try {
              lu(t);
            } catch (s) {
              pe(t, o, s);
            }
            break;
          case 5:
            var u = t.return;
            try {
              lu(t);
            } catch (s) {
              pe(t, u, s);
            }
        }
      } catch (s) {
        pe(t, t.return, s);
      }
      if (t === e) {
        T = null;
        break;
      }
      var i = t.sibling;
      if (i !== null) {
        i.return = t.return, T = i;
        break;
      }
      T = t.return;
    }
  }
  var gf = Math.ceil, pl = ue.ReactCurrentDispatcher, iu = ue.ReactCurrentOwner, lt = ue.ReactCurrentBatchConfig, K = 0, _e = null, ge = null, ze = 0, be = 0, jn = Ft(0), Se = 0, mr = null, nn = 0, ml = 0, su = 0, hr = null, Je = null, au = 0, zn = 1 / 0, Pt = null, hl = false, cu = null, Ht = null, vl = false, Wt = null, yl = 0, vr = 0, fu = null, gl = -1, wl = 0;
  function Ae() {
    return (K & 6) !== 0 ? me() : gl !== -1 ? gl : gl = me();
  }
  function Qt(e) {
    return (e.mode & 1) === 0 ? 1 : (K & 2) !== 0 && ze !== 0 ? ze & -ze : ef.transition !== null ? (wl === 0 && (wl = ni()), wl) : (e = ee, e !== 0 || (e = window.event, e = e === void 0 ? 16 : fi(e.type)), e);
  }
  function pt(e, t, n, r) {
    if (50 < vr) throw vr = 0, fu = null, Error(a(185));
    Vn(e, n, r), ((K & 2) === 0 || e !== _e) && (e === _e && ((K & 2) === 0 && (ml |= n), Se === 4 && $t(e, ze)), Ke(e, r), n === 1 && K === 0 && (t.mode & 1) === 0 && (zn = me() + 500, Kr && Ut()));
  }
  function Ke(e, t) {
    var n = e.callbackNode;
    ec(e, t);
    var r = Pr(e, e === _e ? ze : 0);
    if (r === 0) n !== null && bu(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && bu(n), t === 1) e.tag === 0 ? bc(fa.bind(null, e)) : Xi(fa.bind(null, e)), Yc(function() {
        (K & 6) === 0 && Ut();
      }), n = null;
      else {
        switch (ri(r)) {
          case 1:
            n = Wl;
            break;
          case 4:
            n = ei;
            break;
          case 16:
            n = Er;
            break;
          case 536870912:
            n = ti;
            break;
          default:
            n = Er;
        }
        n = wa(n, ca.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function ca(e, t) {
    if (gl = -1, wl = 0, (K & 6) !== 0) throw Error(a(327));
    var n = e.callbackNode;
    if (Ln() && e.callbackNode !== n) return null;
    var r = Pr(e, e === _e ? ze : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = kl(e, r);
    else {
      t = r;
      var l = K;
      K |= 2;
      var o = pa();
      (_e !== e || ze !== t) && (Pt = null, zn = me() + 500, ln(e, t));
      do
        try {
          Sf();
          break;
        } catch (i) {
          da(e, i);
        }
      while (true);
      Oo(), pl.current = o, K = l, ge !== null ? t = 0 : (_e = null, ze = 0, t = Se);
    }
    if (t !== 0) {
      if (t === 2 && (l = Ql(e), l !== 0 && (r = l, t = du(e, l))), t === 1) throw n = mr, ln(e, 0), $t(e, r), Ke(e, me()), n;
      if (t === 6) $t(e, r);
      else {
        if (l = e.current.alternate, (r & 30) === 0 && !wf(l) && (t = kl(e, r), t === 2 && (o = Ql(e), o !== 0 && (r = o, t = du(e, o))), t === 1)) throw n = mr, ln(e, 0), $t(e, r), Ke(e, me()), n;
        switch (e.finishedWork = l, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(a(345));
          case 2:
            on(e, Je, Pt);
            break;
          case 3:
            if ($t(e, r), (r & 130023424) === r && (t = au + 500 - me(), 10 < t)) {
              if (Pr(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & r) !== r) {
                Ae(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = go(on.bind(null, e, Je, Pt), t);
              break;
            }
            on(e, Je, Pt);
            break;
          case 4:
            if ($t(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, l = -1; 0 < r; ) {
              var u = 31 - it(r);
              o = 1 << u, u = t[u], u > l && (l = u), r &= ~o;
            }
            if (r = l, r = me() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * gf(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = go(on.bind(null, e, Je, Pt), r);
              break;
            }
            on(e, Je, Pt);
            break;
          case 5:
            on(e, Je, Pt);
            break;
          default:
            throw Error(a(329));
        }
      }
    }
    return Ke(e, me()), e.callbackNode === n ? ca.bind(null, e) : null;
  }
  function du(e, t) {
    var n = hr;
    return e.current.memoizedState.isDehydrated && (ln(e, t).flags |= 256), e = kl(e, t), e !== 2 && (t = Je, Je = n, t !== null && pu(t)), e;
  }
  function pu(e) {
    Je === null ? Je = e : Je.push.apply(Je, e);
  }
  function wf(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
          var l = n[r], o = l.getSnapshot;
          l = l.value;
          try {
            if (!st(o(), l)) return false;
          } catch {
            return false;
          }
        }
      }
      if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return true;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return true;
  }
  function $t(e, t) {
    for (t &= ~su, t &= ~ml, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - it(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function fa(e) {
    if ((K & 6) !== 0) throw Error(a(327));
    Ln();
    var t = Pr(e, 0);
    if ((t & 1) === 0) return Ke(e, me()), null;
    var n = kl(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = Ql(e);
      r !== 0 && (t = r, n = du(e, r));
    }
    if (n === 1) throw n = mr, ln(e, 0), $t(e, t), Ke(e, me()), n;
    if (n === 6) throw Error(a(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, on(e, Je, Pt), Ke(e, me()), null;
  }
  function mu(e, t) {
    var n = K;
    K |= 1;
    try {
      return e(t);
    } finally {
      K = n, K === 0 && (zn = me() + 500, Kr && Ut());
    }
  }
  function rn(e) {
    Wt !== null && Wt.tag === 0 && (K & 6) === 0 && Ln();
    var t = K;
    K |= 1;
    var n = lt.transition, r = ee;
    try {
      if (lt.transition = null, ee = 1, e) return e();
    } finally {
      ee = r, lt.transition = n, K = t, (K & 6) === 0 && Ut();
    }
  }
  function hu() {
    be = jn.current, oe(jn);
  }
  function ln(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, Gc(n)), ge !== null) for (n = ge.return; n !== null; ) {
      var r = n;
      switch (Eo(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && $r();
          break;
        case 3:
          Tn(), oe(We), oe(Re), Io();
          break;
        case 5:
          Do(r);
          break;
        case 4:
          Tn();
          break;
        case 13:
          oe(ae);
          break;
        case 19:
          oe(ae);
          break;
        case 10:
          jo(r.type._context);
          break;
        case 22:
        case 23:
          hu();
      }
      n = n.return;
    }
    if (_e = e, ge = e = Jt(e.current, null), ze = be = t, Se = 0, mr = null, su = ml = nn = 0, Je = hr = null, bt !== null) {
      for (t = 0; t < bt.length; t++) if (n = bt[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var l = r.next, o = n.pending;
        if (o !== null) {
          var u = o.next;
          o.next = l, r.next = u;
        }
        n.pending = r;
      }
      bt = null;
    }
    return e;
  }
  function da(e, t) {
    do {
      var n = ge;
      try {
        if (Oo(), rl.current = il, ll) {
          for (var r = ce.memoizedState; r !== null; ) {
            var l = r.queue;
            l !== null && (l.pending = null), r = r.next;
          }
          ll = false;
        }
        if (tn = 0, Ce = ke = ce = null, sr = false, ar = 0, iu.current = null, n === null || n.return === null) {
          Se = 1, mr = t, ge = null;
          break;
        }
        e: {
          var o = e, u = n.return, i = n, s = t;
          if (t = ze, i.flags |= 32768, s !== null && typeof s == "object" && typeof s.then == "function") {
            var m = s, g = i, w = g.tag;
            if ((g.mode & 1) === 0 && (w === 0 || w === 11 || w === 15)) {
              var h = g.alternate;
              h ? (g.updateQueue = h.updateQueue, g.memoizedState = h.memoizedState, g.lanes = h.lanes) : (g.updateQueue = null, g.memoizedState = null);
            }
            var C = Is(u);
            if (C !== null) {
              C.flags &= -257, Us(C, u, i, o, t), C.mode & 1 && Fs(o, m, t), t = C, s = m;
              var O = t.updateQueue;
              if (O === null) {
                var j = /* @__PURE__ */ new Set();
                j.add(s), t.updateQueue = j;
              } else O.add(s);
              break e;
            } else {
              if ((t & 1) === 0) {
                Fs(o, m, t), vu();
                break e;
              }
              s = Error(a(426));
            }
          } else if (se && i.mode & 1) {
            var he = Is(u);
            if (he !== null) {
              (he.flags & 65536) === 0 && (he.flags |= 256), Us(he, u, i, o, t), To(Pn(s, i));
              break e;
            }
          }
          o = s = Pn(s, i), Se !== 4 && (Se = 2), hr === null ? hr = [o] : hr.push(o), o = u;
          do {
            switch (o.tag) {
              case 3:
                o.flags |= 65536, t &= -t, o.lanes |= t;
                var d = Ms(o, s, t);
                is(o, d);
                break e;
              case 1:
                i = s;
                var c = o.type, p = o.stateNode;
                if ((o.flags & 128) === 0 && (typeof c.getDerivedStateFromError == "function" || p !== null && typeof p.componentDidCatch == "function" && (Ht === null || !Ht.has(p)))) {
                  o.flags |= 65536, t &= -t, o.lanes |= t;
                  var k = Ds(o, i, t);
                  is(o, k);
                  break e;
                }
            }
            o = o.return;
          } while (o !== null);
        }
        ha(n);
      } catch (z) {
        t = z, ge === n && n !== null && (ge = n = n.return);
        continue;
      }
      break;
    } while (true);
  }
  function pa() {
    var e = pl.current;
    return pl.current = il, e === null ? il : e;
  }
  function vu() {
    (Se === 0 || Se === 3 || Se === 2) && (Se = 4), _e === null || (nn & 268435455) === 0 && (ml & 268435455) === 0 || $t(_e, ze);
  }
  function kl(e, t) {
    var n = K;
    K |= 2;
    var r = pa();
    (_e !== e || ze !== t) && (Pt = null, ln(e, t));
    do
      try {
        kf();
        break;
      } catch (l) {
        da(e, l);
      }
    while (true);
    if (Oo(), K = n, pl.current = r, ge !== null) throw Error(a(261));
    return _e = null, ze = 0, Se;
  }
  function kf() {
    for (; ge !== null; ) ma(ge);
  }
  function Sf() {
    for (; ge !== null && !$a(); ) ma(ge);
  }
  function ma(e) {
    var t = ga(e.alternate, e, be);
    e.memoizedProps = e.pendingProps, t === null ? ha(e) : ge = t, iu.current = null;
  }
  function ha(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = pf(n, t, be), n !== null) {
          ge = n;
          return;
        }
      } else {
        if (n = mf(n, t), n !== null) {
          n.flags &= 32767, ge = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          Se = 6, ge = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        ge = t;
        return;
      }
      ge = t = e;
    } while (t !== null);
    Se === 0 && (Se = 5);
  }
  function on(e, t, n) {
    var r = ee, l = lt.transition;
    try {
      lt.transition = null, ee = 1, xf(e, t, n, r);
    } finally {
      lt.transition = l, ee = r;
    }
    return null;
  }
  function xf(e, t, n, r) {
    do
      Ln();
    while (Wt !== null);
    if ((K & 6) !== 0) throw Error(a(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(a(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var o = n.lanes | n.childLanes;
    if (tc(e, o), e === _e && (ge = _e = null, ze = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || vl || (vl = true, wa(Er, function() {
      return Ln(), null;
    })), o = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || o) {
      o = lt.transition, lt.transition = null;
      var u = ee;
      ee = 1;
      var i = K;
      K |= 4, iu.current = null, vf(e, n), oa(n, e), Bc(vo), zr = !!ho, vo = ho = null, e.current = n, yf(n), Ja(), K = i, ee = u, lt.transition = o;
    } else e.current = n;
    if (vl && (vl = false, Wt = e, yl = l), o = e.pendingLanes, o === 0 && (Ht = null), Ya(n.stateNode), Ke(e, me()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
    if (hl) throw hl = false, e = cu, cu = null, e;
    return (yl & 1) !== 0 && e.tag !== 0 && Ln(), o = e.pendingLanes, (o & 1) !== 0 ? e === fu ? vr++ : (vr = 0, fu = e) : vr = 0, Ut(), null;
  }
  function Ln() {
    if (Wt !== null) {
      var e = ri(yl), t = lt.transition, n = ee;
      try {
        if (lt.transition = null, ee = 16 > e ? 16 : e, Wt === null) var r = false;
        else {
          if (e = Wt, Wt = null, yl = 0, (K & 6) !== 0) throw Error(a(331));
          var l = K;
          for (K |= 4, T = e.current; T !== null; ) {
            var o = T, u = o.child;
            if ((T.flags & 16) !== 0) {
              var i = o.deletions;
              if (i !== null) {
                for (var s = 0; s < i.length; s++) {
                  var m = i[s];
                  for (T = m; T !== null; ) {
                    var g = T;
                    switch (g.tag) {
                      case 0:
                      case 11:
                      case 15:
                        pr(8, g, o);
                    }
                    var w = g.child;
                    if (w !== null) w.return = g, T = w;
                    else for (; T !== null; ) {
                      g = T;
                      var h = g.sibling, C = g.return;
                      if (ea(g), g === m) {
                        T = null;
                        break;
                      }
                      if (h !== null) {
                        h.return = C, T = h;
                        break;
                      }
                      T = C;
                    }
                  }
                }
                var O = o.alternate;
                if (O !== null) {
                  var j = O.child;
                  if (j !== null) {
                    O.child = null;
                    do {
                      var he = j.sibling;
                      j.sibling = null, j = he;
                    } while (j !== null);
                  }
                }
                T = o;
              }
            }
            if ((o.subtreeFlags & 2064) !== 0 && u !== null) u.return = o, T = u;
            else e: for (; T !== null; ) {
              if (o = T, (o.flags & 2048) !== 0) switch (o.tag) {
                case 0:
                case 11:
                case 15:
                  pr(9, o, o.return);
              }
              var d = o.sibling;
              if (d !== null) {
                d.return = o.return, T = d;
                break e;
              }
              T = o.return;
            }
          }
          var c = e.current;
          for (T = c; T !== null; ) {
            u = T;
            var p = u.child;
            if ((u.subtreeFlags & 2064) !== 0 && p !== null) p.return = u, T = p;
            else e: for (u = c; T !== null; ) {
              if (i = T, (i.flags & 2048) !== 0) try {
                switch (i.tag) {
                  case 0:
                  case 11:
                  case 15:
                    dl(9, i);
                }
              } catch (z) {
                pe(i, i.return, z);
              }
              if (i === u) {
                T = null;
                break e;
              }
              var k = i.sibling;
              if (k !== null) {
                k.return = i.return, T = k;
                break e;
              }
              T = i.return;
            }
          }
          if (K = l, Ut(), vt && typeof vt.onPostCommitFiberRoot == "function") try {
            vt.onPostCommitFiberRoot(Cr, e);
          } catch {
          }
          r = true;
        }
        return r;
      } finally {
        ee = n, lt.transition = t;
      }
    }
    return false;
  }
  function va(e, t, n) {
    t = Pn(n, t), t = Ms(e, t, 1), e = Vt(e, t, 1), t = Ae(), e !== null && (Vn(e, 1, t), Ke(e, t));
  }
  function pe(e, t, n) {
    if (e.tag === 3) va(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        va(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Ht === null || !Ht.has(r))) {
          e = Pn(n, e), e = Ds(t, e, 1), t = Vt(t, e, 1), e = Ae(), t !== null && (Vn(t, 1, e), Ke(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Nf(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = Ae(), e.pingedLanes |= e.suspendedLanes & n, _e === e && (ze & n) === n && (Se === 4 || Se === 3 && (ze & 130023424) === ze && 500 > me() - au ? ln(e, 0) : su |= n), Ke(e, t);
  }
  function ya(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = Tr, Tr <<= 1, (Tr & 130023424) === 0 && (Tr = 4194304)));
    var n = Ae();
    e = Ct(e, t), e !== null && (Vn(e, t, n), Ke(e, n));
  }
  function Ef(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), ya(e, n);
  }
  function Cf(e, t) {
    var n = 0;
    switch (e.tag) {
      case 13:
        var r = e.stateNode, l = e.memoizedState;
        l !== null && (n = l.retryLane);
        break;
      case 19:
        r = e.stateNode;
        break;
      default:
        throw Error(a(314));
    }
    r !== null && r.delete(t), ya(e, n);
  }
  var ga;
  ga = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || We.current) $e = true;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return $e = false, df(e, t, n);
      $e = (e.flags & 131072) !== 0;
    }
    else $e = false, se && (t.flags & 1048576) !== 0 && Zi(t, Yr, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        cl(e, t), e = t.pendingProps;
        var l = kn(t, Re.current);
        _n(t, n), l = Vo(null, t, r, e, l, n);
        var o = Bo();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Qe(r) ? (o = true, Jr(t)) : o = false, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, Ro(t), l.updater = sl, t.stateNode = l, l._reactInternals = t, Ko(t, r, e, n), t = Zo(null, t, r, true, o, n)) : (t.tag = 0, se && o && No(t), Ue(null, t, l, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (cl(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = Tf(r), e = ct(r, e), l) {
            case 0:
              t = Xo(null, t, r, e, n);
              break e;
            case 1:
              t = Qs(null, t, r, e, n);
              break e;
            case 11:
              t = As(null, t, r, e, n);
              break e;
            case 14:
              t = Vs(null, t, r, ct(r.type, e), n);
              break e;
          }
          throw Error(a(306, r, ""));
        }
        return t;
      case 0:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : ct(r, l), Xo(e, t, r, l, n);
      case 1:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : ct(r, l), Qs(e, t, r, l, n);
      case 3:
        e: {
          if ($s(t), e === null) throw Error(a(387));
          r = t.pendingProps, o = t.memoizedState, l = o.element, us(e, t), tl(t, r, null, n);
          var u = t.memoizedState;
          if (r = u.element, o.isDehydrated) if (o = { element: r, isDehydrated: false, cache: u.cache, pendingSuspenseBoundaries: u.pendingSuspenseBoundaries, transitions: u.transitions }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
            l = Pn(Error(a(423)), t), t = Js(e, t, r, n, l);
            break e;
          } else if (r !== l) {
            l = Pn(Error(a(424)), t), t = Js(e, t, r, n, l);
            break e;
          } else for (qe = Dt(t.stateNode.containerInfo.firstChild), Ze = t, se = true, at = null, n = ls(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (Nn(), r === l) {
              t = Tt(e, t, n);
              break e;
            }
            Ue(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return as(t), e === null && _o(t), r = t.type, l = t.pendingProps, o = e !== null ? e.memoizedProps : null, u = l.children, yo(r, l) ? u = null : o !== null && yo(r, o) && (t.flags |= 32), Ws(e, t), Ue(e, t, u, n), t.child;
      case 6:
        return e === null && _o(t), null;
      case 13:
        return Ks(e, t, n);
      case 4:
        return Mo(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = En(t, null, r, n) : Ue(e, t, r, n), t.child;
      case 11:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : ct(r, l), As(e, t, r, l, n);
      case 7:
        return Ue(e, t, t.pendingProps, n), t.child;
      case 8:
        return Ue(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return Ue(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, l = t.pendingProps, o = t.memoizedProps, u = l.value, ne(qr, r._currentValue), r._currentValue = u, o !== null) if (st(o.value, u)) {
            if (o.children === l.children && !We.current) {
              t = Tt(e, t, n);
              break e;
            }
          } else for (o = t.child, o !== null && (o.return = t); o !== null; ) {
            var i = o.dependencies;
            if (i !== null) {
              u = o.child;
              for (var s = i.firstContext; s !== null; ) {
                if (s.context === r) {
                  if (o.tag === 1) {
                    s = _t(-1, n & -n), s.tag = 2;
                    var m = o.updateQueue;
                    if (m !== null) {
                      m = m.shared;
                      var g = m.pending;
                      g === null ? s.next = s : (s.next = g.next, g.next = s), m.pending = s;
                    }
                  }
                  o.lanes |= n, s = o.alternate, s !== null && (s.lanes |= n), zo(o.return, n, t), i.lanes |= n;
                  break;
                }
                s = s.next;
              }
            } else if (o.tag === 10) u = o.type === t.type ? null : o.child;
            else if (o.tag === 18) {
              if (u = o.return, u === null) throw Error(a(341));
              u.lanes |= n, i = u.alternate, i !== null && (i.lanes |= n), zo(u, n, t), u = o.sibling;
            } else u = o.child;
            if (u !== null) u.return = o;
            else for (u = o; u !== null; ) {
              if (u === t) {
                u = null;
                break;
              }
              if (o = u.sibling, o !== null) {
                o.return = u.return, u = o;
                break;
              }
              u = u.return;
            }
            o = u;
          }
          Ue(e, t, l.children, n), t = t.child;
        }
        return t;
      case 9:
        return l = t.type, r = t.pendingProps.children, _n(t, n), l = nt(l), r = r(l), t.flags |= 1, Ue(e, t, r, n), t.child;
      case 14:
        return r = t.type, l = ct(r, t.pendingProps), l = ct(r.type, l), Vs(e, t, r, l, n);
      case 15:
        return Bs(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : ct(r, l), cl(e, t), t.tag = 1, Qe(r) ? (e = true, Jr(t)) : e = false, _n(t, n), Ls(t, r, l), Ko(t, r, l, n), Zo(null, t, r, true, e, n);
      case 19:
        return Ys(e, t, n);
      case 22:
        return Hs(e, t, n);
    }
    throw Error(a(156, t.tag));
  };
  function wa(e, t) {
    return qu(e, t);
  }
  function _f(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ot(e, t, n, r) {
    return new _f(e, t, n, r);
  }
  function yu(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Tf(e) {
    if (typeof e == "function") return yu(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === Oe) return 11;
      if (e === ht) return 14;
    }
    return 2;
  }
  function Jt(e, t) {
    var n = e.alternate;
    return n === null ? (n = ot(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function Sl(e, t, n, r, l, o) {
    var u = 2;
    if (r = e, typeof e == "function") yu(e) && (u = 1);
    else if (typeof e == "string") u = 5;
    else e: switch (e) {
      case Le:
        return un(n.children, l, o, t);
      case Be:
        u = 8, l |= 8;
        break;
      case mt:
        return e = ot(12, n, t, l | 2), e.elementType = mt, e.lanes = o, e;
      case Ie:
        return e = ot(13, n, t, l), e.elementType = Ie, e.lanes = o, e;
      case ut:
        return e = ot(19, n, t, l), e.elementType = ut, e.lanes = o, e;
      case de:
        return xl(n, l, o, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case q:
            u = 10;
            break e;
          case Ee:
            u = 9;
            break e;
          case Oe:
            u = 11;
            break e;
          case ht:
            u = 14;
            break e;
          case He:
            u = 16, r = null;
            break e;
        }
        throw Error(a(130, e == null ? e : typeof e, ""));
    }
    return t = ot(u, n, t, l), t.elementType = e, t.type = r, t.lanes = o, t;
  }
  function un(e, t, n, r) {
    return e = ot(7, e, r, t), e.lanes = n, e;
  }
  function xl(e, t, n, r) {
    return e = ot(22, e, r, t), e.elementType = de, e.lanes = n, e.stateNode = { isHidden: false }, e;
  }
  function gu(e, t, n) {
    return e = ot(6, e, null, t), e.lanes = n, e;
  }
  function wu(e, t, n) {
    return t = ot(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Pf(e, t, n, r, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = $l(0), this.expirationTimes = $l(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = $l(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function ku(e, t, n, r, l, o, u, i, s) {
    return e = new Pf(e, t, n, i, s), t === 1 ? (t = 1, o === true && (t |= 8)) : t = 0, o = ot(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Ro(o), e;
  }
  function Of(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: Pe, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function ka(e) {
    if (!e) return It;
    e = e._reactInternals;
    e: {
      if (Gt(e) !== e || e.tag !== 1) throw Error(a(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (Qe(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(a(171));
    }
    if (e.tag === 1) {
      var n = e.type;
      if (Qe(n)) return Gi(e, n, t);
    }
    return t;
  }
  function Sa(e, t, n, r, l, o, u, i, s) {
    return e = ku(n, r, true, e, l, o, u, i, s), e.context = ka(null), n = e.current, r = Ae(), l = Qt(n), o = _t(r, l), o.callback = t ?? null, Vt(n, o, l), e.current.lanes = l, Vn(e, l, r), Ke(e, r), e;
  }
  function Nl(e, t, n, r) {
    var l = t.current, o = Ae(), u = Qt(l);
    return n = ka(n), t.context === null ? t.context = n : t.pendingContext = n, t = _t(o, u), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = Vt(l, t, u), e !== null && (pt(e, l, u, o), el(e, l, u)), u;
  }
  function El(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function xa(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Su(e, t) {
    xa(e, t), (e = e.alternate) && xa(e, t);
  }
  function jf() {
    return null;
  }
  var Na = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function xu(e) {
    this._internalRoot = e;
  }
  Cl.prototype.render = xu.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(a(409));
    Nl(e, t, null, null);
  }, Cl.prototype.unmount = xu.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      rn(function() {
        Nl(null, e, null, null);
      }), t[St] = null;
    }
  };
  function Cl(e) {
    this._internalRoot = e;
  }
  Cl.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = ui();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Lt.length && t !== 0 && t < Lt[n].priority; n++) ;
      Lt.splice(n, 0, e), n === 0 && ai(e);
    }
  };
  function Nu(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function _l(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Ea() {
  }
  function zf(e, t, n, r, l) {
    if (l) {
      if (typeof r == "function") {
        var o = r;
        r = function() {
          var m = El(u);
          o.call(m);
        };
      }
      var u = Sa(t, r, e, 0, null, false, false, "", Ea);
      return e._reactRootContainer = u, e[St] = u.current, er(e.nodeType === 8 ? e.parentNode : e), rn(), u;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof r == "function") {
      var i = r;
      r = function() {
        var m = El(s);
        i.call(m);
      };
    }
    var s = ku(e, 0, false, null, null, false, false, "", Ea);
    return e._reactRootContainer = s, e[St] = s.current, er(e.nodeType === 8 ? e.parentNode : e), rn(function() {
      Nl(t, s, n, r);
    }), s;
  }
  function Tl(e, t, n, r, l) {
    var o = n._reactRootContainer;
    if (o) {
      var u = o;
      if (typeof l == "function") {
        var i = l;
        l = function() {
          var s = El(u);
          i.call(s);
        };
      }
      Nl(t, u, e, l);
    } else u = zf(n, t, e, l, r);
    return El(u);
  }
  li = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = An(t.pendingLanes);
          n !== 0 && (Jl(t, n | 1), Ke(t, me()), (K & 6) === 0 && (zn = me() + 500, Ut()));
        }
        break;
      case 13:
        rn(function() {
          var r = Ct(e, 1);
          if (r !== null) {
            var l = Ae();
            pt(r, e, 1, l);
          }
        }), Su(e, 1);
    }
  }, Kl = function(e) {
    if (e.tag === 13) {
      var t = Ct(e, 134217728);
      if (t !== null) {
        var n = Ae();
        pt(t, e, 134217728, n);
      }
      Su(e, 134217728);
    }
  }, oi = function(e) {
    if (e.tag === 13) {
      var t = Qt(e), n = Ct(e, t);
      if (n !== null) {
        var r = Ae();
        pt(n, e, t, r);
      }
      Su(e, t);
    }
  }, ui = function() {
    return ee;
  }, ii = function(e, t) {
    var n = ee;
    try {
      return ee = e, t();
    } finally {
      ee = n;
    }
  }, Al = function(e, t, n) {
    switch (t) {
      case "input":
        if (zl(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var l = Qr(r);
              if (!l) throw Error(a(90));
              zu(r), zl(r, l);
            }
          }
        }
        break;
      case "textarea":
        Fu(e, n);
        break;
      case "select":
        t = n.value, t != null && sn(e, !!n.multiple, t, false);
    }
  }, $u = mu, Ju = rn;
  var Lf = { usingClientEntryPoint: false, Events: [rr, gn, Qr, Wu, Qu, mu] }, yr = { findFiberByHostInstance: Yt, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Rf = { bundleType: yr.bundleType, version: yr.version, rendererPackageName: yr.rendererPackageName, rendererConfig: yr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: ue.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = Xu(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: yr.findFiberByHostInstance || jf, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Pl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Pl.isDisabled && Pl.supportsFiber) try {
      Cr = Pl.inject(Rf), vt = Pl;
    } catch {
    }
  }
  return Ge.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Lf, Ge.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Nu(t)) throw Error(a(200));
    return Of(e, t, null, n);
  }, Ge.createRoot = function(e, t) {
    if (!Nu(e)) throw Error(a(299));
    var n = false, r = "", l = Na;
    return t != null && (t.unstable_strictMode === true && (n = true), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = ku(e, 1, false, null, null, n, false, r, l), e[St] = t.current, er(e.nodeType === 8 ? e.parentNode : e), new xu(t);
  }, Ge.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0) throw typeof e.render == "function" ? Error(a(188)) : (e = Object.keys(e).join(","), Error(a(268, e)));
    return e = Xu(t), e = e === null ? null : e.stateNode, e;
  }, Ge.flushSync = function(e) {
    return rn(e);
  }, Ge.hydrate = function(e, t, n) {
    if (!_l(t)) throw Error(a(200));
    return Tl(null, e, t, true, n);
  }, Ge.hydrateRoot = function(e, t, n) {
    if (!Nu(e)) throw Error(a(405));
    var r = n != null && n.hydratedSources || null, l = false, o = "", u = Na;
    if (n != null && (n.unstable_strictMode === true && (l = true), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (u = n.onRecoverableError)), t = Sa(t, null, e, 1, n ?? null, l, false, o, u), e[St] = t.current, er(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(n, l);
    return new Cl(t);
  }, Ge.render = function(e, t, n) {
    if (!_l(t)) throw Error(a(200));
    return Tl(null, e, t, false, n);
  }, Ge.unmountComponentAtNode = function(e) {
    if (!_l(e)) throw Error(a(40));
    return e._reactRootContainer ? (rn(function() {
      Tl(null, null, e, false, function() {
        e._reactRootContainer = null, e[St] = null;
      });
    }), true) : false;
  }, Ge.unstable_batchedUpdates = mu, Ge.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!_l(n)) throw Error(a(200));
    if (e == null || e._reactInternals === void 0) throw Error(a(38));
    return Tl(e, t, n, false, r);
  }, Ge.version = "18.3.1-next-f1338f8080-20240426", Ge;
}
var La;
function $f() {
  if (La) return _u.exports;
  La = 1;
  function x() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(x);
    } catch (v) {
      console.error(v);
    }
  }
  return x(), _u.exports = Qf(), _u.exports;
}
var Ra;
function Jf() {
  if (Ra) return Ol;
  Ra = 1;
  var x = $f();
  return Ol.createRoot = x.createRoot, Ol.hydrateRoot = x.hydrateRoot, Ol;
}
var Kf = Jf();
class Gf {
  static convertJsonToToon(v, a) {
    try {
      if (!v) return { success: false, error: "No data provided for conversion" };
      const N = { ...this.DEFAULT_OPTIONS, ...a }, _ = Df(v, N), L = this.validateToonFormat(_);
      return L.isValid ? { success: true, data: _ } : { success: false, error: `Invalid TOON format generated: ${L.error}` };
    } catch (N) {
      return { success: false, error: N instanceof Error ? N.message : "Failed to convert to TOON format" };
    }
  }
  static validateToonFormat(v) {
    try {
      if (!v || typeof v != "string") return { isValid: false, error: "Output is not a valid string" };
      const a = v.split(`
`);
      let N = false;
      for (const _ of a) {
        if (_.includes("[") && _.includes("]:")) {
          N = true;
          break;
        }
        if (_.includes(":") && !_.startsWith(" ")) {
          N = true;
          break;
        }
      }
      return N ? { isValid: true } : { isValid: false, error: "Output does not contain valid TOON format markers" };
    } catch {
      return { isValid: false, error: "Failed to validate TOON format" };
    }
  }
  static convertToonToJson(v) {
    try {
      if (!v || typeof v != "string") return { success: false, error: "Invalid TOON data provided - must be a non-empty string" };
      const a = this.validateToonFormat(v);
      if (!a.isValid) return { success: false, error: `Invalid TOON format: ${a.error}` };
      const N = Ff(v);
      return { success: true, data: JSON.stringify(N, null, 2) };
    } catch (a) {
      return { success: false, error: a instanceof Error ? `Failed to decode TOON: ${a.message}` : "Unknown decoding error" };
    }
  }
  static isSuitableForToon(v) {
    if (!v || typeof v != "object") return { suitable: false, reason: "Data must be an object or array", suggestions: "Provide a valid JavaScript object or array" };
    if (Array.isArray(v) && v.length > 0) {
      const a = v[0];
      if (typeof a == "object" && a !== null) {
        const N = Object.keys(a);
        return v.every((L) => typeof L == "object" && L !== null && Object.keys(L).length === N.length && N.every((I) => I in L)) ? { suitable: true, suggestions: `Excellent! Uniform array of ${v.length} items with ${N.length} fields will achieve maximum token reduction.` } : { suitable: true, reason: "Array items have different structures", suggestions: "TOON will still work but may not achieve optimal token reduction. Consider normalizing your data structure." };
      }
      return { suitable: true, reason: "Array contains non-object items", suggestions: "TOON will work but performs best with arrays of objects" };
    }
    if (typeof v == "object" && !Array.isArray(v)) {
      const a = Object.values(v), N = a.some((L) => Array.isArray(L)), _ = a.some((L) => typeof L == "object" && L !== null && !Array.isArray(L));
      return N ? { suitable: true, suggestions: "Good structure for TOON! Objects with array properties achieve good token reduction." } : _ ? { suitable: true, reason: "Nested object structure", suggestions: "TOON will work with key folding enabled for nested structures." } : { suitable: true, suggestions: "Simple object structure - will achieve moderate token reduction." };
    }
    return { suitable: true, suggestions: "Data structure is compatible with TOON format." };
  }
}
__publicField(Gf, "DEFAULT_OPTIONS", { indent: 2, delimiter: ",", keyFolding: "safe", flattenDepth: 3 });
class Ma {
  static validateJson(v) {
    try {
      return !v || v.trim() === "" ? { isValid: false, error: "Empty JSON string provided" } : { isValid: true, data: JSON.parse(v) };
    } catch (a) {
      return a instanceof SyntaxError ? { isValid: false, error: `Invalid JSON: ${a.message}` } : { isValid: false, error: "Failed to validate JSON" };
    }
  }
  static formatJson(v, a = 2) {
    try {
      const N = JSON.parse(v);
      return JSON.stringify(N, null, a);
    } catch {
      return v;
    }
  }
  static validateJsonWithDetails(v) {
    try {
      return !v || v.trim() === "" ? { isValid: false, error: "Empty JSON string provided", suggestions: ["Enter valid JSON data", 'Try: {"key": "value"}'] } : { isValid: true, data: JSON.parse(v), suggestions: ["JSON is valid and ready for conversion!"] };
    } catch (a) {
      if (a instanceof SyntaxError) {
        const N = a.message.match(/at position (\d+)/), _ = N ? parseInt(N[1]) : 0, L = v.substring(0, _).split(`
`), I = L.length, $ = L[L.length - 1].length + 1;
        return { isValid: false, error: `JSON Syntax Error: ${a.message}`, lineNumber: I, columnNumber: $, suggestions: ["Check for missing quotes around strings", "Ensure all brackets and braces are properly closed", "Remove trailing commas", "Use double quotes for strings, not single quotes"] };
      }
      return { isValid: false, error: "Failed to validate JSON", suggestions: ["Check your JSON syntax"] };
    }
  }
  static getToonOptimizationSuggestions(v) {
    const a = [];
    if (!v || typeof v != "object") return a.push("Convert primitive values to objects for better TOON efficiency"), a;
    if (Array.isArray(v)) {
      if (v.length === 0) a.push("Add items to your array for meaningful TOON conversion");
      else if (v.length > 0) {
        const N = v[0];
        if (typeof N != "object") a.push("Consider wrapping array items in objects for better structure");
        else {
          const _ = Object.keys(N);
          v.every((I) => typeof I == "object" && I !== null && Object.keys(I).length === _.length) ? a.push("Perfect! Uniform array structure will achieve excellent token reduction") : (a.push("Make array items have consistent fields for maximum token reduction"), a.push("Remove or normalize optional fields across all array items"));
        }
      }
    } else {
      const N = Object.values(v), _ = N.some((I) => Array.isArray(I)), L = N.some((I) => typeof I == "object" && I !== null && !Array.isArray(I));
      !_ && !L ? a.push("Simple object - consider grouping related data into arrays for better TOON efficiency") : _ ? a.push("Great! Objects with arrays achieve good TOON compression") : L && a.push("Nested objects work well with TOON key folding feature");
    }
    return a;
  }
}
class Da {
  static async countTokens(v, a) {
    try {
      switch (a) {
        case "gpt-4":
        case "gpt-4o":
        case "gpt-3.5-turbo":
          return this.countGPTTokens(v, a);
        case "claude-3":
        case "claude-3.5":
          return this.countClaudeTokens(v, a);
        default:
          return { count: 0, model: a, error: `Unsupported model: ${a}` };
      }
    } catch (N) {
      return { count: 0, model: a, error: N instanceof Error ? N.message : "Unknown error" };
    }
  }
  static countGPTTokens(v, a) {
    try {
      return { count: If(v).length, model: a };
    } catch (N) {
      return { count: 0, model: a, error: N instanceof Error ? N.message : "Failed to count GPT tokens" };
    }
  }
  static countClaudeTokens(v, a) {
    try {
      return { count: Uf().encode(v).length, model: a };
    } catch (N) {
      return { count: Math.ceil(v.length / 4), model: a, error: `Claude tokenizer failed, using estimation: ${N instanceof Error ? N.message : "Unknown error"}` };
    }
  }
  static async countTokensMultiModel(v, a) {
    return await Promise.all(a.map((_) => this.countTokens(v, _)));
  }
}
function Yf(x, v, a) {
  const N = Math.max(0, x - v), _ = x > 0 ? N / x * 100 : 0;
  return { originalTokens: x, convertedTokens: v, savedTokens: N, savingsPercentage: Math.round(_ * 10) / 10, model: a };
}
function Ou(x) {
  return new Intl.NumberFormat().format(x);
}
function Xf(x) {
  return `${x.toFixed(1)}%`;
}
function Fa(x, v) {
  let a;
  return (...N) => {
    clearTimeout(a), a = setTimeout(() => x(...N), v);
  };
}
function Zf() {
  const [x, v] = we.useState(""), [a, N] = we.useState(""), [_, L] = we.useState(0), [I, $] = we.useState(0), [W, re] = we.useState(null), [Q, G] = we.useState("gpt-4o"), [V, ve] = we.useState(false), [xe, U] = we.useState(null), [J, Ne] = we.useState(false), [ye, fe] = we.useState(null), ue = we.useCallback(Fa(async (q, Ee) => {
    if (!q.trim()) {
      L(0);
      return;
    }
    const Oe = await Da.countTokens(q, Ee);
    Oe.error || L(Oe.count);
  }, 300), []), Ve = we.useCallback(Fa((q) => {
    if (!q.trim()) {
      ve(false), U(null);
      return;
    }
    const Ee = Ma.validateJson(q);
    ve(Ee.isValid), U(Ee.error || null);
  }, 300), []), Pe = we.useCallback((q) => {
    v(q), Ve(q), ue(q, Q);
  }, [Q, Ve, ue]), Le = we.useCallback(async () => {
    if (!V || !x.trim()) {
      fe("Please provide valid JSON input");
      return;
    }
    Ne(true), fe(null);
    try {
      const q = Ma.validateJson(x);
      if (!q.isValid || !q.data) {
        fe(q.error || "Invalid JSON");
        return;
      }
      const Ee = Gf.convertJsonToToon(q.data);
      if (!Ee.success || !Ee.data) {
        fe(Ee.error || "Conversion failed");
        return;
      }
      N(Ee.data);
      const Oe = await Da.countTokens(Ee.data, Q);
      if (!Oe.error) {
        $(Oe.count);
        const Ie = Yf(_, Oe.count, Q);
        re(Ie);
      }
    } catch (q) {
      fe(q instanceof Error ? q.message : "Unknown error occurred");
    } finally {
      Ne(false);
    }
  }, [x, V, _, Q]), Be = we.useCallback(() => {
    v(""), N(""), L(0), $(0), re(null), ve(false), U(null), fe(null);
  }, []), mt = we.useCallback(async (q) => {
    try {
      return await navigator.clipboard.writeText(q), true;
    } catch {
      return false;
    }
  }, []);
  return we.useEffect(() => {
    x.trim() && ue(x, Q), a.trim() && ue(a, Q);
  }, [Q, ue, x, a]), { jsonInput: x, setJsonInput: Pe, toonOutput: a, originalTokens: _, convertedTokens: I, conversionStats: W, selectedModel: Q, setSelectedModel: G, isValidJson: V, validationError: xe, isConverting: J, conversionError: ye, convertToToon: Le, clearAll: Be, copyToClipboard: mt };
}
const qf = [{ value: "gpt-4o", label: "GPT-4o" }, { value: "gpt-4", label: "GPT-4" }, { value: "gpt-3.5-turbo", label: "GPT-3.5 Turbo" }, { value: "claude-3", label: "Claude 3" }, { value: "claude-3.5", label: "Claude 3.5" }];
function bf({ selectedModel: x, onModelChange: v, className: a = "" }) {
  return S.jsxs("div", { className: `flex items-center space-x-2 ${a}`, children: [S.jsx("label", { htmlFor: "model-select", className: "text-sm font-medium text-gray-700", children: "Model:" }), S.jsx("select", { id: "model-select", value: x, onChange: (N) => v(N.target.value), className: "px-3 py-1 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white", children: qf.map((N) => S.jsx("option", { value: N.value, children: N.label }, N.value)) })] });
}
function Ia({ originalTokens: x, convertedTokens: v, conversionStats: a, className: N = "" }) {
  return S.jsxs("div", { className: `space-y-2 ${N}`, children: [S.jsxs("div", { className: "flex justify-between items-center text-sm", children: [S.jsx("span", { className: "text-gray-600", children: "JSON Tokens:" }), S.jsx("span", { className: "font-semibold", children: Ou(x) })] }), v !== void 0 && S.jsxs("div", { className: "flex justify-between items-center text-sm", children: [S.jsx("span", { className: "text-gray-600", children: "TOON Tokens:" }), S.jsx("span", { className: "font-semibold", children: Ou(v) })] }), a && S.jsxs(S.Fragment, { children: [S.jsxs("div", { className: "flex justify-between items-center text-sm", children: [S.jsx("span", { className: "text-gray-600", children: "Saved:" }), S.jsx("span", { className: "font-semibold text-green-600", children: Ou(a.savedTokens) })] }), S.jsxs("div", { className: "flex justify-between items-center", children: [S.jsx("span", { className: "text-sm text-gray-600", children: "Savings:" }), S.jsxs("div", { className: "flex items-center space-x-2", children: [S.jsx("span", { className: "text-lg font-bold text-green-600", children: Xf(a.savingsPercentage) }), a.savingsPercentage > 0 && S.jsx("div", { className: "w-16 h-2 bg-gray-200 rounded-full overflow-hidden", children: S.jsx("div", { className: "h-full bg-green-500 transition-all duration-500", style: { width: `${Math.min(a.savingsPercentage, 100)}%` } }) })] })] })] })] });
}
function ed({ jsonInput: x, onInputChange: v, originalTokens: a, isValidJson: N, validationError: _, onConvert: L, onClear: I, isConverting: $, className: W = "" }) {
  const [re, Q] = we.useState(false), G = (U) => {
    U.preventDefault(), Q(true);
  }, V = (U) => {
    U.preventDefault(), Q(false);
  }, ve = (U) => {
    U.preventDefault(), Q(false);
    const Ne = Array.from(U.dataTransfer.files).find((ye) => ye.type === "application/json" || ye.name.endsWith(".json"));
    if (Ne) {
      const ye = new FileReader();
      ye.onload = (fe) => {
        var _a2;
        const ue = (_a2 = fe.target) == null ? void 0 : _a2.result;
        v(ue);
      }, ye.readAsText(Ne);
    }
  }, xe = (U) => {
    var _a2;
    const J = (_a2 = U.target.files) == null ? void 0 : _a2[0];
    if (J) {
      const Ne = new FileReader();
      Ne.onload = (ye) => {
        var _a3;
        const fe = (_a3 = ye.target) == null ? void 0 : _a3.result;
        v(fe);
      }, Ne.readAsText(J);
    }
  };
  return S.jsxs("div", { className: `bg-white rounded-lg shadow-lg p-6 ${W}`, children: [S.jsxs("div", { className: "flex justify-between items-center mb-4", children: [S.jsx("h2", { className: "text-xl font-semibold text-gray-900", children: "JSON Input" }), S.jsxs("div", { className: "flex space-x-2", children: [S.jsxs("label", { className: "cursor-pointer text-sm bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-md transition-colors", children: ["Upload JSON", S.jsx("input", { type: "file", accept: ".json,application/json", onChange: xe, className: "hidden" })] }), S.jsx("button", { onClick: I, className: "text-sm bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-md transition-colors", children: "Clear" })] })] }), S.jsxs("div", { className: `relative ${re ? "ring-2 ring-blue-500 ring-opacity-50" : ""}`, onDragOver: G, onDragLeave: V, onDrop: ve, children: [S.jsx("textarea", { value: x, onChange: (U) => v(U.target.value), placeholder: "Paste your JSON here or drag & drop a JSON file...", className: `w-full h-64 p-3 border rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${_ ? "border-red-300 bg-red-50" : N && x ? "border-green-300 bg-green-50" : "border-gray-300"}` }), re && S.jsx("div", { className: "absolute inset-0 bg-blue-50 bg-opacity-80 border-2 border-dashed border-blue-400 rounded-lg flex items-center justify-center", children: S.jsx("p", { className: "text-blue-700 font-medium", children: "Drop JSON file here" }) })] }), _ && S.jsx("div", { className: "mt-2 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md p-2", children: _ }), N && x && !_ && S.jsx("div", { className: "mt-2 text-sm text-green-600 bg-green-50 border border-green-200 rounded-md p-2", children: "Valid JSON \u2713" }), S.jsx("div", { className: "mt-4", children: S.jsx(Ia, { originalTokens: a }) }), S.jsx("div", { className: "mt-4", children: S.jsx("button", { onClick: L, disabled: !N || !x.trim() || $, className: "w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg font-semibold transition-colors", children: $ ? "Converting..." : "Convert to TOON" }) })] });
}
function td({ toonOutput: x, convertedTokens: v, conversionStats: a, conversionError: N, onCopy: _, className: L = "" }) {
  const [I, $] = we.useState(null), W = async () => {
    if (!x) return;
    await _(x) ? ($("Copied!"), setTimeout(() => $(null), 2e3)) : ($("Copy failed"), setTimeout(() => $(null), 2e3));
  }, re = () => {
    if (!x) return;
    const Q = new Blob([x], { type: "text/plain" }), G = URL.createObjectURL(Q), V = document.createElement("a");
    V.href = G, V.download = "converted.toon", document.body.appendChild(V), V.click(), document.body.removeChild(V), URL.revokeObjectURL(G);
  };
  return S.jsxs("div", { className: `bg-white rounded-lg shadow-lg p-6 ${L}`, children: [S.jsxs("div", { className: "flex justify-between items-center mb-4", children: [S.jsx("h2", { className: "text-xl font-semibold text-gray-900", children: "TOON Output" }), S.jsxs("div", { className: "flex space-x-2", children: [S.jsx("button", { onClick: W, disabled: !x, className: "text-sm bg-gray-100 hover:bg-gray-200 disabled:bg-gray-50 disabled:text-gray-400 px-3 py-1 rounded-md transition-colors", children: I || "Copy" }), S.jsx("button", { onClick: re, disabled: !x, className: "text-sm bg-gray-100 hover:bg-gray-200 disabled:bg-gray-50 disabled:text-gray-400 px-3 py-1 rounded-md transition-colors", children: "Download" })] })] }), S.jsxs("div", { className: "relative", children: [S.jsx("textarea", { value: x, readOnly: true, placeholder: "TOON format will appear here...", className: `w-full h-64 p-3 border rounded-lg resize-none bg-gray-50 ${N ? "border-red-300" : "border-gray-300"}` }), !x && !N && S.jsx("div", { className: "absolute inset-0 flex items-center justify-center pointer-events-none", children: S.jsxs("p", { className: "text-gray-400 text-center", children: ["Convert JSON to see TOON output", S.jsx("br", {}), S.jsx("span", { className: "text-sm", children: "Token-Oriented Object Notation" })] }) })] }), N && S.jsxs("div", { className: "mt-2 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md p-2", children: ["Conversion Error: ", N] }), x && !N && S.jsx("div", { className: "mt-2 text-sm text-green-600 bg-green-50 border border-green-200 rounded-md p-2", children: "Conversion successful \u2713" }), S.jsx("div", { className: "mt-4", children: S.jsx(Ia, { originalTokens: (a == null ? void 0 : a.originalTokens) || 0, convertedTokens: v, conversionStats: a }) }), a && a.savingsPercentage > 0 && S.jsx("div", { className: "mt-4 p-3 bg-green-50 border border-green-200 rounded-md", children: S.jsx("div", { className: "flex items-center justify-center", children: S.jsxs("div", { className: "text-center", children: [S.jsxs("p", { className: "text-sm text-green-700 font-medium", children: ["You saved ", a.savedTokens.toLocaleString(), " tokens!"] }), S.jsxs("p", { className: "text-xs text-green-600", children: ["That's ", a.savingsPercentage.toFixed(1), "% fewer tokens for your LLM prompts"] })] }) }) })] });
}
function nd() {
  const { jsonInput: x, setJsonInput: v, toonOutput: a, originalTokens: N, convertedTokens: _, conversionStats: L, selectedModel: I, setSelectedModel: $, isValidJson: W, validationError: re, isConverting: Q, conversionError: G, convertToToon: V, clearAll: ve, copyToClipboard: xe } = Zf();
  return S.jsx("div", { className: "min-h-screen bg-gray-50", children: S.jsxs("div", { className: "container mx-auto px-4 py-8 max-w-7xl", children: [S.jsxs("div", { className: "text-center mb-8", children: [S.jsx("h1", { className: "text-4xl font-bold text-gray-900 mb-2", children: "JSON to TOON Converter" }), S.jsx("p", { className: "text-gray-600 mb-4", children: "Convert JSON to Token-Oriented Object Notation with real-time token savings" }), S.jsx(bf, { selectedModel: I, onModelChange: $, className: "justify-center" })] }), S.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [S.jsx(ed, { jsonInput: x, onInputChange: v, originalTokens: N, isValidJson: W, validationError: re, onConvert: V, onClear: ve, isConverting: Q }), S.jsx(td, { toonOutput: a, convertedTokens: _, conversionStats: L, conversionError: G, onCopy: xe })] }), S.jsxs("div", { className: "mt-8 bg-white rounded-lg shadow-lg p-6", children: [S.jsx("h3", { className: "text-lg font-semibold text-gray-900 mb-3", children: "About TOON Format" }), S.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600", children: [S.jsxs("div", { children: [S.jsx("h4", { className: "font-medium text-gray-900 mb-1", children: "Token Efficiency" }), S.jsx("p", { children: "TOON format reduces token usage by 30-60% compared to JSON, saving you money on LLM API calls." })] }), S.jsxs("div", { children: [S.jsx("h4", { className: "font-medium text-gray-900 mb-1", children: "Best For" }), S.jsx("p", { children: "Uniform arrays of objects, tabular data, and structured datasets with consistent fields." })] }), S.jsxs("div", { children: [S.jsx("h4", { className: "font-medium text-gray-900 mb-1", children: "Supported Models" }), S.jsx("p", { children: "Optimized for GPT-4, GPT-3.5, Claude, and other major language models." })] })] })] }), S.jsx("div", { className: "mt-8 text-center text-sm text-gray-500", children: S.jsxs("p", { children: ["TOON (Token-Oriented Object Notation) is designed for efficient LLM prompts.", " ", S.jsx("a", { href: "https://github.com/toon-format/toon", target: "_blank", rel: "noopener noreferrer", className: "text-blue-600 hover:text-blue-700 underline", children: "Learn more" })] }) })] }) });
}
Kf.createRoot(document.getElementById("root")).render(S.jsx(we.StrictMode, { children: S.jsx(nd, {}) }));
