// @ts-nocheck

import { createContext, useContext, useState, useEffect } from "react";

export interface CookiePreferences {
  necessary: boolean;
  preferences: boolean;
  statistics: boolean;
}

type TabKey = "suostumus" | "tiedot" | "tietoja";

interface CookieContextType {
  preferences: CookiePreferences;
  hasDecided: boolean;
  acceptAll: () => void;
  rejectOptional: () => void;
  savePreferences: (prefs: CookiePreferences) => void;
  openSettings: () => void;
}

const STORAGE_KEY = "mv_cookie_consent_v3";
const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

const DEFAULT_PREFS: CookiePreferences = {
  necessary: true,
  preferences: false,
  statistics: false,
};

const CookieContext = createContext<CookieContextType>({
  preferences: DEFAULT_PREFS,
  hasDecided: false,
  acceptAll: () => {},
  rejectOptional: () => {},
  savePreferences: () => {},
  openSettings: () => {},
});

export function useCookieConsent() {
  return useContext(CookieContext);
}

export function CookieProvider({ children }: { children: React.ReactNode }) {
  const [preferences, setPreferences] = useState<CookiePreferences>(DEFAULT_PREFS);
  const [hasDecided, setHasDecided] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<TabKey>("suostumus");
  const [draft, setDraft] = useState<CookiePreferences>(DEFAULT_PREFS);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        const loaded: CookiePreferences = {
          necessary: true,
          preferences: Boolean(parsed.preferences),
          statistics: Boolean(parsed.statistics),
        };
        setPreferences(loaded);
        setDraft(loaded);
        setHasDecided(true);
        setIsOpen(false);
      } else {
        setHasDecided(false);
        setIsOpen(true);
        setActiveTab("suostumus");
      }
    } catch {
      setHasDecided(false);
      setIsOpen(true);
    }
  }, []);

  function persist(next: CookiePreferences) {
    setPreferences(next);
    setDraft(next);
    setHasDecided(true);
    setIsOpen(false);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ohitetaan jos localStorage ei ole käytettävissä
    }
  }

  function acceptAll() {
    persist({
      necessary: true,
      preferences: true,
      statistics: true,
    });
  }

  function rejectOptional() {
    persist({
      necessary: true,
      preferences: false,
      statistics: false,
    });
  }

  function savePreferences(prefs: CookiePreferences) {
    persist({
      necessary: true,
      preferences: Boolean(prefs.preferences),
      statistics: Boolean(prefs.statistics),
    });
  }

  function openSettings() {
    setDraft(preferences);
    setActiveTab("tiedot");
    setIsOpen(true);
  }

  return (
    <CookieContext.Provider
      value={{
        preferences,
        hasDecided,
        acceptAll,
        rejectOptional,
        savePreferences,
        openSettings,
      }}
    >
      {children}

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Evästeasetukset"
          className="evaste-tausta"
        >
          <div className="evaste-modaali">
            <div className="evaste-runko">
              {/* Vasen puoli: Logo */}
              <div className="evaste-vasen">
                <img
                  src={`${BASE}/mv_logo_lapinakuva.webp`}
                  alt="Maria Viitasalo"
                  className="evaste-logo"
                />
              </div>

              {/* Oikea puoli: Välilehdet & sisältö */}
              <div className="evaste-oikea">
                <div className="evaste-valilehdet" role="tablist">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === "suostumus"}
                    className={`evaste-tab ${activeTab === "suostumus" ? "aktiivinen" : ""}`}
                    onClick={() => setActiveTab("suostumus")}
                  >
                    Suostumus
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === "tiedot"}
                    className={`evaste-tab ${activeTab === "tiedot" ? "aktiivinen" : ""}`}
                    onClick={() => setActiveTab("tiedot")}
                  >
                    Evästeasetukset
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === "tietoja"}
                    className={`evaste-tab ${activeTab === "tietoja" ? "aktiivinen" : ""}`}
                    onClick={() => setActiveTab("tietoja")}
                  >
                    Tietoja
                  </button>

                  {hasDecided && (
                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      className="evaste-sulje"
                      aria-label="Sulje evästeasetukset"
                    >
                      ✕
                    </button>
                  )}
                </div>

                <div className="evaste-sisalto">
                  {activeTab === "suostumus" && (
                    <div>
                      <h3 className="otsikko evaste-otsikko">
                        Tämä sivusto käyttää evästeitä
                      </h3>
                      <p className="evaste-teksti">
                        Käytämme evästeitä sivuston perustoimintojen varmistamiseen,
                        kävijäliikenteen tilastointiin sekä ulkoisten sisältöjen
                        (kuten Google Maps -kartan) näyttämiseen. Voit hyväksyä
                        kaikki evästeet, sallia vain välttämättömät tai muokata
                        valintojasi Evästeasetukset-välilehdellä.
                      </p>
                    </div>
                  )}

                  {activeTab === "tiedot" && (
                    <div className="evaste-kategoriat">
                      <div className="evaste-valinta">
                        <div className="evaste-valinta-otsikko">
                          <strong>Välttämättömät</strong>
                          <span className="evaste-tila">Aina käytössä</span>
                        </div>
                        <p className="evaste-valinta-kuvaus">
                          Välttämättömät evästeet mahdollistavat sivuston
                          perustoiminnot ja evästevalintojesi tallentamisen.
                          Sivusto ei toimi kunnolla ilman näitä evästeitä.
                        </p>
                      </div>

                      <label className="evaste-valinta evaste-valinta-klikattava">
                        <div className="evaste-valinta-otsikko">
                          <strong>Ulkoiset sisällöt</strong>
                          <input
                            type="checkbox"
                            className="evaste-kytkin"
                            checked={draft.preferences}
                            onChange={(e) =>
                              setDraft({ ...draft, preferences: e.target.checked })
                            }
                          />
                        </div>
                        <p className="evaste-valinta-kuvaus">
                          Mahdollistaa sivuston ulkoiset upotukset, kuten Google Maps
                          -kartan ja ajanvarausnäkymän toiminnan.
                        </p>
                      </label>

                      <label className="evaste-valinta evaste-valinta-klikattava">
                        <div className="evaste-valinta-otsikko">
                          <strong>Tilastot</strong>
                          <input
                            type="checkbox"
                            className="evaste-kytkin"
                            checked={draft.statistics}
                            onChange={(e) =>
                              setDraft({ ...draft, statistics: e.target.checked })
                            }
                          />
                        </div>
                        <p className="evaste-valinta-kuvaus">
                          Tilastoevästeet (kuten Google Analytics) auttavat
                          ymmärtämään, miten kävijät käyttävät sivustoa keräämällä
                          tietoja anonyymisti.
                        </p>
                      </label>
                    </div>
                  )}

                  {activeTab === "tietoja" && (
                    <div>
                      <h3 className="otsikko evaste-otsikko">Mitä evästeet ovat?</h3>
                      <p className="evaste-teksti">
                        Evästeet ovat pieniä tekstitiedostoja, joita verkkosivusto
                        tallentaa laitteellesi käyttökokemuksen parantamiseksi.
                        Lain mukaan voimme tallentaa laitteellesi evästeitä, jos ne
                        ovat ehdottoman välttämättömiä sivuston toiminnan kannalta.
                        Kaikenlaisiin muihin evästeisiin tarvitsemme suostumuksesi.
                      </p>
                      <p className="evaste-teksti evaste-teksti-vali">
                        Voit muuttaa suostumustasi tai peruuttaa sen milloin tahansa
                        sivuston alareunan <strong>Evästeasetukset</strong>-linkistä.
                        Lisätietoja henkilötietojen käsittelystä löydät sivuston
                        Tietosuojaselosteesta.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Toimintopainikkeet */}
            <div className="evaste-napit">
              <button
                type="button"
                onClick={rejectOptional}
                className="nappi nappi-reunus"
              >
                Vain välttämättömät
              </button>

              {activeTab === "tiedot" ? (
                <button
                  type="button"
                  onClick={() => savePreferences(draft)}
                  className="nappi nappi-reunus"
                >
                  Tallenna valinnat
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setActiveTab("tiedot")}
                  className="nappi nappi-reunus"
                >
                  Valitse evästeet
                </button>
              )}

              <button
                type="button"
                onClick={acceptAll}
                className="nappi nappi-pinkki"
              >
                Hyväksy kaikki
              </button>
            </div>
          </div>
        </div>
      )}
    </CookieContext.Provider>
  );
}