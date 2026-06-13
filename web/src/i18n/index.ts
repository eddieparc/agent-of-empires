import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { safeSetItem } from "../lib/safeStorage";
import enCommon from "./locales/en/common.json";
import enDashboard from "./locales/en/dashboard.json";
import enSettings from "./locales/en/settings.json";
import enWizard from "./locales/en/wizard.json";
import enDiff from "./locales/en/diff.json";
import enAcp from "./locales/en/acp.json";
import enErrors from "./locales/en/errors.json";
import koCommon from "./locales/ko/common.json";
import koDashboard from "./locales/ko/dashboard.json";
import koSettings from "./locales/ko/settings.json";
import koWizard from "./locales/ko/wizard.json";
import koDiff from "./locales/ko/diff.json";
import koAcp from "./locales/ko/acp.json";
import koErrors from "./locales/ko/errors.json";

declare global {
  interface Window {
    __AOE_LNG__?: string;
  }
}

export const SUPPORTED_LNGS = ["ko", "en"] as const;
export type SupportedLng = (typeof SUPPORTED_LNGS)[number];

function readInitialLng(): SupportedLng {
  const fromBootstrap = typeof window !== "undefined" ? window.__AOE_LNG__ : undefined;
  if (fromBootstrap === "ko" || fromBootstrap === "en") return fromBootstrap;
  return "ko";
}

const resources = {
  en: {
    common: enCommon,
    dashboard: enDashboard,
    settings: enSettings,
    wizard: enWizard,
    diff: enDiff,
    acp: enAcp,
    errors: enErrors,
  },
  ko: {
    common: koCommon,
    dashboard: koDashboard,
    settings: koSettings,
    wizard: koWizard,
    diff: koDiff,
    acp: koAcp,
    errors: koErrors,
  },
} as const;

export const i18nReady = i18n.use(initReactI18next).init({
  lng: readInitialLng(),
  fallbackLng: "en",
  defaultNS: "common",
  ns: ["common", "dashboard", "settings", "wizard", "diff", "acp", "errors"],
  resources,
  interpolation: { escapeValue: false },
  returnNull: false,
  react: { useSuspense: false },
});

i18n.on("languageChanged", (lng) => {
  if (lng !== "ko" && lng !== "en") return;
  try {
    safeSetItem("aoe-language", lng);
    document.documentElement.lang = lng;
  } catch {
    // Storage unavailable (privacy mode); language-bootstrap.js falls back to ko on reload.
  }
});

export default i18n;
