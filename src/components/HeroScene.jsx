// An illustrated island scene for the hero: sky and sun follow Belize time of day
// (data-daypart on <html>), waves drift, the palm sways, and the cart bobs along the road.
// Pure SVG + CSS: no image download, so it paints instantly and keeps the page fast.
export default function HeroScene({ className = '' }) {
  return (
    <svg
      className={`hero-scene ${className}`}
      viewBox="0 0 640 520"
      role="img"
      aria-label="Illustration of a Scorpion golf cart driving along the Ambergris Caye shoreline under a palm tree"
    >
      <defs>
        <linearGradient id="hs-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--hs-sky-a)' }} />
          <stop offset="1" style={{ stopColor: 'var(--hs-sky-b)' }} />
        </linearGradient>
        <linearGradient id="hs-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--hs-sea-a)' }} />
          <stop offset="1" style={{ stopColor: 'var(--hs-sea-b)' }} />
        </linearGradient>
      </defs>

      <rect width="640" height="520" fill="url(#hs-sky)" />
      <circle className="hs-sun" cx="470" cy="150" r="58" />
      <circle className="hs-sun-glow" cx="470" cy="150" r="96" />
      <g className="hs-cloud hs-cloud-a" fill="#fff" opacity=".85"><rect x="60" y="92" width="120" height="26" rx="13" /><rect x="92" y="74" width="70" height="30" rx="15" /></g>
      <g className="hs-cloud hs-cloud-b" fill="#fff" opacity=".7"><rect x="330" y="46" width="96" height="20" rx="10" /><rect x="352" y="32" width="52" height="24" rx="12" /></g>

      {/* sea */}
      <rect y="256" width="640" height="150" fill="url(#hs-sea)" />
      <g className="hs-waves" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" opacity=".55">
        <path d="M40 286q18-8 36 0t36 0" /><path d="M300 280q18-8 36 0t36 0" /><path d="M470 300q18-8 36 0t36 0" />
        <path d="M120 322q18-8 36 0t36 0" /><path d="M380 336q18-8 36 0t36 0" /><path d="M20 352q18-8 36 0t36 0" />
      </g>
      {/* little dock and boat */}
      <g fill="#8a5a2b"><rect x="500" y="262" width="120" height="8" rx="2" />{[512, 546, 580, 610].map((x) => <rect key={x} x={x} y="270" width="6" height="26" />)}</g>
      <g className="hs-boat"><path d="M420 262h54l-10 14h-34z" fill="#fff" /><path d="M446 226v32l24-4z" fill="#f2b544" /><rect x="445" y="224" width="2" height="38" fill="#0b3b29" /></g>

      {/* sand and road */}
      <path d="M0 392q160-34 340-20t300-6v154H0z" fill="#f3dfb2" />
      <path d="M0 440q200-28 640-6v86H0z" fill="#ead29a" />
      <rect y="452" width="640" height="68" fill="#5b665f" />
      <rect y="452" width="640" height="6" fill="#3e4943" />
      <rect className="hs-road" y="484" width="700" height="5" fill="url(#hs-dash)" />
      <pattern id="hs-dash" width="52" height="5" patternUnits="userSpaceOnUse"><rect width="30" height="5" rx="2" fill="#f2b544" /></pattern>

      {/* palm */}
      <g className="hs-palm" stroke="#2b694d" strokeWidth="9" strokeLinecap="round" fill="none">
        <path d="M110 420c-4-56 2-112 22-156" stroke="#7a5230" strokeWidth="12" />
        <path d="M132 264C112 224 70 210 24 224c36 0 66 14 86 44" />
        <path d="M132 264c8-44 50-74 98-70-34 10-60 36-72 70" />
        <path d="M132 264c-42-6-84 12-100 52 26-22 58-32 92-26" />
        <path d="M132 264c42-2 78 22 88 62-20-22-50-34-80-30" />
      </g>

      {/* cart */}
      <g className="hs-cart" transform="translate(150 250) scale(.6)">
        <ellipse cx="330" cy="392" rx="270" ry="18" fill="rgba(0,0,0,.22)" />
        <rect x="70" y="34" width="470" height="30" rx="15" fill="#f2b544" />
        <rect x="86" y="58" width="438" height="10" rx="5" fill="#d99a2b" />
        <path d="M470 66 L500 250" stroke="#0b3b29" strokeWidth="16" strokeLinecap="round" />
        <path d="M130 66 L118 250" stroke="#0b3b29" strokeWidth="16" strokeLinecap="round" />
        <path d="M470 70 L498 232 L476 232 L452 70 Z" fill="rgba(198,239,233,.65)" />
        <rect x="170" y="150" width="34" height="110" rx="14" fill="#e8d8b8" />
        <rect x="300" y="150" width="34" height="110" rx="14" fill="#e8d8b8" />
        <rect x="160" y="238" width="120" height="30" rx="12" fill="#f3e6cc" />
        <rect x="290" y="238" width="120" height="30" rx="12" fill="#f3e6cc" />
        <path d="M420 250 L446 196" stroke="#0b3b29" strokeWidth="10" strokeLinecap="round" />
        <ellipse cx="452" cy="188" rx="30" ry="10" transform="rotate(-28 452 188)" fill="none" stroke="#0b3b29" strokeWidth="9" />
        <path d="M66 330 L66 288 Q66 262 92 262 L520 262 Q548 262 566 286 L604 330 Z" fill="#fff" />
        <path d="M66 330 L604 330" stroke="#0b3b29" strokeWidth="10" strokeLinecap="round" />
        <path d="M90 296 L560 296" stroke="#2b694d" strokeWidth="10" strokeLinecap="round" />
        <circle cx="588" cy="306" r="9" fill="#f2b544" />
        <g className="hs-wheel"><circle cx="168" cy="336" r="56" fill="#1f2a24" /><circle cx="168" cy="336" r="26" fill="#f2b544" /><circle cx="168" cy="336" r="9" fill="#1f2a24" /></g>
        <g className="hs-wheel"><circle cx="482" cy="336" r="56" fill="#1f2a24" /><circle cx="482" cy="336" r="26" fill="#f2b544" /><circle cx="482" cy="336" r="9" fill="#1f2a24" /></g>
      </g>
    </svg>
  );
}
