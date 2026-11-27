// @ts-nocheck

import ScrollReveal from "../ScrollReveal";

const BOOKING_URL =
  "https://bookings.cloud.microsoft/book/CambridgeValmentajaMariaViitasalo@cambridgeohjelma.fi/?ismsaljsauthenabled=true";

export default function Ryhmavalmennukset() {
  return (
    <div>
      <style>{`
        .ryhma-sivu-wrap {
          display: flex;
          flex-direction: column;
        }

        .ryhma-aloitus-sisalto::after {
          content: "";
          display: table;
          clear: both;
        }

        .ryhma-varaus-kortti {
          position: static;
          float: right;
          width: 380px;
          max-width: 100%;
          margin: 0 0 1.75rem 2.5rem;
        }

        .ryhma-varaus-mobiili-osio {
          display: none;
        }

        @media (max-width: 860px) {
          .ryhma-varaus-kortti {
            float: none;
            width: 100%;
            margin: 2rem 0 0;
          }
        }
      `}</style>

      <div className="sivu-hero">
        <h1 className="otsikko">Ryhmävalmennukset</h1>
      </div>

      <div className="ryhma-sivu-wrap">
        {/* ── 1. ALOITUS + AJANVARAUSLAATIKKO (VAALEA) ── */}
        <section className="osio osio-vaalea">
          <ScrollReveal>
            <div className="sisalto ryhma-aloitus-sisalto">
              <div className="varaus-kortti ryhma-varaus-kortti">
                <div className="varaus-ikoni">📅</div>
                <h2 className="otsikko varaus-otsikko">Siirry ajanvarauskalenteriin</h2>
                <p className="varaus-teksti">
                  Ilmoittaudu ryhmävalmennukseen helposti Microsoft Bookings
                  -varausjärjestelmän kautta. Saat vahvistuksen ilmoittautumisestasi
                  heti sähköpostiisi.
                </p>
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nappi nappi-pinkki varaus-nappi"
                >
                  <span>Avaa varauskalenteri</span>
                  <svg
                    width="18"
                    height="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                </a>
              </div>

              <div>
                <h2 className="otsikko" style={{ marginBottom: "1.25rem" }}>
                  Neljän viikon starttivalmennus painonpudottajille
                </h2>

                <p className="palvelu-kuvaus">
                  <strong>Ota ensimmäinen askel kohti kevyempää oloa!</strong>
                </p>
                <p className="palvelu-kuvaus">
                  <strong>Uudet ryhmävalmennukset starttaavat tammikuussa 2027!</strong>
                </p>
                <p className="palvelu-kuvaus">
                  Haluaisitko pudottaa painoa, mutta kaipaat selkeää suunnitelmaa,
                  konkreettisia ohjeita ja valmentajan tukea?
                </p>
                <p className="palvelu-kuvaus">
                  Tule mukaan ryhmään, jotta tällä kertaa sinun ei tarvitsisikaan tehdä
                  kaikkea yksin!
                </p>
                <p className="palvelu-kuvaus">
                  Neljän viikon starttivalmennus tarjoaa sinulle selkeän ja
                  tavoitteellisen aloituksen painonpudotukseen. Sinun ei tarvitse itse
                  miettiä, mitä ja kuinka paljon söisit, vaan saat selkeät ruokailuohjeet
                  jokaiselle viikolle.
                </p>
                <p className="palvelu-kuvaus">
                  Valmennuksessa etenemme Cambridge-taso-ohjelman mukaisesti hyödyntäen
                  painonpudotukseen suunniteltuja Cambridge-ateriankorvikkeita sekä
                  tavallisia, terveellisiä ruoka-aineita. Näiden avulla muodostamme
                  hallitun energiavajeen.
                </p>
                <p className="palvelu-kuvaus">
                  Neljän viikon painonpudotustavoitteena on 4–6 kiloa. Tulokset ovat
                  yksilöllisiä ja riippuvat lähtötilanteestasi.
                </p>
                <p className="palvelu-kuvaus">
                  Tapaamme viikoittain etänä Teams-palvelun kautta. Matkan aikana saat
                  valmentajan tuen lisäksi ryhmän kannustuksen ja vertaistuen.
                </p>
                <p className="palvelu-kuvaus">
                  Harjoittelemme myös painonhallintaa, sillä tärkeää ei ole ainoastaan
                  painon pudottaminen, vaan myös saavutetun tuloksen ylläpitäminen.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* ── 2. SISÄLTÖ & STARTTIRYHMÄT (PINKKI) ── */}
        <section className="osio osio-pinkki">
          <ScrollReveal>
            <div className="sisalto">
              <div className="ruudukko-2 ryhma-ruudukko">
                <div>
                  <h2 className="otsikko" style={{ marginBottom: "1.25rem" }}>
                    Mitä valmennus sisältää?
                  </h2>
                  <ul className="palvelu-lista">
                    <li>Neljän viikon ohjatun Cambridge-painonpudotusohjelman</li>
                    <li>Neljä viikoittaista ryhmävalmennusta</li>
                    <li>Viidennen valmennustapaamisen painonhallintajakson jälkeen</li>
                    <li>Ohjelmaan kuuluvat Cambridge-ateriankorvikkeet</li>
                    <li>Selkeät viikoittaiset ruokailuohjeet</li>
                    <li>Ohjausta ruokailutottumuksiin ja painonhallintaan</li>
                    <li>Valmentajan tuen ja ryhmän vertaistuen</li>
                  </ul>
                </div>

                <div>
                  <h2 className="otsikko" style={{ marginBottom: "1.25rem" }}>
                    Valitse sinulle sopiva starttiryhmä
                  </h2>
                  <ul className="palvelu-lista">
                    <li>
                      <strong>To 14.1.2027 klo 18</strong> – ilmoittautuminen viimeistään
                      7.1.2027
                    </li>
                    <li>
                      <strong>To 28.1.2027 klo 18</strong> – ilmoittautuminen viimeistään
                      21.1.2027
                    </li>
                    <li>
                      <strong>Ti 30.3.2027 klo 18</strong> – ilmoittautuminen viimeistään
                      19.3.2027
                    </li>
                  </ul>
                  <p className="palvelu-kuvaus">
                    Valmennukset toteutetaan pienryhmissä, ja kuhunkin ryhmään otetaan
                    enintään kahdeksan osallistujaa. Voit osallistua valmennukseen
                    asuinpaikkakunnastasi riippumatta.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* ── 3. HINTA & ILMOITTAUTUMINEN (VAALEA) ── */}
        <section className="osio osio-vaalea">
          <ScrollReveal>
            <div className="sisalto">
              <div className="ruudukko-2 ryhma-ruudukko">
                <div>
                  <h2 className="otsikko" style={{ marginBottom: "1.25rem" }}>
                    Valmennuksen hinta ja tuotteiden tilaaminen
                  </h2>
                  <p className="palvelu-kuvaus">
                    Valmennuksen kokonaishinta on <strong>497 € (sis. alv)</strong>.
                  </p>
                  <p className="palvelu-kuvaus">
                    Hinta sisältää kaikki viisi valmennustapaamista sekä neljän viikon
                    ohjelmaan kuuluvat Cambridge-tuotteet.
                  </p>
                  <p className="palvelu-kuvaus">
                    Valmennuspaketti ostetaan verkkokaupasta valmentajan antamien ohjeiden
                    mukaisesti. Tuotteet toimitetaan valitsemaasi Postin automaattiin tai
                    vaihtoehtoisesti kotiinkuljetuksella.
                  </p>
                  <p className="palvelu-kuvaus">
                    Tuotteiden toimitusaika on noin 2–3 arkipäivää. Huomioithan tilausta
                    tehdessäsi myös viikonloput ja mahdolliset pyhäpäivät, jotta tuotteet
                    ovat sinulla valmennuksen aloituspäivään mennessä.
                  </p>
                </div>

                <div>
                  <h2 className="otsikko" style={{ marginBottom: "1.25rem" }}>
                    Ilmoittautuminen ja valmennukseen valmistautuminen
                  </h2>
                  <p className="palvelu-kuvaus">
                    Ilmoittaudu valitsemaasi starttiryhmään viereisen yhteydenottolomakkeen
                    kautta.
                  </p>
                  <p className="palvelu-kuvaus">
                    Ilmoittautumisen jälkeen olen sinuun henkilökohtaisesti yhteydessä
                    puhelimitse. Käymme yhdessä läpi valmennukseen tarvittavat esitiedot,
                    ja saat tarkemmat ohjeet valmennuspaketin ostamiseen sekä valmennukseen
                    valmistautumiseen.
                  </p>
                  <p className="palvelu-kuvaus">
                    Ilmoittauduthan hyvissä ajoin, jotta saat Cambridge-tuotteet itsellesi
                    ennen valmennuksen aloituspäivää.
                  </p>
                  <p className="palvelu-kuvaus">
                    Voit myös kysyä lisätietoja valmennuksesta ennen ilmoittautumista
                    viereisen yhteydenottolomakkeen kautta.
                  </p>
                  <p className="palvelu-kuvaus">
                    Miltä tuntuisi aloittaa painonpudotus selkeän suunnitelman, valmentajan
                    tuen ja kannustavan ryhmän kanssa?
                  </p>
                  <p className="palvelu-kuvaus">
                    Sinun ei tarvitse osata kaikkea valmiiksi. Riittää, että olet valmis
                    ottamaan ensimmäisen askeleen.
                  </p>
                  <p className="palvelu-kuvaus">
                    <strong>Tervetuloa mukaan!</strong>
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>
      </div>
    </div>
  );
}