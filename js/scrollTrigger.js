window.addEventListener("load", () => {
    gsap.registerPlugin(ScrollTrigger);

    // Hero
    gsap.from(".hero h1", { y: 50, opacity: 0, duration: 1 });
    gsap.from(".hero p", { y: 50, opacity: 0, duration: 1, delay: 0.3 });

    // Hero
    gsap.from(".about-info h2", { y: 50, opacity: 0, duration: 1 });
    gsap.from(".about-info p", { y: 50, opacity: 0, duration: 1, delay: 0.3 });


    gsap.utils.toArray(".section:not(.hero)").forEach(section => {
        gsap.from(section, {
            y: 100,
            opacity: 0,
            duration: 1.2,
            ease: "power2.out",
            scrollTrigger: {
                trigger: section,
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        });
    });
});

gsap.utils.toArray(".section h2").forEach(title => {
    gsap.fromTo(
        title,
        { scale: 0.9, opacity: 0.5 },
        {
            scale: 1.3,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: title,
                start: "top 80%",
                end: "top 20%",
                scrub: true,
                toggleActions: "play reverse play reverse",
            },
        }
    );
});
