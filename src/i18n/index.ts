import i18n from "i18next"
import LanguageDetector from "i18next-browser-languagedetector"
import { initReactI18next } from "react-i18next"

import { en } from "@/i18n/resources/en"
import { es } from "@/i18n/resources/es"

function withNamespaceAliases<T extends Record<string, Record<string, unknown>>>(resource: T) {
  return Object.fromEntries(
    Object.entries(resource).map(([namespace, value]) => [
      namespace,
      {
        ...value,
        [namespace]: value,
      },
    ]),
  )
}

const namespaces = ["common", "nav", "auth", "dashboard", "guide", "tracker", "plans", "troubleshooting", "settings", "notFound"] as const

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: withNamespaceAliases(en),
      es: withNamespaceAliases(es),
    },
    fallbackLng: "en",
    supportedLngs: ["en", "es"],
    defaultNS: "common",
    fallbackNS: [...namespaces],
    ns: [...namespaces],
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ["localStorage", "navigator", "htmlTag"],
      caches: ["localStorage"],
    },
  })

export default i18n
