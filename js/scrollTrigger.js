document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.from(".hero h1", { y: 50, opacity: 0, duration: 1 });
    gsap.from(".hero p", { y: 50, opacity: 0, duration: 1, delay: 0.3 });

    gsap.utils.toArray(".section:not(.hero)").forEach(section => {
        gsap.from(section, {
            scrollTrigger: {
                trigger: section,
                start: "top 80%",
                toggleActions: "play none none reverse",
                markers: true
            },
            y: 100,
            opacity: 0,
            duration: 1.2,
            ease: "power2.out"
        });
    });
});


gsap.utils.toArray(".project-content img").forEach(img => {
    gsap.to(img, {
        yPercent: -10,
        scrollTrigger: {
            trigger: img,
            start: "top bottom",
            end: "bottom top",
            scrub: true
        }
    });
});

window.addEventListener("load", () => {
    gsap.from(".hero", { opacity: 0, duration: 1.2, ease: "power2.out" });
});

window.addEventListener("load", () => {
    gsap.from(".hero", { opacity: 0, duration: 1.2, ease: "power2.out" });
});


console.log("ScrollTrigger geladen:", ScrollTrigger);
