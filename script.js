/**
 * Aparición escalonada de tarjetas al entrar en vista
 */
(function () {
  "use strict";

  var cards = document.querySelectorAll(".project-card[data-reveal]");

  if (!cards.length) return;

  if (!("IntersectionObserver" in window)) {
    cards.forEach(function (el) {
      el.classList.add("is-visible");
    });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { root: null, rootMargin: "0px 0px -5% 0px", threshold: 0.12 }
  );

  cards.forEach(function (card, i) {
    card.style.transitionDelay = i * 90 + "ms";
    observer.observe(card);
  });
})();
