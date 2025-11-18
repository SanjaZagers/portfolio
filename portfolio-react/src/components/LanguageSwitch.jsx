import { useTranslation } from "react-i18next";
import i18n from "i18next";

export default function LanguageSwitcher() {
    const { t } = useTranslation();

    console.log(i18n.t("contact.title"));

    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
    };

    return (
        <div style={{ position: "fixed", top: "1rem", right: "1rem", zIndex: 1000 }}>
            <button onClick={() => changeLanguage("nl")} style={{ marginRight: "0.5rem" }}>NL</button>
            <button onClick={() => changeLanguage("en")}>EN</button>
        </div>
    );
}