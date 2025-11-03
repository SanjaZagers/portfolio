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