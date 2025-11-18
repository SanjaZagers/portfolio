import { useState } from "react";
import LanguageSwitcher from "./LanguageSwitch";

export default function Header() {

    return (
        <header>
            <nav className="navbar">
                <a href="#home">
                    <img src="/images/logoSanja_Z.png" alt="logo Sanja Zagers" />
                </a>

                <ul className="nav-menu">
                    <li className="nav-item">
                        <a href="#home" className="nav-link">home</a>
                    </li>
                    <li className="nav-item">
                        <a href="#klooigeld" className="nav-link" >projecten</a>
                    </li>
                    <li className="nav-item">
                        <a href="#contact" className="nav-link">contact informatie</a>
                    </li>
                    <li>
                        <LanguageSwitcher />
                    </li>
                </ul>
            </nav>
        </header>
    );
}
