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
      strings: [
        "Backend Developer",
        "Computer Science Student",
        "Software Engineer",
      ],
      typeSpeed: 100,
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
  $("#contactForm").on("submit", function (event) {
    event.preventDefault();
    const form = this;
    const formMessage = $("#formMessage");

    fetch(form.action, {
      method: form.method,
      body: new FormData(form),
      headers: { Accept: "application/json" },
    })
      .then((response) => {
        if (response.ok) {
          formMessage.html(
            '<span class="text-success">Message sent successfully!</span>',
          );
          form.reset();
        } else {
          formMessage.html(
            '<span class="text-danger">Oops! Something went wrong.</span>',
          );
        }
      })
      .catch(() => {
        formMessage.html(
          '<span class="text-danger">Oops! Something went wrong.</span>',
        );
      });
  });
});
