// @vitest-environment jsdom
import { describe, it, expect } from "vitest";
import i18n, { i18nReady, SUPPORTED_LNGS } from "../index";

describe("i18n bootstrap", () => {
  it("initializes and exposes supported languages", async () => {
    await i18nReady;
    expect(SUPPORTED_LNGS).toContain("ko");
    expect(SUPPORTED_LNGS).toContain("en");
    expect(i18n.language).toMatch(/^(ko|en)$/);
  });

  it("registers all 7 namespaces for both locales", async () => {
    await i18nReady;
    const expected = ["common", "dashboard", "settings", "wizard", "diff", "acp", "errors"];
    for (const ns of expected) {
      expect(i18n.hasResourceBundle("ko", ns)).toBe(true);
      expect(i18n.hasResourceBundle("en", ns)).toBe(true);
    }
  });
});
