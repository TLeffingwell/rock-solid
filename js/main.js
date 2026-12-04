(function () {
  var header = document.querySelector(".site-header");
  var video = document.querySelector(".hero-video");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function onScroll() {
    header.classList.toggle("is-solid", window.scrollY > 12);
  }

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  function armVideo() {
    if (!video) return;
    if (reduceMotion.matches) {
      video.pause();
      video.removeAttribute("autoplay");
      return;
    }
    video.muted = true;
    var play = video.play();
    if (play && play.catch) play.catch(function () {});
  }

  armVideo();
  if (reduceMotion.addEventListener) {
    reduceMotion.addEventListener("change", armVideo);
  }
})();
