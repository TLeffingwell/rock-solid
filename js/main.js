(function () {
  var header = document.querySelector(".site-header");
  var video = document.querySelector(".hero-video");
  var playBtn = document.querySelector(".hero-play");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function onScroll() {
    header.classList.toggle("is-solid", window.scrollY > 12);
  }

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  function showPlay() {
    if (playBtn && !reduceMotion.matches) playBtn.hidden = false;
  }

  function hidePlay() {
    if (playBtn) playBtn.hidden = true;
  }

  function prime() {
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
  }

  function tryPlay() {
    if (!video || reduceMotion.matches) return;
    prime();
    var play = video.play();
    if (play && play.then) {
      play.then(hidePlay).catch(showPlay);
      return;
    }
    if (video.paused) showPlay();
  }

  function armVideo() {
    if (!video) return;
    if (reduceMotion.matches) {
      video.pause();
      video.removeAttribute("autoplay");
      hidePlay();
      return;
    }
    tryPlay();
  }

  if (playBtn) {
    playBtn.addEventListener("click", function () {
      if (!video) return;
      prime();
      var play = video.play();
      if (play && play.then) play.then(hidePlay).catch(showPlay);
      else hidePlay();
    });
  }

  if (video) {
    video.addEventListener("playing", hidePlay);
  }

  armVideo();
  if (reduceMotion.addEventListener) {
    reduceMotion.addEventListener("change", armVideo);
  }
})();
