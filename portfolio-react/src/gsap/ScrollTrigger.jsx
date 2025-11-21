import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollAnimations() {
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(".hero h1",
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, ease: "power2.out" }
            );
            gsap.fromTo(".hero p",
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, delay: 0.3, ease: "power2.out" }
            );

            gsap.utils.toArray(".about-info").forEach(section => {
                gsap.from(section.querySelector("h2"), {
                    y: 50,
                    opacity: 0,
                    duration: 1,
                    scrollTrigger: {
                        trigger: section,
                        start: "top 80%",
                        toggleActions: "play none none reverse"
                    }
                });
                gsap.from(section.querySelector("p"), {
                    y: 50,
                    opacity: 0,
                    duration: 1,
                    delay: 0.3,
                    scrollTrigger: {
                        trigger: section,
                        start: "top 80%",
                        toggleActions: "play none none reverse"
                    }
                });
            });

            gsap.utils.toArray().forEach(section => {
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

            gsap.utils.toArray(".section h2, section p").forEach(title => {
                gsap.fromTo(title,
                    { scale: 0.9, opacity: 0.5 },
                    {
                        scale: 1,
                        opacity: 1,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: title,
                            start: "top 80%",
                            end: "top 20%",
                            scrub: true
                        }
                    }
                );
            });
        });

        return () => ctx.revert();
    }, []);

    return null;
}
