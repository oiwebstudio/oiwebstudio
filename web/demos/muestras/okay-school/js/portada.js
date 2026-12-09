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
        gsap.fromTo(p.children, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "expo.out", stagger: 0.06, overwrite: true });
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

  // Entrada del marco: las cuatro esquinas llegan desde fuera, la foto se asienta
  if (!window.gsap || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var d = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  document.querySelectorAll(".esquina i").forEach(function (e, i) {
    gsap.from(e, { x: d[i][0] * 60, y: d[i][1] * 60, opacity: 0, duration: 1.3, ease: "expo.out", delay: 0.25 + i * 0.07 });
  });
  gsap.from(".marco__foto img", { scale: 1.08, opacity: 0, filter: "blur(6px)", duration: 1.4, ease: "expo.out", delay: 0.1 });
  gsap.from(".portada__p, .portada__accion", { y: 22, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.08, delay: 0.55 });
  // al bajar, el marco se abre un poco: las esquinas se separan de la foto
  if (window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    var tl = gsap.timeline({ scrollTrigger: { trigger: ".portada", start: "top top", end: "bottom top", scrub: true } });
    document.querySelectorAll(".esquina").forEach(function (e, i) { tl.to(e, { x: d[i][0] * 22, y: d[i][1] * 22, ease: "none" }, 0); });
  }
})();
