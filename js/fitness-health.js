/* Fitness & health preview: pause hero video when the visitor prefers reduced motion. */
(function () {
  var mq = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!mq || !mq.matches) return;
  document.querySelectorAll("video[data-fh-hero]").forEach(function (v) {
    v.autoplay = false;
    v.pause();
  });
})();
