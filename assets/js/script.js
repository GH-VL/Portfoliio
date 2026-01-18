const { default: Typed } = require("typed.js");

s(window).on("scroll", function () {
  var scrollTop = $(window).scrollTop();
  if (scrollTop >= 100) {
    $("body").addClass("fixed-header");
  } else {
    $("body").removeClass("fixed-header");
  }
});

$(document).ready(function () {
  new Typed("#type-it", {
    strings: ["Web Developer", "Backend Developer"],
    typeSpeed: 100,
    loop: true,
  });
});
