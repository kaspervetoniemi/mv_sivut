// @ts-nocheck

import { services } from "../shared";
import type { Page } from "../App";
import ScrollReveal from "../ScrollReveal";

interface Props {
  navigate: (p: Page) => void;
}

function renderoiKappale(kappale, idx) {
  let sisalto = kappale.teksti;

  if (kappale.kursivoitu && kappale.lihavoitu) {
    sisalto = (
      <em>
        <strong>{kappale.teksti}</strong>
      </em>
    );
  } else if (kappale.lihavoitu) {
    sisalto = <strong>{kappale.teksti}</strong>;
  } else if (kappale.kursivoitu) {
    sisalto = <em>{kappale.teksti}</em>;
  }

  return (
    <p key={idx} className="palvelu-kuvaus valmennus-kappale">
      {sisalto}
      {kappale.kursivoituLoppu && <em>{kappale.kursivoituLoppu}</em>}
    </p>
  );
}

export default function Palvelut({ navigate }: Props) {
  return (
    <div>
      {/* ── PAGE HEADER ── */}
      <div className="sivu-hero">
        <h1 className="otsikko">Palvelut</h1>
      </div>

      {/* ── SERVICE LIST — alternating image sides ── */}
      <section className="osio osio-vaalea">
        <div className="sisalto">
          {services.map((service, i) => {
            const valmennus = service.valmennusSisalto;
            const onLisalistoja = Boolean(service.listItems || service.contraindications);
            const onLaajennettu = Boolean(valmennus) || onLisalistoja;
            const onViimeinen = i === services.length - 1;

            const hyodytVasen = valmennus ? valmennus.hyodytKohdat.slice(0, 3) : [];
            const hyodytOikea = valmennus ? valmennus.hyodytKohdat.slice(3) : [];

            const paaTeksti = (
              <div>
                <h2 className="otsikko">{service.title}</h2>

                {valmennus ? (
                  <>
                    <h3 className="otsikko palvelu-alaotsikko">
                      {valmennus.aloitusOtsikko}
                    </h3>
                    {valmennus.aloitusKappaleet.map(renderoiKappale)}
                  </>
                ) : (
                  <p className="palvelu-kuvaus">{service.description}</p>
                )}

                {service.id === "cambridge" && (
                  <p className="palvelu-kuvaus" style={{ marginTop: "1rem" }}>
                    Voit lukea onnistumistarinoita ja Cambridge-valmennuksesta lisää{" "}
                    <a
                      href="https://one2onediet.fi/onnistujat/"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        color: "inherit",
                        fontWeight: 600,
                        textDecoration: "underline",
                        textUnderlineOffset: "3px",
                      }}
                    >
                      täältä
                    </a>
                    .
                  </p>
                )}

                {!onLaajennettu && (
                  <div className="palvelu-toiminnot">
                    <button
                      type="button"
                      onClick={() => navigate("ajanvaraus")}
                      className="nappi nappi-pinkki"
                    >
                      Varaa aika
                    </button>
                  </div>
                )}
              </div>
            );

            return (
              <ScrollReveal key={service.title}>
                <div
                  id={service.id}
                  className={`palvelu-lohko ${onViimeinen ? "palvelu-lohko--viimeinen" : ""}`}
                >
                  <div className={`ruudukko-2 ${i % 2 === 0 ? "kaanna-mobiilissa" : ""}`}>
                    {i % 2 === 0 ? (
                      <>
                        <div className="kuva-45">
                          <img src={service.paaKuva} alt={service.imgAlt} />
                        </div>
                        {paaTeksti}
                      </>
                    ) : (
                      <>
                        {paaTeksti}
                        <div className="kuva-45">
                          <img src={service.paaKuva} alt={service.imgAlt} />
                        </div>
                      </>
                    )}
                  </div>

                  {/* Vapauta voimavarasi -valmennuksen osiot vierekkäin */}
                  {valmennus && (
                    <>
                      {/* Pari 1: Kuulostaako tutulta? | Kenelle valmennus sopii? */}
                      <div className="ruudukko-2 palvelu-lisatiedot">
                        <div>
                          <h3 className="otsikko palvelu-alaotsikko">
                            {valmennus.tuttuakoOtsikko}
                          </h3>
                          <ul className="palvelu-lista valmennus-lista">
                            {valmennus.tuttuakoLista.map((item, idx) => (
                              <li key={idx}>{item}</li>
                            ))}
                          </ul>
                          {valmennus.tuttuakoLoppu.map(renderoiKappale)}
                        </div>

                        <div>
                          <h3 className="otsikko palvelu-alaotsikko">
                            {valmennus.kenelleOtsikko}
                          </h3>
                          {valmennus.kenelleAlku.map(renderoiKappale)}
                          <ul className="palvelu-lista valmennus-lista">
                            {valmennus.kenelleLista.map((item, idx) => (
                              <li key={idx}>{item}</li>
                            ))}
                          </ul>
                          {valmennus.kenelleLoppu.map(renderoiKappale)}
                        </div>
                      </div>

                      {/* Pari 2: Ilman jatkuvaa suorittamista | Muutos alkaa ajatuksistasi */}
                      <div className="ruudukko-2 palvelu-lisatiedot">
                        <div>
                          <h3 className="otsikko palvelu-alaotsikko">
                            {valmennus.suorittaminenOtsikko}
                          </h3>
                          {valmennus.suorittaminenKappaleet.map(renderoiKappale)}
                        </div>

                        <div>
                          <h3 className="otsikko palvelu-alaotsikko">
                            {valmennus.ajatusOtsikko}
                          </h3>
                          {valmennus.ajatusKappaleet.map(renderoiKappale)}
                        </div>
                      </div>

                      {/* Osio 3: Mitä voit saada valmennuksesta? (1–3 vasen, 4–6 oikea) */}
                      <div className="valmennus-osio">
                        <h3 className="otsikko palvelu-alaotsikko">
                          {valmennus.hyodytOtsikko}
                        </h3>
                        <div className="ruudukko-2 valmennus-hyodyt-sarakkeet">
                          <div>
                            {hyodytVasen.map((kohta, idx) => (
                              <div key={idx} className="valmennus-hyoty-kohta">
                                <h4 className="otsikko valmennus-hyoty-otsikko">
                                  {kohta.otsikko}
                                </h4>
                                <p className="palvelu-kuvaus">{kohta.teksti}</p>
                              </div>
                            ))}
                          </div>

                          <div>
                            {hyodytOikea.map((kohta, idx) => (
                              <div key={idx} className="valmennus-hyoty-kohta">
                                <h4 className="otsikko valmennus-hyoty-otsikko">
                                  {kohta.otsikko}
                                </h4>
                                <p className="palvelu-kuvaus">{kohta.teksti}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Pari 4: Hei, olen Maria! | Ota ensimmäinen askel kohti muutosta */}
                      <div className="ruudukko-2 palvelu-lisatiedot">
                        <div>
                          <h3 className="otsikko palvelu-alaotsikko">
                            {valmennus.mariaOtsikko}
                          </h3>
                          {valmennus.mariaKappaleet.map(renderoiKappale)}
                        </div>

                        <div>
                          <h3 className="otsikko palvelu-alaotsikko">
                            {valmennus.askelOtsikko}
                          </h3>
                          {valmennus.askelKappaleet.map(renderoiKappale)}
                        </div>
                      </div>

                      {/* Lopussa vain 1 Varaa aika -nappi */}
                      <div className="palvelu-toiminnot">
                        <button
                          type="button"
                          onClick={() => navigate("ajanvaraus")}
                          className="nappi nappi-pinkki"
                        >
                          Varaa aika
                        </button>
                      </div>
                    </>
                  )}

                  {/* Hieronnan lisälistat */}
                  {onLisalistoja && (
                    <>
                      <div className="ruudukko-2 palvelu-lisatiedot">
                        {service.listItems && (
                          <div>
                            {service.listTitle && (
                              <h3 className="otsikko palvelu-alaotsikko">
                                {service.listTitle}
                              </h3>
                            )}
                            <ul className="palvelu-lista">
                              {service.listItems.map((item, idx) => (
                                <li key={idx}>{item}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {service.contraindications && (
                          <div>
                            {service.contraindicationsTitle && (
                              <h3 className="otsikko palvelu-alaotsikko">
                                {service.contraindicationsTitle}
                              </h3>
                            )}
                            <ul className="palvelu-lista">
                              {service.contraindications.map((item, idx) => (
                                <li key={idx}>{item}</li>
                              ))}
                            </ul>
                            {service.note && (
                              <p className="palvelu-huomio">{service.note}</p>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="palvelu-toiminnot">
                        <button
                          type="button"
                          onClick={() => navigate("ajanvaraus")}
                          className="nappi nappi-pinkki"
                        >
                          Varaa aika
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="osio osio-pinkki" style={{ textAlign: "center" }}>
        <ScrollReveal>
          <div>
            <h2 className="otsikko" style={{ marginBottom: "1.25rem" }}>
              Valmis aloittamaan?
            </h2>
            <p style={{ color: "var(--harmaa)", maxWidth: "28rem", margin: "0 auto 2rem" }}>
              Ota yhteyttä tai varaa aika suoraan — olen täällä auttamassa sinua kohti parempaa hyvinvointia.
            </p>
            <button
              type="button"
              onClick={() => navigate("ajanvaraus")}
              className="nappi nappi-pinkki"
            >
              Varaa aika nyt
            </button>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}