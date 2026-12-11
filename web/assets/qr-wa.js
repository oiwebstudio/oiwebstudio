/* Generador de códigos QR de OI Studio con versiones 1 a 40 (mensajes largos) · sin dependencias, sin red, sin guardar nada.
   Modo byte (UTF-8), corrección L o M, según ISO/IEC 18004.
   Uso: var q = OIQR40.encode('https://…', 'M'); OIQR40.toSvg(q); OIQR40.toPng(q, {px:1024}, function(blob){…}); */
(function (root) {
  'use strict';

  // Códigos de corrección por bloque y número de bloques, por versión (índice 1..40)
  var ECC = {
    L: { f: 1,
      pc: [0, 7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],
      nb: [0, 1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25] },
    M: { f: 0,
      pc: [0, 10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],
      nb: [0, 1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49] }
  };

  function utf8(str) {
    var s = unescape(encodeURIComponent(str)), out = [];
    for (var i = 0; i < s.length; i++) out.push(s.charCodeAt(i));
    return out;
  }
  function rawModules(v) {
    var r = (16 * v + 128) * v + 64;
    if (v >= 2) { var n = Math.floor(v / 7) + 2; r -= (25 * n - 10) * n - 55; if (v >= 7) r -= 36; }
    return r;
  }
  function dataCodewords(v, e) { return Math.floor(rawModules(v) / 8) - e.pc[v] * e.nb[v]; }

  // Aritmética de Reed-Solomon en GF(256), polinomio 0x11D
  function gfMul(x, y) {
    var z = 0;
    for (var i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((y >>> i) & 1) * x; }
    return z;
  }
  function rsDivisor(deg) {
    var r = [], i, j;
    for (i = 0; i < deg - 1; i++) r.push(0);
    r.push(1);
    var rt = 1;
    for (i = 0; i < deg; i++) {
      for (j = 0; j < r.length; j++) { r[j] = gfMul(r[j], rt); if (j + 1 < r.length) r[j] ^= r[j + 1]; }
      rt = gfMul(rt, 2);
    }
    return r;
  }
  function rsRemainder(data, div) {
    var r = div.map(function () { return 0; });
    data.forEach(function (b) {
      var f = b ^ r.shift();
      r.push(0);
      div.forEach(function (c, i) { r[i] ^= gfMul(c, f); });
    });
    return r;
  }

  function interleave(data, v, e) {
    var nb = e.nb[v], eccLen = e.pc[v], raw = Math.floor(rawModules(v) / 8);
    var nShort = nb - raw % nb, shortLen = Math.floor(raw / nb);
    var blocks = [], div = rsDivisor(eccLen), k = 0, i, j;
    for (i = 0; i < nb; i++) {
      var dat = data.slice(k, k + shortLen - eccLen + (i < nShort ? 0 : 1));
      k += dat.length;
      var ecc = rsRemainder(dat, div);
      if (i < nShort) dat.push(0);
      blocks.push(dat.concat(ecc));
    }
    var out = [];
    for (i = 0; i < blocks[0].length; i++)
      for (j = 0; j < blocks.length; j++)
        if (i !== shortLen - eccLen || j >= nShort) out.push(blocks[j][i]);
    return out;
  }

  function alignPositions(v) {
    if (v === 1) return [];
    var n = Math.floor(v / 7) + 2;
    var step = v === 32 ? 26 : Math.ceil((v * 4 + 4) / (n * 2 - 2)) * 2;
    var r = [6];
    for (var pos = v * 4 + 10; r.length < n; pos -= step) r.splice(1, 0, pos);
    return r;
  }

  function Matrix(v, e) {
    this.v = v; this.e = e; this.size = v * 4 + 17;
    this.m = []; this.fn = [];
    for (var y = 0; y < this.size; y++) {
      var a = [], b = [];
      for (var x = 0; x < this.size; x++) { a.push(false); b.push(false); }
      this.m.push(a); this.fn.push(b);
    }
  }
  Matrix.prototype.set = function (x, y, dark) { this.m[y][x] = dark; this.fn[y][x] = true; };
  Matrix.prototype.drawFunctions = function () {
    var s = this.size, i, j, self = this;
    for (i = 0; i < s; i++) { this.set(6, i, i % 2 === 0); this.set(i, 6, i % 2 === 0); }
    function finder(cx, cy) {
      for (var dy = -4; dy <= 4; dy++) for (var dx = -4; dx <= 4; dx++) {
        var d = Math.max(Math.abs(dx), Math.abs(dy)), x = cx + dx, y = cy + dy;
        if (x >= 0 && x < s && y >= 0 && y < s) self.set(x, y, d !== 2 && d !== 4);
      }
    }
    finder(3, 3); finder(s - 4, 3); finder(3, s - 4);
    var ap = alignPositions(this.v), n = ap.length;
    for (i = 0; i < n; i++) for (j = 0; j < n; j++) {
      if ((i === 0 && j === 0) || (i === 0 && j === n - 1) || (i === n - 1 && j === 0)) continue;
      for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++)
        this.set(ap[i] + dx, ap[j] + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
    }
    this.drawFormat(0);
    this.drawVersion();
  };
  Matrix.prototype.drawFormat = function (mask) {
    var data = (this.e.f << 3) | mask, rem = data, i, s = this.size;
    for (i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
    var bits = ((data << 10) | rem) ^ 0x5412;
    function bit(k) { return ((bits >>> k) & 1) !== 0; }
    for (i = 0; i <= 5; i++) this.set(8, i, bit(i));
    this.set(8, 7, bit(6)); this.set(8, 8, bit(7)); this.set(7, 8, bit(8));
    for (i = 9; i < 15; i++) this.set(14 - i, 8, bit(i));
    for (i = 0; i < 8; i++) this.set(s - 1 - i, 8, bit(i));
    for (i = 8; i < 15; i++) this.set(8, s - 15 + i, bit(i));
    this.set(8, s - 8, true);
  };
  Matrix.prototype.drawVersion = function () {
    if (this.v < 7) return;
    var rem = this.v, i, s = this.size;
    for (i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1F25);
    var bits = (this.v << 12) | rem;
    for (i = 0; i < 18; i++) {
      var b = ((bits >>> i) & 1) !== 0, a = s - 11 + i % 3, c = Math.floor(i / 3);
      this.set(a, c, b); this.set(c, a, b);
    }
  };
  Matrix.prototype.drawCodewords = function (data) {
    var s = this.size, i = 0;
    for (var right = s - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (var vert = 0; vert < s; vert++) for (var j = 0; j < 2; j++) {
        var x = right - j, up = ((right + 1) & 2) === 0, y = up ? s - 1 - vert : vert;
        if (!this.fn[y][x] && i < data.length * 8) {
          this.m[y][x] = ((data[i >>> 3] >>> (7 - (i & 7))) & 1) !== 0;
          i++;
        }
      }
    }
  };
  function maskBit(mask, x, y) {
    switch (mask) {
      case 0: return (x + y) % 2 === 0;
      case 1: return y % 2 === 0;
      case 2: return x % 3 === 0;
      case 3: return (x + y) % 3 === 0;
      case 4: return (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0;
      case 5: return x * y % 2 + x * y % 3 === 0;
      case 6: return (x * y % 2 + x * y % 3) % 2 === 0;
      default: return ((x + y) % 2 + x * y % 3) % 2 === 0;
    }
  }
  Matrix.prototype.applyMask = function (mask) {
    for (var y = 0; y < this.size; y++) for (var x = 0; x < this.size; x++)
      if (!this.fn[y][x] && maskBit(mask, x, y)) this.m[y][x] = !this.m[y][x];
  };
  Matrix.prototype.penalty = function () {
    var s = this.size, m = this.m, p = 0, x, y, k;
    function lineScore(get) {
      var sc = 0, i, j, c, r, run;
      for (i = 0; i < s; i++) {
        run = 1;
        for (j = 1; j < s; j++) {
          if (get(i, j) === get(i, j - 1)) { run++; if (run === 5) sc += 3; else if (run > 5) sc++; } else run = 1;
        }
        var str = '';
        for (j = 0; j < s; j++) str += get(i, j) ? '1' : '0';
        r = 0;
        for (c = str.indexOf('10111010000'); c !== -1; c = str.indexOf('10111010000', c + 1)) r++;
        for (c = str.indexOf('00001011101'); c !== -1; c = str.indexOf('00001011101', c + 1)) r++;
        sc += r * 40;
      }
      return sc;
    }
    p += lineScore(function (i, j) { return m[i][j]; });
    p += lineScore(function (i, j) { return m[j][i]; });
    for (y = 0; y < s - 1; y++) for (x = 0; x < s - 1; x++)
      if (m[y][x] === m[y][x + 1] && m[y][x] === m[y + 1][x] && m[y][x] === m[y + 1][x + 1]) p += 3;
    var dark = 0;
    for (y = 0; y < s; y++) for (x = 0; x < s; x++) if (m[y][x]) dark++;
    k = Math.ceil(Math.abs(dark * 20 - s * s * 10) / (s * s)) - 1;
    return p + Math.max(k, 0) * 10;
  };

  function encode(text, level) {
    var e = ECC[level === 'L' ? 'L' : 'M'], bytes = utf8(String(text)), v, used;
    for (v = 1; v <= 40; v++) {
      used = 4 + (v < 10 ? 8 : 16) + bytes.length * 8;
      if (used <= dataCodewords(v, e) * 8) break;
    }
    if (v > 40) throw new Error('too-long');
    var bits = [];
    function put(val, n) { for (var i = n - 1; i >= 0; i--) bits.push((val >>> i) & 1); }
    put(4, 4); put(bytes.length, v < 10 ? 8 : 16);
    bytes.forEach(function (b) { put(b, 8); });
    var cap = dataCodewords(v, e) * 8;
    put(0, Math.min(4, cap - bits.length));
    put(0, (8 - bits.length % 8) % 8);
    for (var pad = 0xEC; bits.length < cap; pad ^= 0xEC ^ 0x11) put(pad, 8);
    var data = [];
    for (var i = 0; i < bits.length; i += 8) {
      var b = 0;
      for (var j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
      data.push(b);
    }
    var all = interleave(data, v, e), best = null, bestP = Infinity;
    for (var mask = 0; mask < 8; mask++) {
      var mx = new Matrix(v, e);
      mx.drawFunctions(); mx.drawCodewords(all); mx.applyMask(mask); mx.drawFormat(mask);
      var pe = mx.penalty();
      if (pe < bestP) { bestP = pe; best = mx; }
    }
    return { size: best.size, version: v, modules: best.m };
  }

  function opt(o) {
    o = o || {};
    return { border: o.border == null ? 4 : o.border, dark: o.dark || '#000000', light: o.light || '#ffffff' };
  }
  function toSvg(qr, o) {
    o = opt(o);
    var n = qr.size + o.border * 2, d = [];
    for (var y = 0; y < qr.size; y++) {
      var x = 0;
      while (x < qr.size) {
        if (!qr.modules[y][x]) { x++; continue; }
        var x0 = x;
        while (x < qr.size && qr.modules[y][x]) x++;
        d.push('M' + (x0 + o.border) + ' ' + (y + o.border) + 'h' + (x - x0) + 'v1h-' + (x - x0) + 'z');
      }
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + n + ' ' + n + '" shape-rendering="crispEdges">' +
      '<rect width="' + n + '" height="' + n + '" fill="' + o.light + '"/><path d="' + d.join('') + '" fill="' + o.dark + '"/></svg>';
  }
  function toPng(qr, o, cb) {
    var p = opt(o), px = (o && o.px) || 1024, n = qr.size + p.border * 2;
    var scale = Math.max(1, Math.floor(px / n)), cv = document.createElement('canvas');
    cv.width = cv.height = n * scale;
    var c = cv.getContext('2d');
    c.fillStyle = p.light; c.fillRect(0, 0, cv.width, cv.height);
    c.fillStyle = p.dark;
    for (var y = 0; y < qr.size; y++) for (var x = 0; x < qr.size; x++)
      if (qr.modules[y][x]) c.fillRect((x + p.border) * scale, (y + p.border) * scale, scale, scale);
    cv.toBlob(cb, 'image/png');
  }

  var api = { encode: encode, toSvg: toSvg, toPng: toPng, _dataCodewords: dataCodewords, _rs: { div: rsDivisor, rem: rsRemainder } };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.OIQR40 = api;
})(typeof window !== 'undefined' ? window : this);
