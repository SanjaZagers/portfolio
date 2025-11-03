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

window.addEventListener('scroll', reveal);

function reveal() {
    var reveals = document.querySelectorAll('.reveal');

    for (var i = 0; i < reveals.length; i++) {
        var windowheight = window.innerHeight;
        var revealtop = reveals[i].getBoundingClientRect().top;
        var revealpoint = 150;

        if (revealtop < windowheight - revealpoint) {
            reveals[i].classList.add('active');
        }
        else {
            reveals[i].classList.remove('active')
        }
    }
}

gsap.registerPlugin(Flip);

let products = gsap.utils.toArray(".product");
let active = products[0];

products.forEach(el => {
    el.addEventListener("click", () => changeGrid(el));
});

function changeGrid(el) {
    if (el === active) return;

    let state = Flip.getState(products);
    active.dataset.grid = el.dataset.grid;
    el.dataset.grid = "img-1";
    active = el;

    Flip.from(state, {
        duration: 0.3,
        absolute: true,
        ease: "power1.inOut"
    });
}

if (window.location.pathname.includes("klooigeld.html")) {
    gsap.from(".description", { y: 50, opacity: 0, duration: 1 });
}

gsap.from(".navbar", {
    y: -50,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out"
});

document.querySelectorAll(".grid-item").forEach(item => {
    item.addEventListener("mouseenter", () => {
        gsap.to(item, { scale: 1.05, duration: 0.3, ease: "power1.out" });
    });
    item.addEventListener("mouseleave", () => {
        gsap.to(item, { scale: 1, duration: 0.3, ease: "power1.in" });
    });
});

gsap.from(".name-container h1", {
    y: 80,
    opacity: 0,
    duration: 1.5,
    ease: "power3.out"
});

gsap.to(".image-content", {
    yPercent: -10,
    scrollTrigger: {
        trigger: ".projects",
        start: "top bottom",
        end: "bottom top",
        scrub: true
    }
});
