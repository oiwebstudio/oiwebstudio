/* Pestañas de edad, menú del móvil y entrada del marco. Sin JS: todos los cursos se ven uno debajo de otro. */
(function () {
  document.documentElement.classList.add("js");

  // Pestañas «¿qué curso para mi hijo?»
  var tabs = [].slice.call(document.querySelectorAll(".edad"));
  function elegir(t, foco) {
    tabs.forEach(function (x) {
      var on = x === t;
      x.setAttribute("aria-selected", on ? "true" : "false");
      x.tabIndex = on ? 0 : -1;
      var p = document.getElementById(x.getAttribute("aria-controls"));
      p.hidden = !on;
      if (on && window.gsap && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.fromTo(p.querySelector(".curso__txt").children, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "expo.out", stagger: 0.06, overwrite: true });
        entraFicha(p.querySelector(".ficha"), 0.05);
      }
    });
    if (foco) t.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { elegir(t); });
    t.addEventListener("keydown", function (e) {
      var n = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
      if (e.key === "Home") { e.preventDefault(); elegir(tabs[0], true); }
      else if (e.key === "End") { e.preventDefault(); elegir(tabs[tabs.length - 1], true); }
      else if (n) { e.preventDefault(); elegir(tabs[(i + n + tabs.length) % tabs.length], true); }
    });
  });
  if (tabs.length) { tabs.forEach(function (x) { if (x !== tabs[0]) document.getElementById(x.getAttribute("aria-controls")).hidden = true; x.tabIndex = x === tabs[0] ? 0 : -1; }); }

  // Menú del móvil
  var b = document.querySelector(".menu-btn"), m = document.getElementById("menu");
  if (b && m) {
    function cerrar() { b.setAttribute("aria-expanded", "false"); document.body.classList.remove("menu-abierto"); }
    b.addEventListener("click", function () {
      var abre = b.getAttribute("aria-expanded") !== "true";
      b.setAttribute("aria-expanded", abre ? "true" : "false");
      document.body.classList.toggle("menu-abierto", abre);
    });
    m.addEventListener("click", function (e) { if (e.target.closest("a")) cerrar(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") cerrar(); });
  }

  // Barra fija del móvil: se esconde mientras se ven los botones de la portada (no los tapa)
  var bm = document.querySelector(".barra-movil"), ac = document.querySelector(".portada__accion");
  if (bm && ac && "IntersectionObserver" in window) new IntersectionObserver(function (e) { bm.classList.toggle("on", !e[0].isIntersecting); }).observe(ac);
  else if (bm) bm.classList.add("on");

  // Ficha de la edad: las esquinas se cierran sobre la ficha y la flor gira un poco
  function entraFicha(f, delay) {
    if (!f) return;
    var d = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    f.querySelectorAll(".esquina i").forEach(function (e, i) {
      gsap.fromTo(e, { x: d[i][0] * 26, y: d[i][1] * 26, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 0.9, ease: "expo.out", delay: delay + i * 0.05, overwrite: true });
    });
    gsap.fromTo(f.querySelector(".flor"), { rotation: -50, scale: 0.7, opacity: 0 }, { rotation: 0, scale: 1, opacity: 1, duration: 1.1, ease: "expo.out", delay: delay + 0.08, overwrite: true });
    gsap.fromTo(f.querySelectorAll(".ficha__nombres li"), { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, ease: "expo.out", stagger: 0.05, delay: delay + 0.15, overwrite: true });
  }

  if (!window.gsap || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var hayST = !!window.ScrollTrigger;
  if (hayST) gsap.registerPlugin(ScrollTrigger);
  var D = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  var raton = matchMedia("(hover: hover) and (pointer: fine)").matches;

  // El marco reacciona al ratón: las esquinas siguen al cursor un poco y la foto se mueve al revés
  function alRaton(fig) {
    if (!raton) return;
    var zona = fig.closest("section") || fig;
    var es = [].slice.call(fig.querySelectorAll(":scope > .esquina i"));
    var img = fig.querySelector(".marco__foto img");
    var qx = es.map(function (e) { return gsap.quickTo(e, "x", { duration: 0.8, ease: "power3.out" }); });
    var qy = es.map(function (e) { return gsap.quickTo(e, "y", { duration: 0.8, ease: "power3.out" }); });
    var ix = img && gsap.quickTo(img, "xPercent", { duration: 1, ease: "power3.out" });
    var iy = img && gsap.quickTo(img, "yPercent", { duration: 1, ease: "power3.out" });
    if (img) gsap.set(img, { scale: 1.04 });
    zona.addEventListener("pointermove", function (ev) {
      if (!fig.dataset.listo) return;
      var r = fig.getBoundingClientRect();
      var nx = Math.max(-1, Math.min(1, (ev.clientX - (r.left + r.width / 2)) / (r.width / 2)));
      var ny = Math.max(-1, Math.min(1, (ev.clientY - (r.top + r.height / 2)) / (r.height / 2)));
      es.forEach(function (e, i) {
        // la esquina del lado del cursor se acerca, la contraria se aleja
        var cerca = (D[i][0] * nx + D[i][1] * ny) / 2;
        qx[i](nx * 8 + D[i][0] * cerca * 10);
        qy[i](ny * 8 + D[i][1] * cerca * 10);
      });
      if (img) { ix(-nx * 1.5); iy(-ny * 1.5); }
    });
    zona.addEventListener("pointerleave", function () {
      es.forEach(function (e, i) { qx[i](0); qy[i](0); });
      if (img) { ix(0); iy(0); }
    });
  }

  // Entrada de un marco: las cuatro esquinas llegan desde fuera y la foto se asienta
  function entraMarco(fig, opts) {
    var tl = gsap.timeline({ delay: opts.delay || 0, scrollTrigger: opts.scroll && hayST ? { trigger: fig, start: "top 80%" } : null, onComplete: function () { fig.dataset.listo = "1"; } });
    fig.querySelectorAll(":scope > .esquina i").forEach(function (e, i) {
      tl.from(e, { x: D[i][0] * 60, y: D[i][1] * 60, opacity: 0, duration: 1.3, ease: "expo.out" }, 0.15 + i * 0.07);
    });
    var foto = fig.querySelector(".marco__foto");
    tl.fromTo(foto, { clipPath: "inset(12% 12% 12% 12%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.out", clearProps: "clipPath" }, 0);
    tl.from(foto.querySelector("img"), { scale: 1.18, filter: "blur(6px)", opacity: 0, duration: 1.4, ease: "expo.out" }, 0);
    alRaton(fig);
  }

  var hero = document.querySelector(".portada .marco");
  if (hero) entraMarco(hero, { delay: 0.1 });
  gsap.from(".portada__p, .portada__accion", { y: 22, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.08, delay: 0.55 });
  document.querySelectorAll(".marco--clases, .marco--txoko").forEach(function (f) { entraMarco(f, { scroll: true }); });

  if (!hayST) return;
  // al bajar, el marco de la portada se abre un poco: las esquinas se separan de la foto
  var tl = gsap.timeline({ scrollTrigger: { trigger: ".portada", start: "top top", end: "bottom top", scrub: true } });
  document.querySelectorAll(".portada .marco > .esquina").forEach(function (e, i) { tl.to(e, { x: D[i][0] * 22, y: D[i][1] * 22, ease: "none" }, 0); });

  // Ficha del curso visible al entrar en la sección
  var f0 = document.querySelector(".curso:not([hidden]) .ficha");
  if (f0) ScrollTrigger.create({ trigger: f0, start: "top 85%", once: true, onEnter: function () { entraFicha(f0, 0); } });

  // Banda del método: cada flor gira mientras la banda corre
  gsap.to(".metodo__pista .flor", { rotation: 180, ease: "none", scrollTrigger: { trigger: ".metodo", start: "top bottom", end: "bottom top", scrub: true } });

  // Cómo son las clases: cada raya de color se dibuja al llegar a su fila
  document.querySelectorAll(".rasgos li").forEach(function (li) {
    var tl2 = gsap.timeline({ scrollTrigger: { trigger: li, start: "top 88%" } });
    tl2.from(li.querySelector(".rasgo__linea"), { scaleX: 0, duration: 1.1, ease: "expo.out" })
       .from(li.querySelectorAll("h3, p"), { y: 20, opacity: 0, duration: 0.8, ease: "expo.out", stagger: 0.07 }, 0.1);
  });

  // Escalera de Cambridge: los peldaños crecen uno detrás de otro
  var mm = gsap.matchMedia();
  mm.add({ ancho: "(min-width: 900px)", estrecho: "(max-width: 899px)" }, function (c) {
    var prop = c.conditions.ancho ? { scaleY: 0 } : { scaleX: 0 };
    var t3 = gsap.timeline({ scrollTrigger: { trigger: ".escalera", start: "top 80%" } });
    t3.from(".escalera__barra", Object.assign({ duration: 1, ease: "expo.out", stagger: 0.09 }, prop))
      .from(".escalera b, .escalera small", { y: 14, opacity: 0, duration: 0.6, ease: "expo.out", stagger: 0.07 }, 0.3);
  });

  // Croquis: las calles se dibujan, luego llegan los nombres y la flor de OKAY
  var cq = document.querySelector(".croquis");
  if (cq) {
    var calles = cq.querySelectorAll(".calle path, .principal path, .resaltada path");
    var t4 = gsap.timeline({ scrollTrigger: { trigger: cq, start: "top 80%" } });
    t4.fromTo(calles, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut", stagger: 0.004 })
      .from(cq.querySelectorAll(".et"), { opacity: 0, duration: 0.6, stagger: 0.08 }, 0.9)
      .from(cq.querySelector(".pin"), { scale: 0, rotation: -90, transformOrigin: "50% 50%", duration: 0.9, ease: "back.out(2)" }, 1.1);
  }
})();
