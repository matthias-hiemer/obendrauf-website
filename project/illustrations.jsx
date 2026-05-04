// Hand-drawn-style illustrations - simple, warm, no AI-slop
// Strokes are lightweight; rounded line caps; slight wobble for warmth.

const I = window.React;

const stroke = { fill: "none", strokeWidth: 2.4, strokeLinecap: "round", strokeLinejoin: "round" };

// Shared open mason-jar body for the three step icons
const JarBody = ({ color }) => (
  <g>
    {/* opening rim */}
    <ellipse cx="80" cy="62" rx="28" ry="3" fill="none" stroke={color} {...stroke} />
    {/* body */}
    <path d="M 52 62 L 52 102 Q 52 114 64 117 L 96 117 Q 108 114 108 102 L 108 62"
      stroke={color} {...stroke} />
  </g>
);

// Heart shape, centered at given x,y
const HeartShape = ({ x, y, size = 6, fill, opacity = 1 }) => (
  <path d={`M ${x} ${y - size * 0.3} c ${-size * 0.5} ${-size}, ${-size * 1.4} ${-size * 0.7}, ${-size * 1.4} ${size * 0.1} c 0 ${size * 0.7}, ${size * 0.6} ${size * 0.9}, ${size * 1.4} ${size * 1.5} c ${size * 0.8} ${-size * 0.6}, ${size * 1.4} ${-size * 0.8}, ${size * 1.4} ${-size * 1.5} c 0 ${-size * 0.8}, ${-size * 0.9} ${-size * 1.1}, ${-size * 1.4} ${-size * 0.1} z`}
    fill={fill} opacity={opacity} />
);

// Hand reaching down from upper-left, fingertips at ~(56, 60) holding a heart.
// `flip` mirrors horizontally for the Nehmen icon (hand from upper-right).
const HandHolding = ({ color, flip = false }) => (
  <g transform={flip ? "translate(160 0) scale(-1 1)" : undefined}>
    {/* hand silhouette: wrist top-left, sweeps down-right to fingertip, back along palm */}
    <path d="M 8 8 L 18 14 Q 32 20 44 30 Q 54 40 56 50 Q 56 58 50 60 Q 44 60 38 56 Q 28 50 20 40 Q 12 28 8 18 Z"
      fill="rgba(255,255,255,.65)" stroke={color} {...stroke} />
    {/* thumb crease */}
    <path d="M 24 30 Q 32 40 38 48"
      stroke={color} strokeWidth="1.6" strokeLinecap="round" fill="none" opacity=".7" />
    {/* knuckle hint between index and middle */}
    <path d="M 44 42 Q 48 48 46 54"
      stroke={color} strokeWidth="1.6" strokeLinecap="round" fill="none" opacity=".7" />
  </g>
);

// 1) Geben - hand drops a heart into open jar
const StepGive = ({ color = "#2a5fae", accent = "#f5c453" }) =>
<svg viewBox="0 0 160 130" width="100%" height="100%" aria-hidden="true">
    <HandHolding color={color} />
    {/* heart held between fingertips, just above the jar opening */}
    <HeartShape x={56} y={62} size={6} fill={accent} />
    <JarBody color={color} />
    {/* a couple of hearts already inside */}
    <HeartShape x={70} y={102} size={5} fill={accent} opacity={.7} />
    <HeartShape x={88} y={106} size={5} fill={accent} opacity={.85} />
  </svg>;


// 2) Warten - just the open jar with hearts settled inside
const StepShare = ({ color = "#2a5fae", accent = "#f5c453" }) =>
<svg viewBox="0 0 160 130" width="100%" height="100%" aria-hidden="true">
    <JarBody color={color} />
    {/* hearts settled */}
    <HeartShape x={68} y={100} size={5.5} fill={accent} opacity={.8} />
    <HeartShape x={86} y={104} size={5.5} fill={accent} opacity={.95} />
    <HeartShape x={78} y={92} size={5} fill={accent} opacity={.65} />
  </svg>;


// 3) Nehmen - hand reaching down lifts a heart out
const StepTake = ({ color = "#2a5fae", accent = "#f5c453" }) =>
<svg viewBox="0 0 160 130" width="100%" height="100%" aria-hidden="true">
    <HandHolding color={color} flip={true} />
    {/* heart in the hand's grip, just at the jar mouth */}
    <HeartShape x={104} y={62} size={6} fill={accent} />
    <JarBody color={color} />
    {/* one heart still inside */}
    <HeartShape x={76} y={104} size={5} fill={accent} opacity={.7} />
  </svg>;


