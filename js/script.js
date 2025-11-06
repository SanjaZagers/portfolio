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

window.addEventListener("load", () => {
    const tl = gsap.timeline({ defaults: { duration: 1, ease: "power3.out" } });
    tl.to(".hero h1", { y: 0, opacity: 1 })
        .to(".hero p", { y: 0, opacity: 1 }, "-=0.5");
});

document.querySelector('.scroll-arrow').addEventListener('click', (e) => {
    e.preventDefault();
    gsap.to(window, { duration: 0.1, scrollTo: "#about", ease: "power2.inOut" });
});



console.log("gsap:", typeof gsap, "gsap.version:", gsap && gsap.version);
console.log("gsap.plugins.ScrollTrigger:", !!(gsap && gsap.plugins && gsap.plugins.ScrollTrigger));
console.log("global ScrollTrigger:", typeof ScrollTrigger);
console.log("global Flip:", typeof Flip);

