// @ts-nocheck

import { useEffect } from "react";
import type { Page } from "../App";
import ScrollReveal from "../ScrollReveal";

interface Props {
  navigate: (p: Page) => void;
}

export default function VapautaVoimavarasi({ navigate }: Props) {
  useEffect(() => {
    document.title = "Vapauta voimavarasi – Psyykkinen valmennus | Maria Viitasalo";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        "content",
        "Vapauta voimavarasi on henkilökohtainen psyykkisen valmennuksen ohjelma pysyvään elämäntapamuutokseen ilman jatkuvaa aloittamista alusta."
      );
    }
  }, []);

  return (
    <div>
      <div className="sivu-hero">
        <h1 className="otsikko">Vapauta voimavarasi</h1>
      </div>

      {/* ── ALOITUS ── */}
      <section className="osio osio-vaalea">
        <ScrollReveal>
          <div className="sisalto">
            <div className="ryhma-kortti">
              <h2 className="otsikko">
                Entä jos ensi maanantaina sinun ei tarvitsisikaan aloittaa alusta?
              </h2>

              <p className="palvelu-kuvaus">
                <strong>Oletko kyllästynyt aloittamaan elämäntapamuutoksen aina uudelleen?</strong>
              </p>
              <p className="palvelu-kuvaus">
                Tiedät kyllä, mitä sinun pitäisi tehdä. Pitäisi syödä paremmin, liikkua
                enemmän, nukkua riittävästi ja pitää huolta itsestäsi.
              </p>
              <p className="palvelu-kuvaus">Ja olet yrittänytkin. Monta kertaa.</p>
              <p className="palvelu-kuvaus">
                Ehkä olet aloittanut uuden ruokavalion, innostunut liikuntahaasteesta tai
                päättänyt, että nyt pistät koko elämäsi kuntoon. Aluksi kaikki sujuu hyvin,
                kunnes tulee kiireinen työviikko, perhejuhlat, sairastuminen tai ihan tavallinen
                arki ja vähitellen vanhat tavat palaavat.
              </p>
              <p className="palvelu-kuvaus">Sitten ajattelet taas:</p>
              <p className="palvelu-kuvaus">
                <em>
                  <strong>Ensi maanantaina aloitan uudestaan.</strong>
                </em>
              </p>
              <p className="palvelu-kuvaus">
                Mutta entä jos ongelma ei olekaan siinä, mitä teet, vaan siinä, miten ajattelet
                muutoksesta?
              </p>
              <p className="palvelu-kuvaus">
                Entä jos sinun ei tarvitsisikaan aloittaa enää yhtäkään kuuria? Pysyvä muutos
                ei vaadi täydellistä elämää, vaan se vaatii pieniä päätöksiä, jotka sopivat juuri
                sinun elämääsi.
              </p>
              <p className="palvelu-kuvaus">
                Vapauta voimavarasi on henkilökohtainen psyykkisen valmennuksen
                ohjelma, jossa opit muuttamaan ajatteluasi, rakentamaan itsellesi sopivia
                hyvinvointitottumuksia ja etenemään kohti tavoitteitasi ilman jatkuvaa
                aloittamista alusta.
              </p>

              <button
                type="button"
                onClick={() => navigate("ajanvaraus")}
                className="nappi nappi-pinkki"
              >
                Varaa maksuton tutustumiskeskustelu
              </button>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ── KUULOSTAAKO TUTULTA? ── */}
      <section className="osio osio-pinkki">
        <ScrollReveal>
          <div className="sisalto">
            <div className="ryhma-kortti">
              <h2 className="otsikko">Kuulostaako tutulta?</h2>

              <ul className="palvelu-lista">
                <li>
                  Aloitat elämäntapamuutoksen innolla, mutta muutaman viikon kuluttua motivaatio
                  hiipuu.
                </li>
                <li>
                  Tiedät, mikä olisi sinulle hyväksi, mutta et saa muutoksia pysymään.
                </li>
                <li>
                  Yksi herkuttelupäivä tai väliin jäänyt liikuntakerta saa sinut tuntemaan, että
                  olet epäonnistunut.
                </li>
                <li>
                  Huolehdit kyllä muista, mutta omat tarpeesi jäävät helposti viimeiseksi.
                </li>
                <li>
                  Olet kokeillut erilaisia ruokavalioita ja kuureja, mutta kaipaat jotain, mikä
                  toimisi myös tavallisessa arjessa.
                </li>
                <li>
                  Huomaat olevasi itsellesi paljon ankarampi kuin kenellekään muulle.
                </li>
              </ul>

              <p className="palvelu-kuvaus">
                Jos tunnistit itsesi, haluan sinun tietävän yhden asian.
              </p>
              <p className="palvelu-kuvaus">
                <strong>
                  Sinun ei tarvitse yrittää kovempaa. Sinun kannattaa kokeilla toisenlaista
                  tapaa.
                </strong>
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ── MITÄ JOS VOISIT ONNISTUA ILMAN JATKUVAA SUORITTAMISTA? ── */}
      <section className="osio osio-vaalea">
        <ScrollReveal>
          <div className="sisalto">
            <div className="ryhma-kortti">
              <h2 className="otsikko">
                Mitä jos voisit onnistua ilman jatkuvaa suorittamista?
              </h2>

              <p className="palvelu-kuvaus">
                Kuvittele hetki arkea, jossa sinun ei tarvitse miettiä, oletko ollut tänään
                riittävän hyvä vaan voit syödä juhlapäivänä palan kakkua ilman syyllisyyttä.
                Voit jättää joskus lenkin väliin ajattelematta, että kaikki on pilalla.
              </p>
              <p className="palvelu-kuvaus">
                Voit tehdä itsellesi hyviä valintoja silloinkin, kun elämä ei mene
                suunnitelmien mukaan ja ennen kaikkea voit huomata, että pystyt muuttamaan
                tapojasi ilman jatkuvaa taistelua itsesi kanssa.
              </p>
              <p className="palvelu-kuvaus">
                Pikkuhiljaa hyvinvoinnista tulee luonteva osa elämääsi eikä erillinen
                projekti, joka aloitetaan joka maanantai tai aina huomenna uudestaan.
              </p>
              <p className="palvelu-kuvaus">
                <strong>Juuri tätä kohti Vapauta voimavarasi -valmennuksessa kuljetaan.</strong>
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ── MUUTOS ALKAA AJATUKSISTASI ── */}
      <section className="osio osio-pinkki">
        <ScrollReveal>
          <div className="sisalto">
            <div className="ryhma-kortti">
              <h2 className="otsikko">
                Muutos alkaa ajatuksistasi, ei uudesta ruokavaliosta
              </h2>

              <p className="palvelu-kuvaus">
                Moni elämäntapamuutos alkaa listalla asioista, joita pitää tehdä. Syö tätä tai
                vältä tuota. Liiku näin monta kertaa viikossa.
              </p>
              <p className="palvelu-kuvaus">
                Mutta harvemmin pysähdytään kysymään:{" "}
                <em>
                  Miksi minun on niin vaikea pitää kiinni asioista, joita oikeasti haluan?
                </em>
              </p>
              <p className="palvelu-kuvaus">
                Tähän kysymykseen lähdemme yhdessä etsimään vastauksia. Valmennuksessa emme
                pyri muuttamaan koko elämääsi yhdellä kertaa.
              </p>
              <p className="palvelu-kuvaus">
                Sen sijaan tutkimme ajatusmallejasi, tunnistamme muutosta jarruttavia
                uskomuksia ja rakennamme pieniä, realistisia tekoja, joita pystyt
                toteuttamaan omassa arjessasi.
              </p>
              <p className="palvelu-kuvaus">
                <strong>
                  Kun opit ajattelemaan itsestäsi uudella tavalla, myös toimintasi voi alkaa
                  muuttua.
                </strong>
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ── MITÄ VOIT SAADA VALMENNUKSESTA? ── */}
      <section className="osio osio-vaalea">
        <ScrollReveal>
          <div className="sisalto">
            <div className="ryhma-kortti">
              <h2 className="otsikko">Mitä voit saada valmennuksesta?</h2>

              <h3 className="otsikko palvelu-alaotsikko">
                1. Vapautta jatkuvasta aloittamisesta
              </h3>
              <p className="palvelu-kuvaus">
                Opit rakentamaan muutosta niin, ettei yksittäinen huono päivä tarkoita
                palaamista lähtöruutuun.
              </p>

              <h3 className="otsikko palvelu-alaotsikko">
                2. Vahvempaa luottamusta itseesi
              </h3>
              <p className="palvelu-kuvaus">
                Huomaat onnistuvasi pienissä asioissa. Jokainen onnistuminen vahvistaa tunnetta
                siitä, että sinä pystyt tähän.
              </p>

              <h3 className="otsikko palvelu-alaotsikko">
                3. Vähemmän syyllisyyttä ja ankaruutta
              </h3>
              <p className="palvelu-kuvaus">
                Harjoittelet suhtautumaan itseesi lempeämmin ilman, että luovut omista
                tavoitteistasi.
              </p>

              <h3 className="otsikko palvelu-alaotsikko">
                4. Sinulle sopivia hyvinvointitottumuksia
              </h3>
              <p className="palvelu-kuvaus">
                Rakennamme arkeesi pieniä muutoksia, jotka tukevat esimerkiksi syömistä,
                liikkumista, unta ja palautumista.
              </p>

              <h3 className="otsikko palvelu-alaotsikko">
                5. Rohkeutta asettaa itsesi tärkeäksi
              </h3>
              <p className="palvelu-kuvaus">
                Opit tunnistamaan omia tarpeitasi ja tekemään valintoja myös oman hyvinvointisi
                puolesta.
              </p>

              <h3 className="otsikko palvelu-alaotsikko">
                6. Uudenlaista suhdetta painonhallintaan
              </h3>
              <p className="palvelu-kuvaus">
                Painonhallinnan ei tarvitse tarkoittaa jatkuvaa laihduttamista. Voit opetella
                hyvinvointia tukevia tapoja ilman äärimmäisiä sääntöjä tai kitukuureja.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ── KENELLE VALMENNUS SOPII? ── */}
      <section className="osio osio-pinkki">
        <ScrollReveal>
          <div className="sisalto">
            <div className="ryhma-kortti">
              <h2 className="otsikko">Kenelle valmennus sopii?</h2>

              <p className="palvelu-kuvaus">
                Vapauta voimavarasi on suunniteltu erityisesti aikuisille naisille, jotka
                haluavat tehdä elämäntapamuutoksen, mutta ovat kyllästyneet jatkuvaan
                yrittämiseen ja uudelleen aloittamiseen.
              </p>
              <p className="palvelu-kuvaus">
                <strong>Valmennus voi sopia sinulle, jos haluat:</strong>
              </p>

              <ul className="palvelu-lista">
                <li>löytää tasapainoisemman suhteen ruokaan ja omaan kehoosi</li>
                <li>saada pysyvyyttä hyvinvointitottumuksiisi</li>
                <li>vahvistaa itsetuntoasi ja uskoa omiin mahdollisuuksiisi</li>
                <li>huolehtia itsestäsi ilman jatkuvaa syyllisyyttä</li>
                <li>tehdä muutoksia omaan tahtiisi, omista lähtökohdistasi.</li>
              </ul>

              <p className="palvelu-kuvaus">
                Sinun ei tarvitse olla hyvässä kunnossa, motivoitunut joka päivä tai edes
                tietää tarkalleen, mistä aloittaa.
              </p>
              <p className="palvelu-kuvaus">
                <strong>Riittää, että haluat löytää uuden suunnan.</strong>
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ── HEI, OLEN MARIA! ── */}
      <section className="osio osio-vaalea">
        <ScrollReveal>
          <div className="sisalto">
            <div className="ruudukko-2">
              <div className="minusta-teksti">
                <h2 className="otsikko" style={{ marginBottom: "1.5rem" }}>
                  Hei, olen Maria!
                </h2>

                <p className="palvelu-kuvaus">
                  Olen valmentaja, ja haluan auttaa sinua löytämään sellaisen tavan huolehtia
                  itsestäsi, joka tuntuu mahdolliselta myös tavallisessa arjessa.
                </p>
                <p className="palvelu-kuvaus">
                  Olen nähnyt valmennustyössäni, miten helposti elämäntapamuutoksesta tulee
                  loputon suoritus. Yritetään noudattaa täydellistä ruokavaliota. Yritetään
                  tehdä kaikki oikein. Ja jos suunnitelma ei toteudukaan, ajatellaan
                  epäonnistuneensa.
                </p>
                <p className="palvelu-kuvaus">
                  Minua kiinnostaa erityisesti se, mitä tapahtuu ihmisen ajattelussa. Mitä jos
                  sinun ei tarvitsisi enää rangaista itseäsi tekemättömistä asioista? Mitä jos
                  oppisit huomaamaan sen, missä olet jo onnistunut?
                </p>
                <p className="palvelu-kuvaus">
                  Ja mitä jos voisit vihdoin tehdä muutoksia, jotka tuntuvat omilta eivätkä
                  ulkopuolelta määrätyiltä?
                </p>
                <p className="palvelu-kuvaus">
                  Haluan auttaa sinua löytämään vastaukset näihin kysymyksiin.
                </p>
                <p className="palvelu-kuvaus">
                  <strong>
                    Sillä uskon, että jokaisella meistä on voimavaroja, joita emme vielä osaa
                    täysin hyödyntää.
                  </strong>
                </p>
              </div>

              <div
                className="kuva-45"
                style={{ background: "transparent", maxWidth: "400px", margin: "0 auto" }}
              >
                <img
                  src="mariaesittely.webp"
                  alt="Hermoratahieroja ja ravintovalmentaja Maria Viitasalo"
                  style={{ objectFit: "contain", width: "100%", height: "100%" }}
                />
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ── OTA ENSIMMÄINEN ASKEL ── */}
      <section className="osio osio-pinkki">
        <ScrollReveal>
          <div className="sisalto">
            <div className="ryhma-kortti">
              <h2 className="otsikko">Ota ensimmäinen askel kohti muutosta</h2>

              <p className="palvelu-kuvaus">
                Sinun ei tarvitse tänään päättää muuttaa koko elämääsi vaan voit aloittaa
                yhdestä keskustelusta.
              </p>
              <p className="palvelu-kuvaus">
                Maksuttomassa tutustumiskeskustelussa pysähdymme sinun tilanteesi äärelle.
              </p>
              <p className="palvelu-kuvaus">
                Keskustelemme siitä, mitä olet jo kokeillut, mikä on tuntunut vaikealta ja
                millaista muutosta oikeasti toivot elämääsi. Samalla selvitämme, voisiko
                Vapauta voimavarasi -valmennus olla sinulle sopiva tapa edetä.
              </p>
              <p className="palvelu-kuvaus">Keskustelu ei sido sinua mihinkään.</p>

              <button
                type="button"
                onClick={() => navigate("ajanvaraus")}
                className="nappi nappi-pinkki"
              >
                Varaa maksuton tutustumiskeskustelu
              </button>
              <br />
              <br />

              <p className="palvelu-kuvaus">
                <strong>
                  Mitä jos tällä kertaa et aloittaisikaan alusta – vaan aloittaisit uudella
                  tavalla?
                </strong>
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}