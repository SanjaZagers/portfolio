document.addEventListener("DOMContentLoaded", () => {
    const hamburgerMenu = document.querySelector(".hamburger1");
    const navMenu = document.querySelector(".nav-menu");

    hamburgerMenu.addEventListener("click", () => {
        hamburgerMenu.classList.toggle("active");
        navMenu.classList.toggle("active");
    });

    document.querySelectorAll(".nav-link").forEach((n) =>
        n.addEventListener("click", () => {
            hamburgerMenu.classList.remove("active");
            navMenu.classList.remove("active");
        })
    );
});

// gsap.registerPlugin(ScrollTrigger);

// gsap.from(".hero h1", { y: 50, opacity: 0, duration: 1 });
// gsap.from(".hero p", { y: 50, opacity: 0, duration: 1, delay: 0.3 });

// gsap.utils.toArray(".section").forEach(section => {
//     gsap.from(section, {
//         scrollTrigger: {
//             trigger: section,
//             start: "top 80%",
//             toggleActions: "play none none reverse"
//         },
//         y: 100,
//         opacity: 0,
//         duration: 1.2,
//         ease: "power2.out"
//     });
// });


// gsap.utils.toArray(".project-content img").forEach(img => {
//     gsap.to(img, {
//         yPercent: -10,
//         scrollTrigger: {
//             trigger: img,
//             start: "top bottom",
//             end: "bottom top",
//             scrub: true
//         }
//     });
// });

console.log(gsap.utils.toArray(".section"));
