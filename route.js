// Only the three unlocalized entry points run this script. Explicit links
// always keep the visitor's selection, including when their browser differs.
(() => {
  const supported = ["ko", "en", "ja", "zh-Hans", "zh-Hant", "es", "pt-BR", "fr", "de", "it", "id", "th", "vi", "hi", "ar", "tr", "ru", "pl", "nl", "ms", "pt-PT", "sv", "da", "nb", "fi", "uk", "he"]
  const script = document.currentScript
  const find = tag => supported.find(code => code.toLowerCase() === tag.toLowerCase())
  const preferences = navigator.languages?.length ? navigator.languages : [navigator.language]
  for (const preference of preferences) {
    if (!preference) continue
    // Ignore BCP 47 extensions such as the numbering system. They should not
    // send a visitor with pt-BR-u-nu-latn to the Portuguese edition.
    const tag = preference.replace(/_/g, "-").replace(/-[a-z0-9]-.*/i, "")
    const [language] = tag.toLowerCase().split("-")
    let code = find(tag)
    if (!code && language === "zh") {
      const traditional = /-hant\b/i.test(tag) || (!/-hans\b/i.test(tag) && /-(tw|mo|hk)\b/i.test(tag))
      code = find(traditional ? "zh-Hant" : "zh-Hans")
    }
    if (!code && language === "pt") {
      code = (/-br\b/i.test(tag) && find("pt-BR")) || find("pt-PT") || find("pt-BR")
    }
    if (!code && (language === "no" || language === "nn")) code = find("nb")
    if (!code && language === "iw") code = find("he")
    if (!code && language === "in") code = find("id")
    if (!code) code = find(language)
    if (!code) continue
    if (code === "en") return
    const path = script.dataset.root + code + "/" + script.dataset.page + "/index.html"
    location.replace(new URL(path + location.hash, document.baseURI))
    return
  }
})()
