const scriptFixedHeader = () => {
  var header = document.querySelector(".sticky-header");
  var scrollPosition = window.scrollY;

  if (scrollPosition > 300) {
    header.classList.add("sticky-active");
  } else {
    header.classList.remove("sticky-active");
  }
};

const scriptWOW = () => {
  var wow = new WOW({
    boxClass: "wow", // animated element css class (default is wow)
    animateClass: "animated", // animation css class (default is animated)
    offset: 0, // distance to the element when triggering the animation (default is 0)
    mobile: true, // trigger animations on mobile devices (default is true)
    live: true, // act on asynchronously loaded content (default is true)
    callback: function (box) {
      // the callback is fired every time an animation is started
      // the argument that is passed in is the DOM node being animated
    },
    scrollContainer: null, // optional scroll container selector, otherwise use window,
    resetAnimation: true, // reset animation on end (default is true)
  });
  wow.init();
};

const scriptLenis = () => {
  // Initialize Lenis
  const lenis = new Lenis();

  // Use requestAnimationFrame to continuously update the scroll
  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);
};

document.addEventListener("DOMContentLoaded", () => {
  scriptWOW();
  scriptLenis();
});
window.addEventListener(
  "scroll",
  () => {
    scriptFixedHeader();
  },
  100
);
