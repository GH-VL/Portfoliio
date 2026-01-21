$(window).on("scroll", function () {
  var scrollTop = $(window).scrollTop();
  if (scrollTop >= 100) {
    $(".main-header").addClass("fixed-header");
  } else {
    $(".main-header").removeClass("fixed-header");
  }
});

$(document).ready(function () {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (!prefersReducedMotion) {
    new Typed("#type-it", {
      strings: ["Backend Developer"],
      typeSpeed: 100,
      loop: true,
    });
  }

  $.scrollIt({
    easing: "linear",
    topOffset: -70,
  });
});
