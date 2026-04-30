// Hero Glass — Einmachglas (mason jar) with clamp lid, fills with HEARTS on click
const { useEffect, useRef, useState } = window.React;

function HeroGlass({ tone = "blue" }) {
  const [hearts, setHearts] = useState([]);
  const stageRef = useRef(null);
  const idRef = useRef(0);

  useEffect(() => {
    const seed = [
      { x: 38, y: 78 }, { x: 50, y: 80 }, { x: 62, y: 79 },
      { x: 44, y: 71 }, { x: 56, y: 72 }, { x: 50, y: 64 },
    ];
    setHearts(seed.map((c, i) => ({ id: i, x: c.x, y: c.y, r: -15 + (i * 7) % 30, settled: true, hue: i % 3 })));
    idRef.current = seed.length;
  }, []);

  function dropHeart() {
    const id = idRef.current++;
    const x = 38 + Math.random() * 26;
    const stackY = Math.max(38, 80 - Math.floor(hearts.length / 5) * 4);
    const y = stackY + Math.random() * 8;
    const r = -20 + Math.random() * 40;
    const hue = id % 3;
    setHearts(prev => [...prev, { id, x, y, r, settled: false, hue }]);
    requestAnimationFrame(() => {
      setTimeout(() => {
        setHearts(prev => prev.map(c => c.id === id ? { ...c, settled: true } : c));
      }, 30);
    });
  }

  return (
    <div className="glass-stage" ref={stageRef} onClick={dropHeart} role="button" aria-label="Wirf ein Herz ins Glas">
      <div className="blob" />
      <svg className="glass-svg" viewBox="0 0 200 240" aria-hidden="true">
        <defs>
          <linearGradient id="glassGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity=".15"/>
            <stop offset="55%" stopColor="#eef3f9" stopOpacity=".28"/>
            <stop offset="100%" stopColor="#cdd8e6" stopOpacity=".22"/>
          </linearGradient>
          <linearGradient id="rim" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a4a6a" stopOpacity=".35"/>
            <stop offset="100%" stopColor="#3a4a6a" stopOpacity=".18"/>
          </linearGradient>
          <linearGradient id="metal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c8d0db"/>
            <stop offset="50%" stopColor="#8a96a8"/>
            <stop offset="100%" stopColor="#5d6878"/>
          </linearGradient>
          <clipPath id="cupClip">
            <path d="M 36 78 L 36 188 Q 36 205 56 210 L 144 210 Q 164 205 164 188 L 164 78 Z"/>
          </clipPath>
          <radialGradient id="heartShine" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="rgba(255,255,255,.6)"/>
            <stop offset="60%" stopColor="rgba(255,255,255,0)"/>
          </radialGradient>
        </defs>

        {/* ─── Mason jar body ─── */}
        <g>
          {/* main body — straight sides, slightly rounded base */}
          <path d="M 36 78 L 36 188 Q 36 205 56 210 L 144 210 Q 164 205 164 188 L 164 78 Z"
                fill="url(#glassGrad)"/>
          {/* body outline */}
          <path d="M 36 78 L 36 188 Q 36 205 56 210 L 144 210 Q 164 205 164 188 L 164 78"
                fill="none" stroke="url(#rim)" strokeWidth="2.5" strokeLinejoin="round"/>

          {/* shoulder ring (where neck meets body) */}
          <path d="M 36 78 Q 36 70 44 68 L 156 68 Q 164 70 164 78"
                fill="url(#glassGrad)" stroke="url(#rim)" strokeWidth="2"/>

          {/* neck */}
          <rect x="46" y="50" width="108" height="20" fill="url(#glassGrad)" stroke="url(#rim)" strokeWidth="2"/>

          {/* highlight strip on body */}
          <path d="M 48 92 Q 44 160 56 195" fill="none" stroke="rgba(255,255,255,.65)" strokeWidth="3" strokeLinecap="round"/>
          <path d="M 152 92 Q 156 160 148 195" fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="1.5" strokeLinecap="round"/>

          {/* OBENDRAUF heart sticker on the front of the jar */}
          <g transform="translate(100 140)" opacity=".92">
            {/* heart shape — matches logo */}
            <path d="M 0 -18 C -10 -28, -32 -26, -32 -8 C -32 8, -10 22, 0 32 C 10 22, 32 8, 32 -8 C 32 -26, 10 -28, 0 -18 Z"
                  fill="#4a86d6"/>
            {/* dotted halo around heart */}
            <g fill="#4a86d6" opacity=".55">
              {Array.from({ length: 36 }).map((_, i) => {
                const a = (i * 10) * Math.PI / 180;
                const rad = 36 + (i % 3) * 3;
                const cx = Math.cos(a) * rad;
                const cy = Math.sin(a) * rad - 2;
                const r = 0.6 + (i % 4) * 0.4;
                return <circle key={i} cx={cx} cy={cy} r={r} />;
              })}
            </g>
            {/* OBENDRAUF text */}
            <text x="0" y="3" textAnchor="middle"
                  fontFamily="Manrope" fontSize="10.5" fontWeight="800"
                  fill="white" letterSpacing="0.5">OBENDRAUF</text>
          </g>
        </g>

        {/* Hearts inside, clipped */}
        <g clipPath="url(#cupClip)">
          {hearts.map(c => (
            <g key={c.id} style={{
              transition: "transform .55s cubic-bezier(.2,.8,.3,1.2), opacity .4s",
              transform: `translate(${c.x * 2}px, ${c.settled ? c.y * 2 + 8 : -20}px) rotate(${c.r}deg)`,
              transformOrigin: "0 0",
              opacity: c.settled ? 1 : 0.6,
            }}>
              <Heart hue={c.hue}/>
            </g>
          ))}
        </g>

        {/* ─── Jar mouth (open) ─── */}
        <g>
          {/* outer rim ellipse — top of the opening */}
          <ellipse cx="100" cy="50" rx="54" ry="6"
                   fill="none" stroke="url(#rim)" strokeWidth="2"/>
          {/* inner darker ellipse — the hollow inside */}
          <ellipse cx="100" cy="51" rx="50" ry="4.5"
                   fill="rgba(26,42,74,.08)" stroke="rgba(26,42,74,.18)" strokeWidth="1"/>
        </g>

        {/* ─── Open Bügelverschluss — clamp swung back, lid raised ─── */}
        <g>
          {/* hinge anchors on the neck */}
          <circle cx="40" cy="56" r="2" fill="#5d6878"/>
          <circle cx="160" cy="56" r="2" fill="#5d6878"/>

          {/* left wire arm — swings up and back over the jar */}
          <path d="M 40 56 Q 38 36 56 24 L 100 18"
                fill="none" stroke="url(#metal)" strokeWidth="2.2" strokeLinecap="round"/>
          {/* right wire arm */}
          <path d="M 160 56 Q 162 36 144 24 L 100 18"
                fill="none" stroke="url(#metal)" strokeWidth="2.2" strokeLinecap="round"/>

          {/* tilted glass lid hanging from the lever */}
          <g transform="translate(100 16) rotate(-8)">
            <ellipse cx="0" cy="7" rx="56" ry="5"
                     fill="rgba(238,243,249,.5)" stroke="url(#rim)" strokeWidth="1.8"/>
            <ellipse cx="0" cy="2" rx="54" ry="4.5"
                     fill="rgba(238,243,249,.4)" stroke="url(#rim)" strokeWidth="1.8"/>
            {/* lever bar attaching wires to lid */}
            <rect x="-16" y="-4" width="32" height="7" rx="1.8"
                  fill="url(#metal)" stroke="#3a4250" strokeWidth=".5"/>
            <circle cx="-10" cy="-.5" r="1.2" fill="#3a4250"/>
            <circle cx="10" cy="-.5" r="1.2" fill="#3a4250"/>
          </g>
        </g>

        {/* table line */}
        <line x1="20" y1="220" x2="180" y2="220" stroke="rgba(26,42,74,.18)" strokeWidth="1" />
      </svg>

      <div className="hero-hint">
        <svg width="36" height="22" viewBox="0 0 36 22"><path d="M 2 16 Q 12 4 28 6 M 28 6 L 24 2 M 28 6 L 26 11" stroke="#3a4a6a" strokeWidth="1.5" strokeLinecap="round" fill="none"/></svg>
        Klick rein — wirf ein Herz ins Glas
      </div>
    </div>
  );
}

