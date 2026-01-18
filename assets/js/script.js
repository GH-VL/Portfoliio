$(window).on("scroll", function () {
  var scrollTop = $(window).scrollTop();
  if (scrollTop >= 100) {
    $(".main-header").addClass("fixed-header");
  } else {
    $(".main-header").removeClass("fixed-header");
  }
});

$(document).ready(function () {
  new Typed("#type-it", {
    strings: [
      "Aspiring Backend Developer",
      "Aspiring Embedded Systems Developer",
      "Network Enthusiast",
    ],
    typeSpeed: 100,
    loop: true,
  });
});
