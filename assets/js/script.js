const header = $(".main-header");

$(window).on("scroll", function () {
  if ($(this).scrollTop() >= 100) {
    header.addClass("fixed-header");
  } else {
    header.removeClass("fixed-header");
  }
});

$(document).ready(function () {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (!prefersReducedMotion) {
    new Typed("#type-it", {
      strings: ["Backend Developer"],
      typeSpeed: 150,
      loop: true,
    });
  }

  $.scrollIt({
    upKey: 38,
    downKey: 40,
    easing: "linear",
    scrollTime: 600,
    activeClass: "active",
    onPageChange: null,
    topOffset: 0,
    margin: 1,
  });
});
