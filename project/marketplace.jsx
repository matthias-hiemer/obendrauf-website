// Marketplace — floating organic bubbles, filterable by Bezirk, click for detail
const { useState, useMemo, useEffect } = window.React;

function Marketplace() {
  const [filter, setFilter] = useState("Alle");
  const [active, setActive] = useState(null);

  // Stable layout: hash partner name into a position within the marketplace box
  const positions = useMemo(() => {
    return PARTNERS.map((p, i) => {
      // pseudo-random but deterministic
      const seed = [...p.name].reduce((a, c) => a + c.charCodeAt(0), 0);
      const x = 8 + ((seed * 9301 + 49297) % 233280) / 233280 * 80;   // 8–88%
      const y = 10 + ((seed * 1664525 + 1013904) % 100000) / 100000 * 75;  // 10–85%
      const baseSize = 70 + ((seed * 31) % 40);  // 70–110px
      const delay = (i * 0.27) % 4;
      return { x, y, size: baseSize, delay };
    });
  }, []);

  // Counts per bezirk
  const counts = useMemo(() => {
    const c = { Alle: PARTNERS.length };
    PARTNERS.forEach(p => { c[p.bezirk] = (c[p.bezirk] || 0) + 1; });
    return c;
  }, []);

  return (
    <div>
      <div className="partner-controls">
        {BEZIRKE.map(b => (
          <button key={b.id}
                  className="chip"
                  aria-pressed={filter === b.id}
                  onClick={() => { setFilter(b.id); setActive(null); }}>
            {b.label}<span className="chip-count">{counts[b.id] || 0}</span>
          </button>
        ))}
      </div>

      <div className="marketplace">
        <DoodleBG />
        <style>{`
          @keyframes floatBubble {
            0%   { transform: translate(-50%, -50%) translateY(0px); }
            50%  { transform: translate(-50%, -50%) translateY(-10px); }
            100% { transform: translate(-50%, -50%) translateY(0px); }
          }
        `}</style>

        {PARTNERS.map((p, i) => {
          const pos = positions[i];
          const dim = filter !== "Alle" && p.bezirk !== filter;
          const color = BEZIRK_COLOR[p.bezirk];
          const fontSize = pos.size * 0.32;
          return (
            <div key={p.name}
                 className={"bubble" + (dim ? " dim" : "")}
                 onClick={() => setActive(p)}
                 style={{
                   left: pos.x + "%", top: pos.y + "%",
                   width: pos.size, height: pos.size,
                   transform: "translate(-50%, -50%)",
                   "--tx": "-50%", "--ty": "-50%",
                   animation: `floatBubble ${5 + (i % 4)}s ease-in-out infinite`,
                   animationDelay: `-${pos.delay}s`,
                 }}>
              <div className="bubble-inner" style={p.photo ? {
                backgroundImage: `url(${p.photo})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                boxShadow: `0 8px 22px ${color}40, inset 0 0 0 3px ${color}, inset 0 0 0 6px rgba(255,255,255,.85)`,
              } : {
                background: `radial-gradient(circle at 30% 25%, ${shade(color, 30)}, ${color} 70%)`,
                boxShadow: `0 8px 22px ${color}40`,
              }}>
                {!p.photo && <span className="bubble-initials" style={{ fontSize }}>{p.initials}</span>}
              </div>
              <div className="bubble-tooltip">{p.short}</div>
            </div>
          );
        })}

        {active && <div className="pd-backdrop" onClick={() => setActive(null)} />}
        <div className={"partner-detail" + (active ? " open" : "")}>
          {active && (
            <>
              <button className="pd-close" onClick={() => setActive(null)} aria-label="Schließen">×</button>
              <div className="pd-photo" style={active.photo ? { backgroundImage: `url(${active.photo})`, backgroundSize: "cover", backgroundPosition: "center", border: 0 } : null}>
                {active.photo ? "" : `Foto · ${active.short}`}
              </div>
              <h4>{active.name}</h4>
              <div className="pd-bezirk" style={{ color: BEZIRK_COLOR[active.bezirk] }}>
                · {active.bezirk}
              </div>
              <div className="pd-offer">
                <b>Hier gibt's einen Obendrauf</b>
                {active.offer}
              </div>
              <div className="pd-addr">{active.addr}</div>
              <a className="btn btn-ghost" href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(active.addr)} target="_blank" rel="noreferrer" style={{ fontSize: 13, padding: "10px 16px" }}>
                Auf Karte öffnen <span className="arrow">→</span>
              </a>
            </>
          )}
        </div>
      </div>

      <div style={{ marginTop: 16, display: "flex", gap: 18, flexWrap: "wrap", color: "var(--muted)", fontSize: 13.5 }}>
        <span>Tipp: Klick auf eine Blase für Details — auf einen Stadtteil zum Filtern.</span>
      </div>
    </div>
  );
}

function shade(hex, amount) {
  const h = hex.replace("#", "");
  const r = Math.min(255, parseInt(h.slice(0,2),16) + amount);
  const g = Math.min(255, parseInt(h.slice(2,4),16) + amount);
  const b = Math.min(255, parseInt(h.slice(4,6),16) + amount);
  return "#" + [r,g,b].map(v => v.toString(16).padStart(2,"0")).join("");
}

Object.assign(window, { Marketplace });
