import React, { useRef } from "react";
import { useTranslation } from "react-i18next";
import "../languages/language";
import "../gsap/Flip.jsx";
import FlipAnimation from "../gsap/Flip";
import ScrollAnimations from "../gsap/ScrollTrigger";


export default function Home() {
    const { t } = useTranslation();
    const containerRef = useRef(null);
    const klooigeldRef = useRef(null);
    const sprookjesboekRef = useRef(null);

    return (
        <>
            <div>
                <section id="home" className="section hero">
                    <h1>{t("home.title")}</h1>
                    <p>{t("home.description")}</p>
                </section>

                <section id="about" className="section about-info">
                    <h2>{t("about.title")}</h2>
                    <p>{t("about.text")}</p>

                    <div id="about.image" className="about.image">
                        <img src="/images/sanja_gezicht.png" alt="Sanja Zagers" />
                    </div>
                </section >

                <div ref={klooigeldRef}>
                    <section id="klooigeld" className="section project">
                        <h2>{t("projects.klooigeld.title")}</h2>
                        <div className="project-content">
                            <div className="image-content">
                                <div className="image-container">
                                    <div className="images">

                                        <div className="product" data-grid="img-1">
                                            <img src="/images/Klooigeld_dashboard_render.png" alt="Klooigeld menu1" loading="lazy" />
                                        </div>

                                        <div className="product" data-grid="img-2">
                                            <img src="/images/klooigeld_games_render.png" alt="Klooigeld games" loading="lazy" />
                                        </div>

                                        <div className="product" data-grid="img-3">
                                            <img src="/images/klooigeld_question.png" alt="Klooigeld question" loading="lazy" />
                                        </div>

                                        <div className="product" data-grid="img-4">
                                            <img src="/images/Klooigeld_profile_render_2.png" alt="Klooigeld profile" loading="lazy" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="description">
                                <p>{t("projects.klooigeld.description")}</p>

                                <div id="gereedschap" className="tools">
                                    <h4> {t("projects.gereedschap.title")}</h4>
                                    <img src="/images/swift_logo.svg" alt="logo SWIFT" />
                                    <img src="/images/firebase_logo.png" alt="logo Firebase" />
                                    <img src="/images/Flutter_logo.svg.png" alt="logo Flutter" />
                                    <img src="/images/Figma-logo_svg.svg" alt="logo Figma" />
                                </div>
                            </div>
                        </div>
                    </section>
                    <FlipAnimation containerRef={klooigeldRef} />
                </div>

                <section id="amexio" className="section project">
                    <h2>{t("projects.amexio.title")}</h2>
                    <div className="project-content">
                        <img src="/images/amexio_naam.png" alt="Amexio project" />

                        <div className="description">
                            <p>{t("projects.amexio.description")}</p>


                            <div id="gereedschap" className="tools">
                                <h4> {t("projects.gereedschap.title")}</h4>
                                <img src="/images/aem_logo.jpeg" alt="logo Adobe Experience Manager" />
                                <img src="/images/React-icon.svg.png" alt="logo React" />
                            </div>
                        </div>
                    </div>
                </section>

                <div ref={sprookjesboekRef}>
                    <section id="sprookjesboek" className="section project">
                        <h2>{t("projects.sprookjesboek.title")}</h2>

                        <div className="project-content">
                            <div className="image-content">
                                <div className="image-container">
                                    <div className="images">

                                        <div className="product" data-grid="img-1">
                                            <img src="/images/livewallVoorkant.png" alt="fairytale front cover" loading="lazy" />
                                        </div>

                                        <div className="product" data-grid="img-2">
                                            <img src="/images/LiveWallBoek.png" alt="fairytale book" loading="lazy" />
                                        </div>

                                        <div className="product" data-grid="img-3">
                                            <img src="/images/Livewall_home.png" alt="fairytale book homepage" loading="lazy" />
                                        </div>

                                        <div className="product" data-grid="img-4">
                                            <img src="/images/Livewall_naam.png" alt="fairytale book name selection" loading="lazy" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="description">
                                <p>{t("projects.sprookjesboek.description")}</p>

                                <div id="gereedschap" className="tools">
                                    <h4> {t("projects.gereedschap.title")}</h4>
                                    <img src="/images/Javascript_logo_2.png" alt="logo JavaScript" />
                                    <img src="/images/openAI_logo_white.png" alt="logo OpenAI" />
                                    <img src="/images/Figma-logo_svg.svg" alt="logo Figma" />
                                </div>
                            </div>
                        </div>
                    </section>
                    <FlipAnimation containerRef={sprookjesboekRef} />
                </div>

                <section id="contact" className="section contact">
                    <h2>{t("contact.title")}</h2>

                    <a href="mailto:info@sanjazagers.com">{t("contact.email")}</a>

                    <a href="https://www.linkedin.com/in/sanjazagers" target="_blank" rel="noopener noreferrer">
                        {t("contact.linkedin")}
                    </a>
                    <div className="links-align">
                        <div className="social-links">
                            <a href="https://www.linkedin.com/in/sanjazagers/" target="_blank" rel="noopener noreferrer">
                                <img src="/images/LinkedIn_icon.png" alt="logo LinkedIn" />
                            </a>

                            <a href="/images/CV_Sanja_2023.pdf" target="_blank" rel="noopener noreferrer">
                                <img src="/images/cvPink.png" alt="logo CV" />
                            </a>
                        </div>
                    </div>
                </section>

                <footer>
                    <p>&copy; 2025 Sanja Zagers</p>
                </footer>
                <ScrollAnimations />
                <FlipAnimation containerRef={containerRef} />
            </div >
        </>
    );
}
