// @ts-nocheck

import { priceCategories, priceNotes } from "../shared";
import type { Page } from "../App";
import ScrollReveal from "../ScrollReveal";

interface Props {
  navigate: (p: Page) => void;
}

export default function Hinnasto({ navigate }: Props) {
  return (
    <div>
      {/* ── PAGE HEADER ── */}
      <div className="sivu-hero">
        <h1 className="otsikko">Hinnasto</h1>
      </div>

      {/* ── PRICE LIST ── */}
      <section className="osio osio-vaalea">
        <ScrollReveal>
          <div className="sisalto-keski">
            {priceCategories.map((category, catIndex) => (
              <div key={catIndex}>
                {catIndex > 0 && <br />}
                <h3 className="otsikko hinta-alaotsikko">{category.title}</h3>
                <div>
                  {category.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="hinta-rivi">
                      <div>
                        <span className="hinta-palvelu">{item.service}</span>
                        {item.duration && (
                          <span className="hinta-kesto">
                            {item.italicDuration ? <em>{item.duration}</em> : item.duration}
                          </span>
                        )}
                      </div>
                      {item.price && <span className="hinta-hinta">{item.price}</span>}
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <div className="hinta-huomio">
              {priceNotes.map((note, noteIndex) => (
                <div key={noteIndex}>
                  {noteIndex > 0 && <br />}
                  <p>
                    <strong>{note.title}</strong>
                    {note.lines.map((line, lineIndex) => (
                      <span key={lineIndex}>
                        <br />
                        {line}
                      </span>
                    ))}
                  </p>
                </div>
              ))}
            </div>

            <br />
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