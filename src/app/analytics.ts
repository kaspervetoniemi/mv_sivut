// @ts-nocheck

export const GA_MITTAUSTUNNUS = "G-6W22KH052Y";

let alustettu = false;

export function alustaAnalytics() {
  if (alustettu || typeof window === "undefined") return;
  if (!GA_MITTAUSTUNNUS || GA_MITTAUSTUNNUS === "G-XXXXXXXXXX") return;

  alustettu = true;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MITTAUSTUNNUS}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };

  window.gtag("js", new Date());
  window.gtag("config", GA_MITTAUSTUNNUS, {
    send_page_view: false,
  });
}

export function lahetaSivunNaytto(sivu: string) {
  if (!alustettu || typeof window.gtag !== "function") return;

  window.gtag("event", "page_view", {
    page_title: sivu,
    page_path: sivu === "etusivu" ? "/" : `/${sivu}`,
  });
}