// Main app
const { useState, useEffect, useRef } = window.React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "mood": "warm",
  "displayFont": "Fraunces",
  "showHandwriting": true,
  "marketplaceStyle": "bubbles"
} /*EDITMODE-END*/;

const MOODS = {
  warm: { bg: "#f4f1ea", bg2: "#ebe4d6", ink: "#1a2a4a", blue: "#4a86d6", blueDeep: "#2a5fae", sky: "#dbe9f8" },
  sky: { bg: "#f1f5fb", bg2: "#e2ebf6", ink: "#162848", blue: "#5a92d8", blueDeep: "#2456a4", sky: "#cfe0f3" },
  sunny: { bg: "#fbf6e9", bg2: "#f5ecd3", ink: "#1f2a4d", blue: "#4d86d2", blueDeep: "#2c5fa8", sky: "#e7d8a3" }
};

const FONTS = {
  Fraunces: "'Fraunces', Georgia, serif",
  Lora: "'Lora', Georgia, serif",
  PlayfairDisplay: "'Playfair Display', Georgia, serif"
};

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const mood = MOODS[t.mood] || MOODS.warm;

  // Apply mood as CSS vars
  useEffect(() => {
    const r = document.documentElement;
    r.style.setProperty("--bg", mood.bg);
    r.style.setProperty("--bg-2", mood.bg2);
    r.style.setProperty("--ink", mood.ink);
    r.style.setProperty("--blue", mood.blue);
    r.style.setProperty("--blue-deep", mood.blueDeep);
    r.style.setProperty("--sky", mood.sky);
  }, [t.mood]);

  // Apply display font
  useEffect(() => {
    const sheet = document.getElementById("display-font-override") || (() => {
      const s = document.createElement("style");s.id = "display-font-override";document.head.appendChild(s);return s;
    })();
    const family = FONTS[t.displayFont] || FONTS.Fraunces;
    sheet.textContent = `.display, h1.hero-title, h2.sec-title, .donate-card h3, .step h3, .gift b, .partner-detail h4, .brand-text b { font-family: ${family} !important; }`;
  }, [t.displayFont]);

  return (
    <div className="page">
      <CoinDefs />
      <Nav />
      <Hero showHand={t.showHandwriting} />
      <SectionIdee />
      <SectionWie />
      <SectionGifts />
      <SectionStimme />
      <SectionPartner />
      <SectionFinanzen />
      <Footer />

      <TweaksPanel>
        <TweakSection label="Stimmung" />
        <TweakRadio label="Farb-Mood" value={t.mood}
        options={["warm", "sky", "sunny"]}
        onChange={(v) => setTweak("mood", v)} />
        <TweakSection label="Typografie" />
        <TweakSelect label="Display-Font" value={t.displayFont}
        options={["Fraunces", "Lora", "PlayfairDisplay"]}
        onChange={(v) => setTweak("displayFont", v)} />
        <TweakToggle label="Handschrift-Akzente" value={t.showHandwriting}
        onChange={(v) => setTweak("showHandwriting", v)} />
      </TweaksPanel>
    </div>);

}

// ────────────────────── Nav ──────────────────────
function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <nav className={"nav" + (open ? " nav-open" : "")}>
      <div className="container nav-inner">
        <a className="brand" href="#" onClick={close}>
          <img src="assets/obendrauf-logo.png" alt="Obendrauf" className="brand-logo" />
          <div className="brand-text">
            <small>Stuttgart · seit 2015</small>
          </div>
        </a>
        <button className="nav-toggle" aria-label="Menü" aria-expanded={open}
                onClick={() => setOpen(o => !o)}>
          <span /><span /><span />
        </button>
        <div className="nav-links">
          <a href="#idee" onClick={close}>Die Idee</a>
          <a href="#wie" onClick={close}>So geht's</a>
          <a href="#partner" onClick={close}>Geschäfte</a>
          <a href="#mitmachen" onClick={close}>Mitmachen</a>
          <a href="#unterstuetzen" className="nav-cta" onClick={close}>Unterstützen</a>
        </div>
      </div>
    </nav>);

}

