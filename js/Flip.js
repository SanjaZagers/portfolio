import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { Flip } from "gsap/Flip";

gsap.registerPlugin(Flip);
export default function FlipAnimation() {
    const flipRef = useRef(null);
    return <div ref={flipRef}></div>;
}

useEffect(() => {
    document.querySelectorAll(".section.project").forEach(section => {
        const products = section.querySelectorAll(".product");
        let active = products[0];

        products.forEach(el => {
            el.addEventListener("click", () => {
                if (el === active) return;

                const state = Flip.getState(products);

                const oldGrid = el.dataset.grid;
                el.dataset.grid = active.dataset.grid;
                active.dataset.grid = oldGrid;

                active = el;

                Flip.from(state, {
                    duration: 0.6,
                    ease: "power1.inOut",
                    absolute: true,
                    stagger: 0.05
                });
            });
        });
    });
}, []);
