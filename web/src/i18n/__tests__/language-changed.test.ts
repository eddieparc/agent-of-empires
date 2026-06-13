// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from "vitest";
import i18n, { i18nReady } from "../index";

describe("i18n language change", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("persists language choice to localStorage and html lang", async () => {
    await i18nReady;
    await i18n.changeLanguage("en");
    expect(localStorage.getItem("aoe-language")).toBe("en");
    expect(document.documentElement.lang).toBe("en");
    await i18n.changeLanguage("ko");
    expect(localStorage.getItem("aoe-language")).toBe("ko");
    expect(document.documentElement.lang).toBe("ko");
  });

  it("ignores unsupported languages", async () => {
    await i18nReady;
    localStorage.clear();
    document.documentElement.lang = "";
    await i18n.changeLanguage("fr");
    expect(localStorage.getItem("aoe-language")).toBe(null);
  });
});
