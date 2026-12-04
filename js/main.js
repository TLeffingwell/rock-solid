(function () {
  var header = document.querySelector(".site-header");
  var video = document.querySelector(".hero-video");
  var form = document.getElementById("contact-form");
  var ready = document.getElementById("call-ready");
  var error = document.getElementById("form-error");
  var edit = document.getElementById("edit-note");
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
    var fade = 0.4;
    video.addEventListener("timeupdate", function () {
      var duration = video.duration;
      if (!duration || !isFinite(duration)) return;
      var t = video.currentTime;
      var remain = duration - t;
      var opacity = 1;
      if (t < fade) opacity = t / fade;
      if (remain < fade) opacity = Math.min(opacity, remain / fade);
      video.style.opacity = String(Math.max(0.15, Math.min(1, opacity)));
    });
    var play = video.play();
    if (play && play.catch) play.catch(function () {});
  }

  armVideo();
  if (reduceMotion.addEventListener) {
    reduceMotion.addEventListener("change", armVideo);
  }

  function field(id) {
    return document.getElementById(id).value.trim();
  }

  function showError(message) {
    error.hidden = !message;
    error.textContent = message || "";
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var name = field("name");
    var phone = field("phone");
    var message = field("message");
    if (!name || !phone || !message) {
      showError("Add your name, phone, and a note before you call.");
      form.reportValidity();
      return;
    }
    showError("");
    document.getElementById("ready-name").textContent = name;
    document.getElementById("ready-phone").textContent = phone;
    document.getElementById("ready-note").textContent = message;
    form.hidden = true;
    ready.hidden = false;
    ready.focus();
  });

  edit.addEventListener("click", function () {
    ready.hidden = true;
    form.hidden = false;
    document.getElementById("name").focus();
  });
})();
