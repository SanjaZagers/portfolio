gsap.registerPlugin(ScrollTrigger);

gsap.from(".panel", {
    opacity: 0,
    y: 100,
    duration: 1,
    scrollTrigger: {
        trigger: ".panel",
        start: "top 80%",
    }
});
