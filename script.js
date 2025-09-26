gsap.from("#page1 .box", {
  scale: 0,
  duration: 2,
  rotation: 360,
  scrollTrigger: {
    trigger: "#page2 .box",
    scroller: "body",

    start: "top 80%",
    scrub: true,
  },
});
gsap.from("#page2 h1", {
  scale: 2,
  y: 100,
  duration: 2,
  scrollTrigger: {
    trigger: "#page2 h1",
    scroller: "body",
    start: "top 90%",
    end: "top -100%",
    scrub: true,
  },
});

gsap.to("#page3 h1", {
  transform: "translateX(-30%)",
  scrollTrigger: {
    trigger: "#page3",
    scroller: "body",
    markers: true,
    start: "top 0%",
    end: "bottom -50%",
    scrub: 2,
    pin: true,
  },
});

// line svg animation

var path = `M 100 50 Q 500 50 1000 50`;
var finalPath = `M 100 50 Q 500 50 1000 50`;

var string = document.querySelector("#string");

string.addEventListener("mousemove", function (dets) {
  path = `M 100 50 Q ${dets.x} ${dets.y} 1000 50`;

  gsap.to("svg path", {
    attr: { d: path },
    duration: 0.3,
    ease: "power3.out",
  });
});

string.addEventListener("mouseleave", function () {
  gsap.to("svg path", {
    attr: { d: finalPath },
    duration: 1.5,
    ease: "elastic.out(1,0.2)",
  });
});