function Heart({ hue = 0 }) {
  // Three warm heart variants — all in brand-friendly tones
  const palettes = [
    { fill: "#e9a48a", stroke: "#b56e52" },   // rose
    { fill: "#f5c453", stroke: "#b48a25" },   // sun
    { fill: "#4a86d6", stroke: "#2a5fae" },   // brand blue
  ];
  const p = palettes[hue] || palettes[0];
  return (
    <g>
      {/* heart path centred at 0,0 — width ~14 */}
      <path d="M 0 -3 C -3 -7, -8 -7, -8 -2 C -8 3, -2 7, 0 9 C 2 7, 8 3, 8 -2 C 8 -7, 3 -7, 0 -3 Z"
            fill={p.fill} stroke={p.stroke} strokeWidth=".6"/>
      {/* shine */}
      <path d="M -4 -3 C -5 -5, -2 -6, -1 -4"
            fill="none" stroke="rgba(255,255,255,.7)" strokeWidth=".8" strokeLinecap="round"/>
    </g>
  );
}

// Keep CoinDefs as a no-op for backward compat in app.jsx
function CoinDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }}>
      <defs>
        <radialGradient id="coinShine" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="rgba(255,255,255,.85)"/>
          <stop offset="60%" stopColor="rgba(255,255,255,0)"/>
        </radialGradient>
      </defs>
    </svg>
  );
}

Object.assign(window, { HeroGlass, CoinDefs, Heart });
