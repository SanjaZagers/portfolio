import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./eng.json";
import nl from "./dutch.json";

i18n
    .use(initReactI18next)
    .init({
        resources: {
            en: { translation: en },
            nl: { translation: nl }
        },
        lng: "nl",
        fallbackLng: "nl",
        interpolation: { escapeValue: false }
    });

export default i18n;
