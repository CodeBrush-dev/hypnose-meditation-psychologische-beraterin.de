// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.hypnose-meditation-psychologische-beraterin.de",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.hypnose-meditation-psychologische-beraterin.de/","title_tag":"Hypnose & Meditation München | Maitri Lorenzo-Ventura","meta_description":"Hypnose, Meditation, Lebensberatung und Coaching in München & Gauting. Psychologische Beratung, Entspannung, Burnout-Hilfe und Stressbewältigung."},{"page_url":"https://www.hypnose-meditation-psychologische-beraterin.de/hypnose-meditation-psychologische","title_tag":"Psychologische Beraterin München | Hypnose & Coaching","meta_description":"Psychologische Beratung, Hypnose und Coaching in München & Gauting. Unterstützung bei Lebenskrisen, Stressbewältigung, Sinnfindung und Burnout-Hilfe."},{"page_url":"https://www.hypnose-meditation-psychologische-beraterin.de/hypnose-meditation-beraterin","title_tag":"Psychologische Beraterin München | Lebensberatung","meta_description":"Psychologische Beraterin in München & Gauting. Lösungsorientierte Lebensberatung, Coaching, Stressbewältigung und Unterstützung in persönlichen Krisen."},{"page_url":"https://www.hypnose-meditation-psychologische-beraterin.de/coaching-lebensberaterin-muenchen","title_tag":"Coaching & Lebensberatung München | Maitri","meta_description":"Coaching und Lebensberatung in München & Gauting. Hilfe zur Selbsthilfe bei beruflichen und privaten Konflikten, Stressbewältigung und Burnout-Prävention."},{"page_url":"https://www.hypnose-meditation-psychologische-beraterin.de/muenchen-hypnose-coaching","title_tag":"Hypnose Coaching München | Hypnose Therapie","meta_description":"Hypnose Coaching in München & Gauting. Hypnose-Therapie bei Burnout, Stress, Schmerzen, Ängsten und für Sinnfindung, Zielerreichung und Entspannung."},{"page_url":"https://www.hypnose-meditation-psychologische-beraterin.de/meditation-entspannung-muenchen","title_tag":"Meditation & Entspannung München | Stressabbau","meta_description":"Meditation und Entspannung in München & Gauting. Achtsamkeit, Atemübungen, Entspannungsverfahren zur Stressbewältigung, Burnout-Hilfe und mehr Gelassenheit."},{"page_url":"https://www.hypnose-meditation-psychologische-beraterin.de/copy-of-seminars-workshops","title_tag":"Seminare & Workshops München | Coaching & Meditation","meta_description":"Seminare und Workshops in München & Gauting zu Coaching, Meditation, Stressbewältigung, Sinnfindung und persönlicher Entwicklung mit Maitri."},{"page_url":"https://www.hypnose-meditation-psychologische-beraterin.de/ueber-may-maya-maitri-mahametta","title_tag":"Maitri Lorenzo-Ventura München | Hypnose & Coaching","meta_description":"Über Maitri Lorenzo-Ventura in München. Psychologische Beraterin für Hypnose, Meditation, Coaching, Lebensberatung und Entspannung in München & Gauting."},{"page_url":"https://www.hypnose-meditation-psychologische-beraterin.de/links-mahametta-geoviva","title_tag":"Links | Hypnose, Meditation & Coaching München","meta_description":"Links zu Partnern von Maitri Lorenzo-Ventura in München. Angebote zu Massage, Meditation, Hypnose, Coaching, Seminaren und spirituellen Reisen."}],"keywords":["Hypnose München und Gauting","Meditation München und Gauting","Psychologische Beraterin München und Gauting","Lebensberatung München und Gauting","Entspannung München und Gauting","Coaching München und Gauting","Hypnose Therapie München und Gauting","Stressbewältigung München und Gauting","Burnout Hilfe München und Gauting","Sinnfindung München und Gauting"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.hypnose-meditation-psychologische-beraterin.de/#localbusiness",
  "name": "Hypnose, Meditation, Coaching - Psychologische Beraterin München",
  "url": "https://www.hypnose-meditation-psychologische-beraterin.de/",
  "image": [
    "https://static.wixstatic.com/media/ea2f23_e1386a25229c4cb0b03f4864a12b7a12~mv2.png/v1/fill/w_50,h_50,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Logo%20png%20cut2.png",
    "https://www.hypnose-meditation-psychologische-beraterin.de/quality_auto/Logo%20png%20cut2.png",
    "https://static.wixstatic.com/media/ea2f23_bd5f640851fd45488efc6f6133dc0dd9~mv2.jpg/v1/fill/w_1241,h_975,al_c/ea2f23_bd5f640851fd45488efc6f6133dc0dd9~mv2.jpg"
  ],
  "logo": "https://static.wixstatic.com/media/ea2f23_e1386a25229c4cb0b03f4864a12b7a12%7Emv2.png/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/ea2f23_e1386a25229c4cb0b03f4864a12b7a12%7Emv2.png",
  "description": "Hypnose, Coaching, Lebensberatung, Meditation und Entspannung in München (Sendlinger Tor). Psychologische Beraterin bietet Hypnose-Coaching, Meditation, Workshops und lösungsorientierte Unterstützung auf Deutsch, Englisch und Spanisch.",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Holzstraße 4",
    "addressLocality": "München",
    "postalCode": "80469",
    "addressCountry": "DE"
  },
  "telephone": "+49 1577 157 6353",
  "email": "maitrikarma@gmail.com",
  "areaServed": [
    {
      "@type": "City",
      "name": "München"
    },
    {
      "@type": "AdministrativeArea",
      "name": "Bayern"
    },
    {
      "@type": "Country",
      "name": "Deutschland"
    }
  ],
  "priceRange": "€€",
  "founder": {
    "@type": "Person",
    "name": "Maitri Lorenzo-Ventura",
    "description": "Psychologische Beraterin, Hypnotiseurin, Meditationsleiterin, Coach und Seminarleiterin mit internationaler Erfahrung. Bietet Beratungen, Hypnose, Meditation, Coaching und Workshops in München sowie weltweit.",
    "jobTitle": "Psychologische Beraterin & Coach"
  },
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "contactType": "customer service",
      "telephone": "+49 1577 157 6353",
      "email": "maitrikarma@gmail.com",
      "availableLanguage": [
        "Deutsch",
        "English",
        "Español"
      ]
    }
  ],
  "sameAs": [],
  "knowsLanguage": [
    "de",
    "en",
    "es"
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Leistungen",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Psychologische Beratung",
          "description": "Lösungsorientierte psychologische Beratung für psychisch gesunde Menschen mit konkreten Lebensproblemen, z. B. bei persönlichen Krisen, Konflikten in Familie, Beruf oder Partnerschaft."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Coaching / Lebensberatung",
          "description": "Zeitlich begrenztes Coaching und Lebensberatung als Hilfe zur Selbsthilfe zur Klärung von Lebenszielen, Entscheidungsfindung und persönlicher Weiterentwicklung."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Hypnose & Hypnose-Coaching",
          "description": "Hypnose und Hypnose-Coaching zur Unterstützung bei Themen wie Depressionen und Burn-out, Rückführung, Schmerzbehandlung, Sinnfindung im Leben und Zielerreichung, außerhalb der Heilkunde."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Meditation & Entspannung",
          "description": "Anleitung und Begleitung bei Meditation, Entspannungsverfahren, Atemübungen sowie Methoden wie Progressiver Muskelentspannung und Autogenem Training zum Stressabbau und zur Stärkung des Wohlbefindens."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Seminare & Workshops",
          "description": "Workshops und Seminare zu Themen wie Lebensveränderung und Die Kraft des Geistes zur persönlichen Entwicklung und Stärkung mentaler Ressourcen."
        }
      }
    ]
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
