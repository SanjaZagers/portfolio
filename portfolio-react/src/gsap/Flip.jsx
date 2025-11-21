import { useEffect } from "react";
import { gsap } from "gsap";
import { Flip } from "gsap/Flip";

gsap.registerPlugin(Flip);

export default function FlipAnimation({ containerRef }) {
    useEffect(() => {
        if (!containerRef.current) return;

        const container = containerRef.current;
        const products = container.querySelectorAll(".product");
        if (!products.length) return;

        let active = products[0];

        const handleClick = (el) => {
            if (el === active) return;

            const state = Flip.getState(products);

            const oldGrid = el.dataset.grid;
            el.dataset.grid = active.dataset.grid;
            active.dataset.grid = oldGrid;

            products.forEach(p => (p.style.zIndex = 0));
            active.style.zIndex = 1;
            el.style.zIndex = 2;

            active = el;

            Flip.from(state, {
                duration: 0.6,
                ease: "power1.inOut",
                absolute: true,
                stagger: 0.05,
            });
        };

        products.forEach((el) => {
            el._clickHandler = () => handleClick(el);
            el.addEventListener("click", el._clickHandler);
        });

        return () => {
            products.forEach((el) => {
                if (el._clickHandler) el.removeEventListener("click", el._clickHandler);
            });
            gsap.killTweensOf("*");
        };
    }, [containerRef]);

    return null;
}