// ────────────────────── Hero ──────────────────────
function Hero({ showHand }) {
  return (
    <header className="hero">
      <div className="container hero-grid">
        <div>
          <h1 className="hero-title display">
            Denn <em>Teilen</em><br />
            ist das wahre <em>Haben</em>.
          </h1>
          <p className="hero-lede">
            Bei deinem nächsten Kaffee, Schnitt oder Yogakurs: wirf einfach was ins Glas. Jemand anderes bekommt den{" "}
            <b>Obendrauf</b>.
            Keine Almosen, kein Brimborium - Nachbarschaft auf Augenhöhe.
          </p>
          <div className="cta-row">
            <a className="btn btn-sun" href="#unterstuetzen">
              Wirf was ins Glas <span className="arrow">→</span>
            </a>
            <a className="btn btn-ghost" href="#partner">
              Wo gibt's das? <span className="arrow">→</span>
            </a>
          </div>
          <div className="hero-meta">
            <div><b>22</b> Geschäfte machen mit</div>
            <div><b>7</b> Stadtteile in Stuttgart &amp; Region</div>
            <div><b>seit 2015</b> auf Augenhöhe</div>
          </div>
        </div>
        <HeroGlass />
      </div>
    </header>);

}

// ────────────────────── Idee ──────────────────────
function SectionIdee() {
  return (
    <section className="sec" id="idee">
      <div className="container" style={{ maxWidth: 920 }}>
        <div className="sec-kicker hand">Unsere Idee</div>
        <h2 className="sec-title">Armut hat viele Gesichter.<br />
          <span style={{ color: "var(--blue-deep)" }}>Stuttgart hat genug zu teilen.</span></h2>
        <p className="sec-lede" style={{ fontSize: 19 }}>
          Auch in einer reichen Stadt gibt es Menschen, die nicht wissen, wie sie über die Runden kommen.
          OBENDRAUF schafft eine niederschwellige Möglichkeit, sich gegenseitig zu unterstützen - ganz selbstverständlich, mitten im Stadtleben.
        </p>
        <p style={{ fontSize: 17, color: "var(--ink-soft)", maxWidth: 720, marginTop: 0 }}>
          Wir trennen nicht zwischen Gebenden und Nehmenden. Heute wirfst du was ins Glas, morgen holst du dir vielleicht einen Kaffee daraus.
          Beides ist gleich richtig.
        </p>
      </div>
    </section>);

}

// ────────────────────── Wie funktioniert ──────────────────────
function SectionWie() {
  return (
    <section className="sec sec-cream sec-cream-wave" id="wie">
      <div className="container">
        <div className="sec-kicker hand">So einfach geht's</div>
        <h2 className="sec-title">Drei Bewegungen,<br />ein offenes Glas.</h2>
        <p className="sec-lede">Inspiriert vom italienischen <em>caffè sospeso</em> - aber für vieles mehr als nur Kaffee. Beide Seiten sind willkommen: geben, wenn man kann - nehmen, wenn man's braucht.</p>
        <div className="steps">
          <div className="step">
            <div className="num">01</div>
            <div className="ill"><StepGive color="var(--blue-deep)" accent="#f5c453" /></div>
            <h3>Geben.</h3>
            <p>Wer was übrig hat, legt's an der Kasse obendrauf - einen Euro, fünf, was grad geht. Direkt ins Glas.</p>
          </div>
          <div className="step">
            <div className="num">02</div>
            <div className="ill"><StepShare color="var(--blue-deep)" accent="#f5c453" /></div>
            <h3>Warten.</h3>
            <p>Der Beitrag bleibt im Laden. Sichtbar im Glas. Ohne Tabelle, ohne Ticker - einfach da.</p>
          </div>
          <div className="step">
            <div className="num">03</div>
            <div className="ill"><StepTake color="var(--blue-deep)" accent="#f5c453" /></div>
            <h3>Nehmen.</h3>
            <p>Wer's grad braucht, sagt's an der Kasse. Kein Antrag, kein Beweis. Nur ein „Ich nehm einen Obendrauf."</p>
          </div>
        </div>
      </div>
    </section>);

}

// ────────────────────── Was kann obendrauf sein ──────────────────────
function SectionGifts() {
  return (
    <section className="sec" id="gifts">
      <div className="container">
        <div className="sec-kicker hand">Mehr als nur Kaffee</div>
        <h2 className="sec-title">Alles kann ein Obendrauf sein.</h2>
        <p className="sec-lede">Dienstleistung, Handwerk, Gastronomie, Kultur. Alltag, der das Leben spürbar leichter macht.</p>
        <div className="gifts">
          {GIFTS.map((g) =>
          <div className="gift" key={g.title}>
              <GiftIcon kind={g.icon} color="var(--blue-deep)" />
              <b>{g.title}</b>
              <small>{g.sub}</small>
            </div>
          )}
        </div>
      </div>
    </section>);

}