// Gift category icons
const Gicons = {
  coffee: (c) => <g fill="none" stroke={c} {...stroke}>
    <path d="M 8 14 L 26 14 L 24 30 Q 24 32 22 32 L 12 32 Q 10 32 10 30 Z" />
    <path d="M 26 18 Q 32 18 32 22 Q 32 26 26 26" />
    <path d="M 14 8 Q 16 11 14 12 M 18 8 Q 20 11 18 12" />
  </g>,
  icecream: (c) => <g fill="none" stroke={c} {...stroke}>
    <path d="M 14 16 Q 14 8 20 8 Q 26 8 26 16 Z" />
    <path d="M 14 18 L 20 32 L 26 18 Z" />
    <path d="M 16 22 L 24 22" />
  </g>,
  yoga: (c) => <g fill="none" stroke={c} {...stroke}>
    <circle cx="20" cy="10" r="3" />
    <path d="M 20 14 L 20 22 M 12 26 Q 20 18 28 26 M 14 32 L 20 22 L 26 32" />
  </g>,
  shoe: (c) => <g fill="none" stroke={c} {...stroke}>
    <path d="M 6 24 Q 6 18 12 18 L 22 18 L 28 24 L 32 26 Q 34 28 32 30 L 8 30 Q 6 30 6 28 Z" />
    <path d="M 14 22 L 14 26 M 18 22 L 18 26" />
  </g>,
  ticket: (c) => <g fill="none" stroke={c} {...stroke}>
    <path d="M 6 14 L 34 14 L 34 18 Q 31 18 31 21 Q 31 24 34 24 L 34 28 L 6 28 L 6 24 Q 9 24 9 21 Q 9 18 6 18 Z" />
    <path d="M 16 18 L 16 24 M 22 18 L 22 24" strokeDasharray="2 2" />
  </g>,
  dog: (c) => <g fill="none" stroke={c} {...stroke}>
    <path d="M 8 22 L 8 14 L 14 18 L 22 18 L 28 14 L 28 22" />
    <path d="M 8 22 Q 8 30 14 30 L 28 30 Q 32 30 32 24" />
    <circle cx="14" cy="24" r="1" fill={c} />
    <circle cx="22" cy="24" r="1" fill={c} />
    <path d="M 18 26 L 18 28" />
  </g>,
  scissors: (c) => <g fill="none" stroke={c} {...stroke}>
    <circle cx="12" cy="12" r="4" />
    <circle cx="12" cy="28" r="4" />
    <path d="M 14 14 L 32 26 M 14 26 L 32 14" />
  </g>,
  plate: (c) => <g fill="none" stroke={c} {...stroke}>
    <ellipse cx="20" cy="20" rx="14" ry="3" />
    <ellipse cx="20" cy="20" rx="9" ry="2" />
    <path d="M 20 12 Q 20 8 22 6" />
  </g>
};

const GiftIcon = ({ kind, color = "#2a5fae" }) =>
<svg viewBox="0 0 40 40" width="36" height="36" aria-hidden="true">
    {Gicons[kind] ? Gicons[kind](color) : null}
  </svg>;


// Wave dividers
const Wave = ({ flip = false, fill = "#ebe4d6" }) =>
<svg className={"wave" + (flip ? " wave-up" : "")} viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
    <path d={flip ?
  "M0,80 C240,20 480,20 720,40 C960,60 1200,60 1440,30 L1440,80 L0,80 Z" :
  "M0,0 C240,60 480,60 720,40 C960,20 1200,20 1440,50 L1440,80 L0,80 Z"}
  fill={fill} style={{ fill: "rgb(235, 228, 214)", stroke: "red" }} />
  </svg>;


// Sun rays decoration
const SunRays = ({ size = 120, color = "#f5c453" }) =>
<svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
    <g stroke={color} strokeWidth="2" strokeLinecap="round" opacity=".7">
      {Array.from({ length: 12 }).map((_, i) => {
      const a = i * 30 * Math.PI / 180;
      const x1 = 60 + Math.cos(a) * 30,y1 = 60 + Math.sin(a) * 30;
      const x2 = 60 + Math.cos(a) * 50,y2 = 60 + Math.sin(a) * 50;
      return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
    })}
    </g>
    <circle cx="60" cy="60" r="22" fill={color} opacity=".25" />
    <circle cx="60" cy="60" r="14" fill={color} />
  </svg>;


// Doodle background for marketplace
const DoodleBG = () =>
<svg className="bg-doodle" viewBox="0 0 1200 600" preserveAspectRatio="none" aria-hidden="true">
    <g stroke="#2a5fae" fill="none" strokeWidth="1.2" strokeLinecap="round">
      <path d="M 60 480 Q 200 460 300 480 T 500 470" />
      <path d="M 700 120 Q 800 100 900 120 T 1100 110" />
      <path d="M 100 80 q 8 -8 16 0 q 8 8 16 0" />
      <path d="M 1080 480 q 8 -8 16 0 q 8 8 16 0" />
    </g>
  </svg>;


Object.assign(window, { StepGive, StepShare, StepTake, GiftIcon, Wave, SunRays, DoodleBG });