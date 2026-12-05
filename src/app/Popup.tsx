// @ts-nocheck

import { useState, useEffect } from "react";
import { etusivuPopup } from "./shared";
import type { Page } from "./App";

interface Props {
  navigate?: (p: Page) => void;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Popup({ navigate }: Props) {
  const [tila, setTila] = useState("piilossa");
  const [sulkeutuu, setSulkeutuu] = useState(false);
  const [sahkoposti, setSahkoposti] = useState("");
  const [lahetetaan, setLahetetaan] = useState(false);
  const [tilattu, setTilattu] = useState(false);
  const [virhe, setVirhe] = useState("");

  useEffect(() => {
    if (etusivuPopup?.aktiivinen === false) return;

    if (localStorage.getItem("mv_uutiskirje_tilattu") === "1") return;

    const tallennettuTila = sessionStorage.getItem("etusivuPopupTila");
    if (tallennettuTila === "pienennetty") {
      setTila("pienennetty");
      return;
    }

    const ajastin = setTimeout(() => {
      setTila("auki");
    }, etusivuPopup?.viiveMs || 4000);

    return () => clearTimeout(ajastin);
  }, []);

  useEffect(() => {
    if (tila !== "auki") return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") pienennaPopup();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [tila, sulkeutuu]);

  function avaaPopup() {
    setSulkeutuu(false);
    setTila("auki");
    sessionStorage.setItem("etusivuPopupTila", "auki");
  }

  function pienennaPopup() {
    if (sulkeutuu) return;
    setSulkeutuu(true);
    setTimeout(() => {
      setSulkeutuu(false);
      setTila("pienennetty");
      sessionStorage.setItem("etusivuPopupTila", "pienennetty");
    }, 320);
  }

  function avaaTietosuoja(e: React.MouseEvent) {
    e.preventDefault();
    pienennaPopup();
    if (navigate) navigate("tietosuojaseloste");
  }

  async function kasitteleTilaus(e: React.FormEvent) {
    e.preventDefault();
    setVirhe("");

    const osoite = sahkoposti.trim();
    if (!EMAIL_REGEX.test(osoite)) {
      setVirhe("Tarkista, että sähköpostiosoite on oikeassa muodossa.");
      return;
    }

    setLahetetaan(true);
    try {
      const kohdeUrl = etusivuPopup?.lomakeUrl?.trim();
      if (kohdeUrl) {
        const lomakeData = new URLSearchParams();
        lomakeData.append("fields[email]", osoite);
        lomakeData.append("ml-submit", "1");
        lomakeData.append("anticsrf", "true");

        const res = await fetch(kohdeUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
            Accept: "application/json",
          },
          body: lomakeData.toString(),
        });

        const data = await res.json();
        if (!res.ok || data?.success === false) {
          throw new Error("MailerLite hylkäsi tilauksen");
        }
      }

      localStorage.setItem("mv_uutiskirje_tilattu", "1");
      setTilattu(true);
      setSahkoposti("");
    } catch {
      setVirhe("Tilaus epäonnistui hetkellisesti. Yritä pian uudelleen.");
    } finally {
      setLahetetaan(false);
    }
  }

  if (tila === "piilossa") return null;

  /* ── PIENENNETTY KUVIO SIVUN OIKEASSA LAIDASSA ── */
  if (tila === "pienennetty") {
    return (
      <div className="popup-kieleke-wrap">
        <button
          type="button"
          className="popup-kieleke"
          onClick={avaaPopup}
          aria-label="Tilaa uutiskirje"
          title="Tilaa uutiskirje"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
        </button>
      </div>
    );
  }

  /* ── AVOIN POPUP-IKKUNA ── */
  return (
    <div
      className={`popup-tausta ${sulkeutuu ? "popup-sulkeutuu" : ""}`}
      onClick={pienennaPopup}
    >
      <div
        className={`popup-laatikko ${sulkeutuu ? "popup-sulkeutuu" : ""}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="popup-sulje"
          onClick={pienennaPopup}
          aria-label="Pienennä sivuun"
          title="Pienennä sivun reunaan"
        >
          ✕
        </button>

        <h2 className="otsikko popup-otsikko">
          {etusivuPopup?.otsikko || "Tilaa uutiskirje"}
        </h2>

        {tilattu ? (
          <div>
            <p className="popup-teksti">
              {etusivuPopup?.kiitosTeksti ||
                "Kiitos tilauksestasi! Tarkista vielä sähköpostisi mahdollista vahvistusviestiä varten."}
            </p>
            <div className="popup-napit">
              <button
                type="button"
                className="popup-nappi-roosa"
                onClick={pienennaPopup}
              >
                Sulje
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="popup-teksti">
              {etusivuPopup?.teksti ||
                "Liity sähköpostilistalle ja saat ensimmäisenä tiedon tulevista valmennuksista, vapaista ajoista sekä käytännön vinkeistä hyvinvointiin."}
            </p>

            <form onSubmit={kasitteleTilaus} className="popup-lomake" noValidate>
              <input
                type="email"
                value={sahkoposti}
                onChange={(e) => setSahkoposti(e.target.value)}
                placeholder={etusivuPopup?.paikkaTeksti || "Sähköpostiosoitteesi"}
                aria-label="Sähköpostiosoitteesi"
                className="popup-syote"
                required
              />

              {virhe && <p className="popup-virhe">{virhe}</p>}

              <p className="popup-tietosuoja">
                Tilaamalla hyväksyt{" "}
                <a href="#tietosuojaseloste" onClick={avaaTietosuoja}>
                  tietosuojaselosteen
                </a>{" "}
                mukaisen henkilötietojen käsittelyn.
              </p>

              <div className="popup-napit">
                <button
                  type="submit"
                  className="popup-nappi-roosa"
                  disabled={lahetetaan}
                >
                  {lahetetaan
                    ? "Liitytään..."
                    : etusivuPopup?.nappiTeksti || "Tilaa uutiskirje"}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}