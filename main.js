(() => {
  const MANUAL_URL =
    "https://my.feishu.cn/wiki/HD12wndKEiqO11ksHjGcw0wK6vg";

  const copy = {
    zh: {
      brandMark: "泰沃尔",
      headline: "多平台直播间的智能中控",
      lede: "一套助手，协同多平台直播间操作与场控节奏。",
      cta: "查看产品手册与下载",
      foot: "智能直播中控助手",
      switchTo: "EN",
      htmlLang: "zh-CN",
    },
    en: {
      brandMark: "TAIVOL",
      headline: "Smart control for multi-platform livestream rooms",
      lede: "One assistant to coordinate room operations and pacing across platforms.",
      cta: "Product manual & downloads",
      foot: "Intelligent livestream control assistant",
      switchTo: "中文",
      htmlLang: "en",
    },
  };

  const manualLink = document.getElementById("manualLink");
  const langSwitch = document.getElementById("langSwitch");
  const hero = document.querySelector(".hero");
  const foot = document.querySelector(".foot");

  if (manualLink) {
    manualLink.href = MANUAL_URL;
    if (MANUAL_URL.startsWith("#")) {
      manualLink.removeAttribute("target");
    }
  }

  const stored = localStorage.getItem("taivol-lang");
  const initial =
    stored === "en" || stored === "zh"
      ? stored
      : navigator.language.toLowerCase().startsWith("zh")
        ? "zh"
        : "en";

  const apply = (lang) => {
    const t = copy[lang];
    document.documentElement.lang = t.htmlLang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && t[key]) el.textContent = t[key];
    });
    const label = langSwitch?.querySelector("[data-lang-label]");
    if (label) label.textContent = t.switchTo;
    localStorage.setItem("taivol-lang", lang);
  };

  apply(initial);

  langSwitch?.addEventListener("click", () => {
    const next = localStorage.getItem("taivol-lang") === "zh" ? "en" : "zh";
    hero?.classList.add("is-switching");
    foot?.classList.add("is-switching");
    apply(next);
    window.setTimeout(() => {
      hero?.classList.remove("is-switching");
      foot?.classList.remove("is-switching");
    }, 350);
  });
})();