// ────────────────────── Stimme aus der Stadt ──────────────────────
function SectionStimme() {
  return (
    <section className="sec sec-ink">
      <div className="container quote-grid">
        <div>
          <div className="sec-kicker hand">Stimme aus der Stadt</div>
          <p className="quote-text">
            „Manchmal kommt jemand rein, schaut aufs Glas und sagt:
            <em> Ich nehm einen Obendrauf.</em> Dann gibt's einen Kaffee - und ein Lächeln.
            Mehr braucht's nicht."
          </p>
          <div className="quote-author">
            <div className="quote-photo">CI</div>
            <div>
              <div style={{ color: "white", fontWeight: 600 }}>Café Inselgrün</div>
              <div>Bad Cannstatt · Partnerladen seit 2022</div>
            </div>
          </div>
        </div>
        <div style={{ position: "relative", aspectRatio: "4/5", borderRadius: 24, overflow: "hidden",
          border: "0.5px solid rgba(255,255,255,.15)" }}>
          <img src="assets/inselgruen.jpg" alt="Café Inselgrün"
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        </div>
      </div>
    </section>);

}

// ────────────────────── Partner Marktplatz ──────────────────────
function SectionPartner() {
  return (
    <section className="sec" id="partner">
      <div className="container">
        <div className="sec-kicker hand">Die Gesichter der Stadt</div>
        <h2 className="sec-title">Hier gibt's was obendrauf.</h2>
        <p className="sec-lede">22 engagierte Stuttgarter Geschäfte, Cafés und Kulturorte - quer durch die Stadtteile. Klick dich durch.</p>
        <Marketplace />
      </div>
    </section>);

}

// ────────────────────── Finanzen / Spenden ──────────────────────
function SectionFinanzen() {
  const [copied, setCopied] = useState(false);
  function copyIBAN() {
    navigator.clipboard?.writeText("DE64 6009 0100 0789 2920 09");
    setCopied(true);setTimeout(() => setCopied(false), 1800);
  }
  return (
    <section className="sec sec-cream" id="unterstuetzen">
      <div className="container">
        <div className="finance-head">
          <div>
            <div className="sec-kicker hand">Den Verein stärken</div>
            <h2 className="sec-title">Werbemittel,<br />Aktionstage,<br />echte Wirkung.</h2>
          </div>
          <p style={{ fontSize: 17, color: "var(--ink-soft)", maxWidth: 460 }}>
            Die Einladungen vor Ort werden von Bürger:innen unserer Stadt gespendet - direkt im Glas.
            Der <b>Verein selbst</b> braucht zusätzlich Unterstützung für Plakate, Gläser, den Aufbau neuer Partnerschaften und für Aktionen im öffentlichen Raum.
          </p>
        </div>

        <div className="donate-grid" id="mitmachen">
          <div className="donate-card featured">
            <h3>Per Überweisung</h3>
            <p>Spendenbescheinigung gerne - sag einfach bei der Überweisung Bescheid.</p>
            <div className="iban-label">IBAN · Obendrauf e.V.</div>
            <div className="iban">
              <span>DE64 6009 0100 0789 2920 09</span>
              <button className={"copy-btn" + (copied ? " copied" : "")} onClick={copyIBAN}>
                {copied ? "kopiert ✓" : "kopieren"}
              </button>
            </div>
            <div className="iban-label" style={{ marginTop: 14 }}>BIC</div>
            <div className="iban"><span>VOBADESS</span></div>
          </div>

          <div className="donate-card">
            <h3>Per PayPal</h3>
            <p>Schneller Weg, ein paar Euro für die nächste Kampagne dazuzulegen.</p>
            <a className="btn btn-primary" href="mailto:info@obendrauf-stuttgart.de" style={{ marginBottom: 18 }}>
              info@obendrauf-stuttgart.de <span className="arrow">→</span>
            </a>

            <h3 style={{ marginTop: 24 }}>Partner werden</h3>
            <p>Du hast einen Laden, ein Café, ein Atelier? Lass uns reden.</p>
            <a className="btn btn-ghost" href="mailto:info@obendrauf-stuttgart.de">
              Schreib uns <span className="arrow">→</span>
            </a>
          </div>
        </div>

        <div style={{ marginTop: 48, padding: 28, borderRadius: 24, background: "var(--bg)", border: "0.5px solid var(--line-soft)",
          display: "grid", gridTemplateColumns: "auto 1fr", gap: 22, alignItems: "center" }}>
          <div style={{ width: 84, height: 84, borderRadius: 16, background: "white", display: "grid", placeItems: "center", border: "0.5px solid var(--line-soft)", overflow: "hidden" }}>
            <img src="assets/app_qrcode.png" alt="QR-Code zur Obendrauf-App" width="76" height="76" style={{ display: "block" }} />
          </div>
          <div>
            <div style={{ fontFamily: "Fraunces", fontWeight: 500, fontSize: 19, marginBottom: 4 }}>Obendrauf-App</div>
            <div style={{ color: "var(--ink-soft)", fontSize: 14.5 }}>
              Alle Partnerläden in der Tasche. Im App Store und im Play Store. <br />
              Den QR-Code scannen oder direkt suchen: <b>Obendrauf Stuttgart</b>.
            </div>
          </div>
        </div>
      </div>
    </section>);

}

