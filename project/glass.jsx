// Hero Glass - Einmachglas (mason jar) with clamp lid, fills with HEARTS on click
const { useEffect, useRef, useState } = window.React;

// Drop zone (% within the jar image): horizontal x, vertical y, bottom-up stack
const JAR_X_MIN = 41, JAR_X_MAX = 69;
const JAR_Y_BASE = 86;  // bottom row of hearts (% from top)
const JAR_Y_TOP = 64;   // hearts can stack up to here (just below sticker)

const SEED_HEARTS = [
  { x: 47, y: 84 }, { x: 55, y: 86 }, { x: 63, y: 84 },
  { x: 51, y: 78 }, { x: 59, y: 79 }, { x: 55, y: 72 },
];
const SCROLL_HEART_COUNT = 14;  // additional hearts gained by scrolling through the hero
const DROP_INTERVAL_MS = 140;

function HeroGlass({ tone = "blue" }) {
  const [hearts, setHearts] = useState(() =>
    SEED_HEARTS.map((c, i) => ({ id: i, x: c.x, y: c.y, r: -15 + (i * 7) % 30, settled: false, hue: i % 3 }))
  );
  const [imgReady, setImgReady] = useState(false);
  const stageRef = useRef(null);
  const idRef = useRef(SEED_HEARTS.length);
  const heartCountRef = useRef(SEED_HEARTS.length);
  const targetRef = useRef(SEED_HEARTS.length);
  const tickingRef = useRef(false);

  function dropHeart() {
    const id = idRef.current++;
    const idx = heartCountRef.current;
    const x = JAR_X_MIN + Math.random() * (JAR_X_MAX - JAR_X_MIN);
    const stackY = Math.max(JAR_Y_TOP, JAR_Y_BASE - Math.floor(idx / 5) * 4);
    const y = stackY + Math.random() * 6;
    const r = -20 + Math.random() * 40;
    const hue = id % 3;
    heartCountRef.current = idx + 1;
    setHearts(prev => [...prev, { id, x, y, r, settled: false, hue }]);
    requestAnimationFrame(() => {
      setTimeout(() => {
        setHearts(prev => prev.map(c => c.id === id ? { ...c, settled: true } : c));
      }, 30);
    });
  }

  function startTick() {
    if (tickingRef.current) return;
    tickingRef.current = true;
    const tick = () => {
      if (heartCountRef.current >= targetRef.current) {
        tickingRef.current = false;
        return;
      }
      dropHeart();
      setTimeout(tick, DROP_INTERVAL_MS);
    };
    tick();
  }

  // Click adds one heart on top of the current scroll-driven amount
  function bumpHeart() {
    targetRef.current = Math.max(targetRef.current, heartCountRef.current) + 1;
    startTick();
  }

  // Drop the seed hearts in once the image is ready
  useEffect(() => {
    if (!imgReady) return;
    setHearts(prev => {
      prev.forEach((h, i) => {
        if (!h.settled) {
          setTimeout(() => {
            setHearts(p => p.map(c => c.id === h.id ? { ...c, settled: true } : c));
          }, 120 + i * 110);
        }
      });
      return prev;
    });
  }, [imgReady]);

  // Scroll-to-fill: as the hero scrolls past the viewport, add hearts up to the cap
  useEffect(() => {
    let maxProgress = 0;
    function onScroll() {
      const hero = document.querySelector(".hero");
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      const span = Math.max(1, rect.height * 0.7);
      const progress = Math.max(0, Math.min(1, -rect.top / span));
      if (progress <= maxProgress) return;
      maxProgress = progress;
      const target = SEED_HEARTS.length + Math.floor(progress * SCROLL_HEART_COUNT);
      if (target > targetRef.current) {
        targetRef.current = target;
        startTick();
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="glass-stage" ref={stageRef} onClick={bumpHeart} role="button" aria-label="Wirf ein Herz ins Glas">
      <div className="blob" />
      <img className={"glass-img" + (imgReady ? " is-ready" : "")}
           src="assets/obendrauf-jar.png" alt="Obendrauf Glas" draggable="false"
           fetchpriority="high" decoding="async"
           onLoad={() => setImgReady(true)} />
      <div className={"glass-hearts" + (imgReady ? " is-ready" : "")}>
        {imgReady && hearts.map(c => (
          <div key={c.id} className="glass-heart" style={{
            left: (c.settled ? c.x : 57) + "%",
            top: (c.settled ? c.y : 32) + "%",
            transform: `translate(-50%, -50%) rotate(${c.r}deg)`,
            opacity: c.settled ? 0.75 : 0.45,
          }}>
            <svg width="46" height="46" viewBox="-10 -10 20 20" aria-hidden="true">
              <Heart hue={c.hue}/>
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
}

function Heart({ hue = 0 }) {
  // Three warm heart variants - all in brand-friendly tones
  const palettes = [
    { fill: "#6db3cc", stroke: "#4089b4" },   // lighter teal-blue
    { fill: "#4089b4", stroke: "#2d6a92" },   // Obendrauf blue
    { fill: "#2d7aa8", stroke: "#1d5a7a" },   // slightly deeper, same hue
  ];
  const p = palettes[hue] || palettes[0];
  return (
    <g>
      {/* heart path centred at 0,0 - width ~14 */}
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
