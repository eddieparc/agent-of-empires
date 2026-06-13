import "i18next";
import type common from "./locales/en/common.json";
import type dashboard from "./locales/en/dashboard.json";
import type settings from "./locales/en/settings.json";
import type wizard from "./locales/en/wizard.json";
import type diff from "./locales/en/diff.json";
import type acp from "./locales/en/acp.json";
import type errors from "./locales/en/errors.json";

declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: "common";
    resources: {
      common: typeof common;
      dashboard: typeof dashboard;
      settings: typeof settings;
      wizard: typeof wizard;
      diff: typeof diff;
      acp: typeof acp;
      errors: typeof errors;
    };
    returnNull: false;
  }
}
