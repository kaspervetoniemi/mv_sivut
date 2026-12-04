// @ts-nocheck

import { useState, useEffect } from "react";
import Home from "./pages/Home";
import Palvelut from "./pages/Palvelut";
import Hinnasto from "./pages/Hinnasto";
import Yhteystiedot from "./pages/Yhteystiedot";
import Ajanvaraus from "./pages/Ajanvaraus";
import Ryhmavalmennukset from "./pages/Ryhmavalmennukset";
import VapautaVoimavarasi from "./pages/VapautaVoimavarasi";
import Tietosuojaseloste from "./pages/Tietosuojaseloste";
import Nav from "./Nav";
import Footer from "./Footer";
import Popup from "./Popup";
import { CookieProvider } from "./CookieConsent";

export type Page =
  | "home"
  | "palvelut"
  | "hinnasto"
  | "yhteystiedot"
  | "ajanvaraus"
  | "ryhmavalmennukset"
  | "vapauta-voimavarasi"
  | "tietosuojaseloste";

const VALID_PAGES: Page[] = [
  "palvelut",
  "hinnasto",
  "yhteystiedot",
  "ajanvaraus",
  "ryhmavalmennukset",
  "vapauta-voimavarasi",
  "tietosuojaseloste",
];

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

function getPageFromUrl(): Page {
  const path = window.location.pathname;
  const withoutBase = path.startsWith(BASE) ? path.slice(BASE.length) : path;
  const slug = withoutBase.replace(/^\/+|\/+$/g, "") as Page;
  return VALID_PAGES.includes(slug) ? slug : "home";
}

export default function App() {
  const [page, setPage] = useState<Page>(getPageFromUrl);

  useEffect(() => {
    const handlePopState = () => setPage(getPageFromUrl());
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  function navigate(p: Page) {
    setPage(p);
    const nextUrl = `${BASE}/${p === "home" ? "" : p}`;
    window.history.pushState({}, "", nextUrl);
    window.scrollTo(0, 0);
  }

  return (
    <CookieProvider>
      <div>
        <Nav page={page} navigate={navigate} />

        {page !== "vapauta-voimavarasi" && <Popup navigate={navigate} />}

        <main className="sivu">
          {page === "home" && <Home navigate={navigate} />}
          {page === "palvelut" && <Palvelut navigate={navigate} />}
          {page === "hinnasto" && <Hinnasto navigate={navigate} />}
          {page === "yhteystiedot" && <Yhteystiedot navigate={navigate} />}
          {page === "ryhmavalmennukset" && <Ryhmavalmennukset navigate={navigate} />}
          {page === "vapauta-voimavarasi" && <VapautaVoimavarasi navigate={navigate} />}
          {page === "ajanvaraus" && <Ajanvaraus navigate={navigate} />}
          {page === "tietosuojaseloste" && <Tietosuojaseloste navigate={navigate} />}
        </main>

        <Footer navigate={navigate} />
      </div>
    </CookieProvider>
  );
}