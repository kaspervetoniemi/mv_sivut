// @ts-nocheck

import { useState, useEffect } from "react";
import { etusivuPopup } from "./shared";

export default function Popup({ navigate }) {
  const [tila, setTila] = useState("piilossa");
  const [sulkeutuu, setSulkeutuu] = useState(false);

  useEffect(() => {
    if (etusivuPopup && etusivuPopup.aktiivinen === false) return;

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
    const handleKeyDown = (e) => {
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

  function siirrySivulle(kohde) {
    sessionStorage.setItem("etusivuPopupTila", "pienennetty");
    setTila("pienennetty");
    if (navigate) navigate(kohde);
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
          aria-label="Avaa Vapauta voimavarasi -ilmoitus"
          title="Vapauta voimavarasi"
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
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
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

        <h2 className="otsikko popup-otsikko">Vapauta voimavarasi</h2>

        <p className="popup-teksti">
          <strong>Entä jos ensi maanantaina sinun ei tarvitsisikaan aloittaa alusta?</strong>
        </p>

        <p className="popup-teksti">
          Vapauta voimavarasi on henkilökohtainen psyykkisen valmennuksen ohjelma,
          jossa opit muuttamaan ajatteluasi ja rakentamaan arkeesi sopivia
          hyvinvointitottumuksia ilman jatkuvia kuureja tai suorittamista.
        </p>

       <div className="popup-napit">
          <button
            type="button"
            className="popup-nappi-roosa"
            onClick={() => siirrySivulle("ajanvaraus")}
          >
            Varaa maksuton tutustumiskeskustelu
          </button>

          <button
            type="button"
            className="popup-nappi-reuna"
            onClick={() => siirrySivulle("vapauta-voimavarasi")}
          >
            Lue lisää
          </button>
        </div>
      </div>
    </div>
  );
}