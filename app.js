(function () {
  "use strict";
  var $ = function (s) { return document.querySelectorAll(s); };
  var today = new Date().toISOString().slice(0, 10);
  // offres arrivées à leur date de fin entre deux mises à jour
  $(".r[data-fin]").forEach(function (c) { if (c.dataset.fin && c.dataset.fin < today) c.remove(); });

  // menu burger
  var burger = document.querySelector(".burger"), menu = document.getElementById("menu"), voile = document.querySelector(".voile");
  function ouvrir(oui) {
    menu.hidden = voile.hidden = !oui;
    burger.setAttribute("aria-expanded", String(oui));
    document.body.classList.toggle("bloque", oui);
  }
  burger.addEventListener("click", function () { ouvrir(true); });
  voile.addEventListener("click", function () { ouvrir(false); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a,button")) ouvrir(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") ouvrir(false); });

  // filtres par catégorie (aussi par l'adresse : peripheriques.html#souris)
  function filtrer(c) {
    if (c !== "*" && !document.querySelector('.groupe[data-cat="' + c + '"]')) c = "*";
    $(".filtres button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.cat === c)); });
    $(".groupe").forEach(function (s) { s.hidden = c !== "*" && s.dataset.cat !== c; });
  }
  $(".filtres button").forEach(function (b) { b.addEventListener("click", function () { filtrer(b.dataset.cat); }); });
  function parAdresse() { filtrer(location.hash.slice(1) || "*"); }
  window.addEventListener("hashchange", parAdresse);
  parAdresse();

  // choix du budget
  $(".budgets button[data-budget]").forEach(function (b) {
    b.addEventListener("click", function () {
      $(".budgets button[data-budget]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      $(".config").forEach(function (s) { s.hidden = s.dataset.budget !== b.dataset.budget; });
    });
  });
})();
