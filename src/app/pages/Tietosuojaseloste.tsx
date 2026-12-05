// @ts-nocheck

import ScrollReveal from "../ScrollReveal";

export default function Tietosuojaseloste() {
  return (
    <div>
      {/* ── PAGE HEADER ── */}
      <div className="sivu-hero">
        <h1 className="otsikko">Tietosuojaseloste</h1>
      </div>

      {/* ── SISÄLTÖ ── */}
      <section className="osio osio-vaalea">
        <ScrollReveal>
          <div className="sisalto">
            <div className="minusta-teksti tietosuoja-palsta">
              <p>
                Tässä tietosuojaselosteessa kerrotaan, miten{" "}
                <strong>Tmi. Maria Hannele Viitasalo</strong> käsittelee
                asiakkaidensa, uutiskirjeen tilaajien sekä{" "}
                <strong>mariaviitasalo.fi</strong>-verkkosivuston kävijöiden
                henkilötietoja EU:n yleisen tietosuoja-asetuksen (GDPR) ja
                Suomen tietosuojalainsäädännön mukaisesti.
              </p>
              <p>
                <em>Päivitetty: 5.12.2026</em>
              </p>

              <h2 className="otsikko">1. Rekisterinpitäjä ja yhteystiedot</h2>
              <p>
                <strong>Tmi. Maria Hannele Viitasalo</strong>
                <br />
                Y-tunnus: 3360168-9
                <br />
                Osoite: Lampintie 2, 69300 Toholampi
                <br />
                Sähköposti: maria.viitasalo@cambridgeohjelma.fi
                <br />
                Puhelin: 045 840 2788
              </p>

              <h2 className="otsikko">
                2. Henkilötietojen käsittelyn tarkoitus ja oikeusperuste
              </h2>
              <p>
                Henkilötietoja käsitellään vain ennalta määriteltyihin ja
                asianmukaisiin käyttötarkoituksiin:
              </p>
              <ul className="palvelu-lista">
                <li>
                  <strong>Asiakassuhteen hoitaminen ja palveluiden toteuttaminen:</strong>{" "}
                  Hieronta- ja valmennuspalveluiden ajanvarausten hallinta,
                  asiakastapaamisten toteuttaminen, asiakaspalvelu sekä
                  laskutus (oikeusperuste: sopimus sekä lakisääteinen velvoite,
                  kuten kirjanpitolaki).
                </li>
                <li>
                  <strong>Hoidon ja valmennuksen turvallisuuden varmistaminen:</strong>{" "}
                  Asiakkaan antamien terveydentilaa tai hoidon esteitä koskevien
                  esitietojen käsittely palvelun turvalliseksi toteuttamiseksi
                  (oikeusperuste: asiakkaan nimenomainen suostumus).
                </li>
                <li>
                  <strong>Yhteydenottoihin vastaaminen:</strong> Sähköpostitse
                  tai puhelimitse lähetettyihin tiedusteluihin ja
                  soittopyyntöihin vastaaminen (oikeusperuste: rekisterinpitäjän
                  oikeutettu etu tai sopimusta edeltävät toimenpiteet).
                </li>
                <li>
                  <strong>Uutiskirje ja asiakasviestintä:</strong> Ajankohtaisten
                  uutisten, vapaiden aikojen ja valmennustietojen lähettäminen
                  uutiskirjeen tilanneille (oikeusperuste: rekisteröidyn
                  antama suostumus).
                </li>
                <li>
                  <strong>Verkkosivuston toiminta, tietoturva ja kehittäminen:</strong>{" "}
                  Sivuston teknisen toimivuuden ja tietoturvan varmistaminen
                  (oikeusperuste: oikeutettu etu) sekä sivuston käytön
                  tilastointi ja karttapalvelun näyttäminen (oikeusperuste:
                  rekisteröidyn evästesuostumus).
                </li>
              </ul>

              <h2 className="otsikko">
                3. Käsiteltävät henkilötiedot ja tietolähteet
              </h2>
              <p>
                Tiedot saadaan pääsääntöisesti rekisteröidyltä itseltään
                ajanvarauksen, sähköpostin, puhelinkeskustelun, asiakastapaamisen
                tai uutiskirjeen tilauslomakkeen yhteydessä. Lisäksi
                verkkosivuston käytöstä kerätään teknisiä tietoja evästeiden
                avulla kävijän valintojen mukaisesti.
              </p>
              <ul className="palvelu-lista">
                <li>
                  <strong>Perus- ja yhteystiedot:</strong> Nimi,
                  sähköpostiosoite, puhelinnumero ja mahdolliset
                  laskutustiedot.
                </li>
                <li>
                  <strong>Ajanvaraus- ja palvelutiedot:</strong> Varattu
                  palvelu, ajankohta sekä asiakkaan itse antamat hoidon tai
                  valmennuksen toteuttamisen kannalta tarpeelliset esitiedot
                  (esim. esteet hieronnalle tai valmennuksen tavoitteet).
                </li>
                <li>
                  <strong>Uutiskirjetiedot:</strong> Sähköpostiosoite,
                  tilausajankohta ja suostumuksen vahvistustiedot.
                </li>
                <li>
                  <strong>Tekniset ja analytiikkatiedot:</strong> Evästevalinnat,
                  selain- ja laitetiedot, sivulataukset sekä anonymisoitu tai
                  tekninen IP-osoitetieto.
                </li>
              </ul>
              <p>
                Yhteys- ja esitietojen antaminen on edellytys ajanvarauksen
                tekemiselle sekä hoidon tai valmennuksen turvalliselle
                toteuttamiselle. Henkilötietoja ei käytetä automaattiseen
                päätöksentekoon tai profilointiin.
              </p>

              <h2 className="otsikko">
                4. Kolmannen osapuolen palvelut ja tietojen siirrot
              </h2>
              <p>
                Henkilötietoja ei myydä eikä luovuteta ulkopuolisille
                suoramarkkinointitarkoituksiin. Palveluiden ja verkkosivuston
                toteuttamiseksi käytetään luotettavia teknisiä
                palveluntarjoajia (henkilötietojen käsittelijöitä):
              </p>
              <ul className="palvelu-lista">
                <li>
                  <strong>Ajanvaraus ja etävalmennukset (Microsoft Bookings ja Teams):</strong>{" "}
                  Ajanvaraus tapahtuu sivustolta avautuvan ulkoisen linkin
                  kautta Microsoft Bookings -varausjärjestelmässä, ja etä- sekä
                  ryhmävalmennukset toteutetaan Microsoft Teams -palvelun
                  kautta.
                </li>
                <li>
                  <strong>Uutiskirje (MailerLite):</strong> Uutiskirjelistaa ja
                  viestien lähetystä hallinnoidaan MailerLite-palvelussa (UAB
                  &ldquo;MailerLite&rdquo;, EU).
                </li>
                <li>
                  <strong>Verkkosivuston ylläpito ja tietoturva (Cloudflare):</strong>{" "}
                  Sivusto toimii Cloudflaren alustalla, joka käsittelee
                  verkkoliikenteen teknisiä tietoja sivuston nopeuden ja
                  tietoturvan varmistamiseksi.
                </li>
                <li>
                  <strong>Kävijäseuranta ja karttapalvelu (Google):</strong>{" "}
                  Sivustolla käytetään Google Analytics 4 -palvelua
                  kävijäliikenteen tilastointiin sekä Google Maps -upotusta
                  toimipaikan sijainnin esittämiseen.
                </li>
              </ul>
              <p>
                Osa palveluntarjoajista (kuten Google, Microsoft ja Cloudflare)
                voi käsitellä tietoja myös EU- tai ETA-alueen ulkopuolella,
                kuten Yhdysvalloissa. Näissä tilanteissa siirrot toteutetaan
                tietosuojalainsäädännön edellyttämillä suojatoimilla, kuten EU:n
                ja Yhdysvaltojen välisen tietosuojakehyksen (EU-U.S. Data
                Privacy Framework) tai EU:n komission hyväksymien
                vakiosopimuslausekkeiden (SCC) mukaisesti.
              </p>
              <p>
                Sivustolla olevien sosiaalisen median linkkien kautta siirryt
                kyseisten palveluntarjoajien omille alustoille, joihin
                sovelletaan niiden omia tietosuojakäytäntöjä.
              </p>

              <h2 className="otsikko">5. Tietojen säilytysaika ja suojaus</h2>
              <p>
                Henkilötietoja säilytetään vain niin kauan kuin se on tarpeen
                edellä mainittujen käyttötarkoitusten toteuttamiseksi tai
                lainsäädännön velvoitteiden täyttämiseksi:
              </p>
              <ul className="palvelu-lista">
                <li>
                  Asiakassuhteeseen ja kirjanpitoon liittyviä tietoja
                  säilytetään kirjanpitolain ja muun soveltuvan
                  lainsäädännön edellyttämän ajan.
                </li>
                <li>
                  Uutiskirjeen tilaajatietoja säilytetään, kunnes tilaaja
                  peruuttaa tilauksensa jokaisen viestin lopussa olevasta
                  linkistä tai ottamalla yhteyttä rekisterinpitäjään.
                </li>
                <li>
                  Yhteydenottoihin liittyvät viestit poistetaan, kun asia on
                  käsitelty loppuun eikä säilytykselle ole muuta perustetta.
                </li>
              </ul>
              <p>
                Tietoja suojataan huolellisesti asianmukaisin teknisin ja
                hallinnollisin toimenpitein. Verkkosivuston tietoliikenne on
                salattu (HTTPS), käytettävät palvelut on suojattu vahvoilla
                salasanoilla ja kaksivaiheisella tunnistautumisella, ja pääsy
                tietoihin on rajattu vain rekisterinpitäjälle.
              </p>

              <h2 className="otsikko">6. Evästeet ja kolmannen osapuolen upotukset</h2>
              <p>
                Verkkosivustolla käytetään evästeitä ja selaimen paikallista
                tallennustilaa sivuston toimivuuden varmistamiseksi,
                kävijäliikenteen tilastoimiseksi sekä karttaupotuksen
                näyttämiseksi:
              </p>
              <ul className="palvelu-lista">
                <li>
                  <strong>Välttämättömät evästeet ja tallennustiedot:</strong>{" "}
                  Tarvitaan sivuston perustoimintoihin, tietoturvaan sekä
                  kävijän tekemien evästevalintojen ja uutiskirjeikkunan tilan
                  tallentamiseen. Nämä ovat käytössä aina, eivätkä ne vaadi
                  erillistä suostumusta.
                </li>
                <li>
                  <strong>Tilasto- ja analytiikkaevästeet (Google Analytics 4):</strong>{" "}
                  Keräävät tietoa sivuston kävijämääristä ja käytetyimmistä
                  sivuista palvelun kehittämiseksi. Analytiikka käynnistetään
                  vain, jos hyväksyt tilastoevästeet evästebannerissa.
                </li>
                <li>
                  <strong>Toiminnalliset upotukset (Google Maps):</strong>{" "}
                  Yhteystiedot-sivulla oleva Google Maps -karttaupotus voi
                  asettaa Googlen evästeitä ja välittää teknisiä tietoja (kuten
                  IP-osoitteen) Googlelle kartan näyttämiseksi.
                </li>
              </ul>
              <p>
                Voit milloin tahansa muuttaa evästevalintojasi sivuston
                evästeasetuksista tai estää ja poistaa evästeet oman selaimesi
                asetuksista.
              </p>

              <h2 className="otsikko">7. Rekisteröidyn oikeudet</h2>
              <p>
                Sinulla on tietosuojalainsäädännön mukaisesti oikeus:
              </p>
              <ul className="palvelu-lista">
                <li>
                  tarkastaa, mitä henkilötietoja sinusta on tallennettu
                </li>
                <li>
                  pyytää virheellisten tai puutteellisten tietojen oikaisemista
                </li>
                <li>
                  pyytää tietojesi poistamista tai käsittelyn rajoittamista
                  tietyissä tilanteissa
                </li>
                <li>
                  vastustaa henkilötietojesi käsittelyä oikeutettuun etuun
                  perustuvissa tilanteissa
                </li>
                <li>
                  peruuttaa antamasi suostumus (esimerkiksi uutiskirjeen tai
                  evästeiden osalta) milloin tahansa
                </li>
                <li>
                  tehdä valitus valvontaviranomaiselle (Tietosuojavaltuutetun
                  toimisto, <strong>tietosuoja.fi</strong>), jos katsot, että
                  henkilötietojasi on käsitelty tietosuojalainsäädännön
                  vastaisesti.
                </li>
              </ul>
              <p>
                Kaikki tietosuojaan ja omien tietojen tarkastamiseen tai
                poistamiseen liittyvät pyynnöt voi lähettää sähköpostitse
                osoitteeseen{" "}
                <strong>maria.viitasalo@cambridgeohjelma.fi</strong>.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}