function QRPlaceholder() {
  // Decorative QR-style square - not a real code
  const cells = [];
  const seed = (i, j) => (i * 7 + j * 13 + i * j) % 5 > 1;
  for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) {
    if (seed(i, j)) cells.push(<rect key={`${i}-${j}`} x={i * 7} y={j * 7} width="6" height="6" fill="#1a2a4a" />);
  }
  return (
    <svg viewBox="0 0 63 63" width="64" height="64">
      <rect x="0" y="0" width="63" height="63" fill="white" />
      {cells}
      <rect x="0" y="0" width="20" height="20" fill="none" stroke="#1a2a4a" strokeWidth="3" />
      <rect x="6" y="6" width="8" height="8" fill="#1a2a4a" />
      <rect x="43" y="0" width="20" height="20" fill="none" stroke="#1a2a4a" strokeWidth="3" />
      <rect x="49" y="6" width="8" height="8" fill="#1a2a4a" />
      <rect x="0" y="43" width="20" height="20" fill="none" stroke="#1a2a4a" strokeWidth="3" />
      <rect x="6" y="49" width="8" height="8" fill="#1a2a4a" />
    </svg>);

}

// ────────────────────── Footer ──────────────────────
function Footer() {
  return (
    <footer className="foot">
      <div className="container">
        <div className="foot-grid">
          <div>
            <img src="assets/obendrauf-logo.png" alt="Obendrauf" style={{ height: 64, width: "auto", display: "block", marginBottom: 16 }} />
            <p style={{ maxWidth: 360, fontSize: 14, lineHeight: 1.6, marginTop: 0 }}>
              Denn Teilen ist das wahre Haben. Eine Initiative für selbstverständliche Nachbarschaft in Stuttgart und der Region - seit 2015.
            </p>
          </div>
          <div>
            <h5>Erkunden</h5>
            <ul>
              <li><a href="#idee">Die Idee</a></li>
              <li><a href="#wie">So funktioniert's</a></li>
              <li><a href="#partner">Geschäfte</a></li>
              <li><a href="#unterstuetzen">Unterstützen</a></li>
            </ul>
          </div>
          <div>
            <h5>Verein</h5>
            <ul>
              <li><a href="#mitmachen">Partner werden</a></li>
              <li><a href="#">Aktuelles</a></li>
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Pressearchiv</a></li>
            </ul>
          </div>
          <div>
            <h5>Kontakt</h5>
            <ul>
              <li><a href="mailto:info@obendrauf-stuttgart.de">info@obendrauf-stuttgart.de</a></li>
              <li><a href="#">Impressum</a></li>
              <li><a href="#">Datenschutz</a></li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© Obendrauf e.V. · Stuttgart</span>
          <span className="hand" style={{ fontSize: 18, color: "var(--sun)" }}>Mit Herz gemacht.</span>
        </div>
      </div>
    </footer>);

}

// ────────────────────── Mount ──────────────────────
ReactDOM.createRoot(document.getElementById("root")).render(<App />);