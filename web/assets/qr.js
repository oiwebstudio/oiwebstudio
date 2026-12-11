/* Generador de códigos QR sin dependencias (OI Studio, 11/12/2026).
   Modo byte (UTF-8), corrección M, versiones 1-10 (hasta 213 bytes), máscara elegida por penalización.
   Uso en el navegador: OIQR.crear(texto) -> {tam, mod(x,y)}; OIQR.svg(qr, opciones); OIQR.dibujar(qr, canvas, px, opciones).
   Todo ocurre en el navegador: no se envía ni se guarda nada. */
(function (raiz) {
  'use strict';

  // Por versión (corrección M): [palabras de corrección por bloque, [nº bloques, datos por bloque], ...]
  var BLOQUES = [null,
    [10, [1, 16]], [16, [1, 28]], [26, [1, 44]], [18, [2, 32]], [24, [2, 43]],
    [16, [4, 27]], [18, [4, 31]], [22, [2, 38], [2, 39]], [22, [3, 36], [2, 37]], [26, [4, 43], [1, 44]]
  ];
  var ALINEACION = [null, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]];
  var MAX_VERSION = 10;

  // Aritmética de Galois GF(256), polinomio 0x11D
  var EXP = new Array(512), LOG = new Array(256);
  (function () {
    var x = 1;
    for (var i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 0x11D; }
    for (var j = 255; j < 512; j++) EXP[j] = EXP[j - 255];
  })();
  function mul(a, b) { return a && b ? EXP[LOG[a] + LOG[b]] : 0; }

  function generador(n) {
    var g = [1];
    for (var i = 0; i < n; i++) {
      var s = new Array(g.length + 1);
      for (var k = 0; k < s.length; k++) s[k] = 0;
      for (var j = 0; j < g.length; j++) { s[j] ^= g[j]; s[j + 1] ^= mul(g[j], EXP[i]); }
      g = s;
    }
    return g;
  }
  function correccion(datos, n) {
    var g = generador(n), r = [], i;
    for (i = 0; i < n; i++) r.push(0);
    for (i = 0; i < datos.length; i++) {
      var f = datos[i] ^ r[0];
      r.shift(); r.push(0);
      for (var j = 0; j < n; j++) r[j] ^= mul(g[j + 1], f);
    }
    return r;
  }

  function utf8(texto) {
    var s = unescape(encodeURIComponent(texto)), b = [];
    for (var i = 0; i < s.length; i++) b.push(s.charCodeAt(i));
    return b;
  }

  function capacidadDatos(v) {
    var d = BLOQUES[v], t = 0;
    for (var i = 1; i < d.length; i++) t += d[i][0] * d[i][1];
    return t;
  }

  function palabrasDatos(bytes, v) {
    var cap = capacidadDatos(v), bits = [];
    function poner(valor, n) { for (var i = n - 1; i >= 0; i--) bits.push((valor >>> i) & 1); }
    poner(4, 4);                       // modo byte
    poner(bytes.length, 8);            // longitud (versiones 1-9: 8 bits; 10: 16 bits)
    if (v >= 10) { bits.length -= 8; poner(bytes.length, 16); }
    bytes.forEach(function (b) { poner(b, 8); });
    var maxBits = cap * 8;
    for (var t = 0; t < 4 && bits.length < maxBits; t++) bits.push(0);
    while (bits.length % 8) bits.push(0);
    var w = [];
    for (var i = 0; i < bits.length; i += 8) {
      var x = 0;
      for (var k = 0; k < 8; k++) x = (x << 1) | bits[i + k];
      w.push(x);
    }
    for (var pad = 0; w.length < cap; pad++) w.push(pad % 2 ? 0x11 : 0xEC);
    return w;
  }

  function intercalar(w, v) {
    var d = BLOQUES[v], nEc = d[0], bloques = [], pos = 0, i, j;
    for (i = 1; i < d.length; i++) {
      for (j = 0; j < d[i][0]; j++) { bloques.push(w.slice(pos, pos + d[i][1])); pos += d[i][1]; }
    }
    var ecs = bloques.map(function (b) { return correccion(b, nEc); });
    var salida = [], maxD = 0;
    bloques.forEach(function (b) { if (b.length > maxD) maxD = b.length; });
    for (i = 0; i < maxD; i++) bloques.forEach(function (b) { if (i < b.length) salida.push(b[i]); });
    for (i = 0; i < nEc; i++) ecs.forEach(function (e) { salida.push(e[i]); });
    return salida;
  }

  function Matriz(v) {
    this.v = v; this.n = 17 + 4 * v;
    this.m = []; this.f = [];       // módulos y casillas reservadas (patrones de función)
    for (var i = 0; i < this.n; i++) {
      this.m.push(new Array(this.n)); this.f.push(new Array(this.n));
      for (var j = 0; j < this.n; j++) { this.m[i][j] = false; this.f[i][j] = false; }
    }
  }
  Matriz.prototype.poner = function (x, y, val, fn) {
    if (x < 0 || y < 0 || x >= this.n || y >= this.n) return;
    this.m[y][x] = !!val; if (fn !== false) this.f[y][x] = true;
  };
  Matriz.prototype.buscador = function (cx, cy) {
    for (var dy = -4; dy <= 4; dy++) for (var dx = -4; dx <= 4; dx++) {
      var d = Math.max(Math.abs(dx), Math.abs(dy));
      this.poner(cx + dx, cy + dy, d !== 2 && d !== 4);
    }
  };
  Matriz.prototype.alineacion = function (cx, cy) {
    for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++)
      this.poner(cx + dx, cy + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
  };
  function bch(valor, poli, bitsPoli) {
    var grado = bitsPoli - 1;      // división polinómica de valor·x^grado entre el polinomio
    var r = valor << grado;
    for (var i = 31; i >= grado; i--) if ((r >>> i) & 1) r ^= poli << (i - grado);
    return r;
  }
  Matriz.prototype.formato = function (mascara) {
    var datos = (0 << 3) | mascara;            // nivel M = 00
    var bits = ((datos << 10) | bch(datos, 0x537, 11)) ^ 0x5412;
    var i, n = this.n;
    for (i = 0; i <= 5; i++) this.poner(8, i, (bits >>> i) & 1);
    this.poner(8, 7, (bits >>> 6) & 1); this.poner(8, 8, (bits >>> 7) & 1); this.poner(7, 8, (bits >>> 8) & 1);
    for (i = 9; i < 15; i++) this.poner(14 - i, 8, (bits >>> i) & 1);
    for (i = 0; i < 8; i++) this.poner(n - 1 - i, 8, (bits >>> i) & 1);
    for (i = 8; i < 15; i++) this.poner(8, n - 15 + i, (bits >>> i) & 1);
    this.poner(8, n - 8, 1);                    // módulo oscuro
  };
  Matriz.prototype.version = function () {
    if (this.v < 7) return;
    var bits = (this.v << 12) | bch(this.v, 0x1F25, 13), n = this.n;
    for (var i = 0; i < 18; i++) {
      var b = (bits >>> i) & 1, a = n - 11 + (i % 3), c = Math.floor(i / 3);
      this.poner(a, c, b); this.poner(c, a, b);
    }
  };
  Matriz.prototype.funciones = function () {
    var n = this.n, i, j;
    this.buscador(3, 3); this.buscador(n - 4, 3); this.buscador(3, n - 4);
    for (i = 8; i < n - 8; i++) { this.poner(i, 6, i % 2 === 0); this.poner(6, i, i % 2 === 0); }
    var al = ALINEACION[this.v];
    for (i = 0; i < al.length; i++) for (j = 0; j < al.length; j++) {
      if ((i === 0 && j === 0) || (i === 0 && j === al.length - 1) || (i === al.length - 1 && j === 0)) continue;
      this.alineacion(al[i], al[j]);
    }
    this.formato(0); this.version();
  };
  Matriz.prototype.datos = function (palabras) {
    var bits = [], i;
    palabras.forEach(function (w) { for (var k = 7; k >= 0; k--) bits.push((w >>> k) & 1); });
    var n = this.n, idx = 0, sube = true;
    for (var x = n - 1; x > 0; x -= 2) {
      if (x === 6) x = 5;
      for (i = 0; i < n; i++) {
        var y = sube ? n - 1 - i : i;
        for (var c = 0; c < 2; c++) {
          var xx = x - c;
          if (this.f[y][xx]) continue;
          this.m[y][xx] = idx < bits.length ? bits[idx] === 1 : false;
          idx++;
        }
      }
      sube = !sube;
    }
  };
  var MASCARAS = [
    function (x, y) { return (x + y) % 2 === 0; },
    function (x, y) { return y % 2 === 0; },
    function (x, y) { return x % 3 === 0; },
    function (x, y) { return (x + y) % 3 === 0; },
    function (x, y) { return (Math.floor(y / 2) + Math.floor(x / 3)) % 2 === 0; },
    function (x, y) { return (x * y) % 2 + (x * y) % 3 === 0; },
    function (x, y) { return ((x * y) % 2 + (x * y) % 3) % 2 === 0; },
    function (x, y) { return ((x + y) % 2 + (x * y) % 3) % 2 === 0; }
  ];
  Matriz.prototype.aplicar = function (k) {
    for (var y = 0; y < this.n; y++) for (var x = 0; x < this.n; x++)
      if (!this.f[y][x] && MASCARAS[k](x, y)) this.m[y][x] = !this.m[y][x];
  };
  Matriz.prototype.penalizacion = function () {
    var n = this.n, m = this.m, p = 0, x, y, k;
    for (var pasada = 0; pasada < 2; pasada++) {
      for (y = 0; y < n; y++) {
        var racha = 1;
        for (x = 1; x < n; x++) {
          var a = pasada ? m[x][y] : m[y][x], b = pasada ? m[x - 1][y] : m[y][x - 1];
          if (a === b) { racha++; if (racha === 5) p += 3; else if (racha > 5) p++; } else racha = 1;
        }
        var linea = '';
        for (x = 0; x < n; x++) linea += (pasada ? m[x][y] : m[y][x]) ? '1' : '0';
        var re = /(?=(00001011101|10111010000))/g;
        while (re.exec(linea)) { p += 40; re.lastIndex++; }
      }
    }
    for (y = 0; y < n - 1; y++) for (x = 0; x < n - 1; x++)
      if (m[y][x] === m[y][x + 1] && m[y][x] === m[y + 1][x] && m[y][x] === m[y + 1][x + 1]) p += 3;
    var oscuros = 0;
    for (y = 0; y < n; y++) for (x = 0; x < n; x++) if (m[y][x]) oscuros++;
    k = Math.floor(Math.abs(oscuros * 100 / (n * n) - 50) / 5);
    return p + k * 10;
  };

  function crear(texto) {
    var bytes = utf8(String(texto));
    var v = 1;
    while (v <= MAX_VERSION) {
      var extra = v >= 10 ? 2 : 1;
      if (bytes.length + 1 + extra <= capacidadDatos(v)) break;
      v++;
    }
    if (v > MAX_VERSION) throw new Error('Texto demasiado largo para este generador (máx. 213 caracteres).');
    var pal = intercalar(palabrasDatos(bytes, v), v);
    var mejor = null, mejorP = Infinity, mk;
    for (mk = 0; mk < 8; mk++) {
      var M = new Matriz(v); M.funciones(); M.datos(pal); M.aplicar(mk); M.formato(mk);
      var p = M.penalizacion();
      if (p < mejorP) { mejorP = p; mejor = M; }
    }
    var mat = mejor.m, n = mejor.n;
    return { version: v, tam: n, mod: function (x, y) { return !!mat[y][x]; } };
  }

  /* Dibujo. opciones: {margen: módulos de zona de silencio (mín. 4), fg, bg} */
  function ops(o) { o = o || {}; return { margen: Math.max(4, o.margen == null ? 4 : o.margen), fg: o.fg || '#000000', bg: o.bg || '#ffffff' }; }
  function svg(qr, o) {
    o = ops(o);
    var t = qr.tam + o.margen * 2, d = '';
    for (var y = 0; y < qr.tam; y++) {
      var x = 0;
      while (x < qr.tam) {
        if (qr.mod(x, y)) {
          var ini = x; while (x < qr.tam && qr.mod(x, y)) x++;
          d += 'M' + (ini + o.margen) + ' ' + (y + o.margen) + 'h' + (x - ini) + 'v1h-' + (x - ini) + 'z';
        } else x++;
      }
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + t + ' ' + t + '" width="' + t * 10 + '" height="' + t * 10 + '" shape-rendering="crispEdges" role="img" aria-label="Código QR">' +
      '<rect width="' + t + '" height="' + t + '" fill="' + o.bg + '"/><path d="' + d + '" fill="' + o.fg + '"/></svg>';
  }
  function dibujar(qr, canvas, px, o) {
    o = ops(o);
    var t = qr.tam + o.margen * 2, paso = Math.max(1, Math.floor(px / t)), lado = paso * t;
    canvas.width = lado; canvas.height = lado;
    var c = canvas.getContext('2d');
    c.fillStyle = o.bg; c.fillRect(0, 0, lado, lado);
    c.fillStyle = o.fg;
    for (var y = 0; y < qr.tam; y++) for (var x = 0; x < qr.tam; x++)
      if (qr.mod(x, y)) c.fillRect((x + o.margen) * paso, (y + o.margen) * paso, paso, paso);
    return lado;
  }

  var API = { _bch: bch, _gen: generador, crear: crear, svg: svg, dibujar: dibujar, MAX_BYTES: capacidadDatos(MAX_VERSION) - 3 };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else raiz.OIQR = API;
})(typeof window !== 'undefined' ? window : this);
