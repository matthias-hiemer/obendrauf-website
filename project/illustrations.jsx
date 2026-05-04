// Hand-drawn-style illustrations - simple, warm, no AI-slop
// Strokes are lightweight; rounded line caps; slight wobble for warmth.

const I = window.React;

const stroke = { fill: "none", strokeWidth: 2.4, strokeLinecap: "round", strokeLinejoin: "round" };

// Step illustrations - PNG assets, normalised via CSS
const StepGive = () => <img className="step-img" src="assets/step-give.png" alt="" aria-hidden="true" />;
const StepShare = () => <img className="step-img" src="assets/step-wait.png" alt="" aria-hidden="true" />;
const StepTake = () => <img className="step-img" src="assets/step-take.png" alt="" aria-hidden="true" />;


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