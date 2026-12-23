import s from './audit.module.scss';

export function Fingerprint() {
  return (
    <div className={s.art} aria-hidden="true">
      <svg viewBox="0 0 560 500" fill="none">
        <defs>
          <linearGradient id="ridge" x1="0" y1="0" x2="0.8" y2="1">
            <stop stopColor="#6043e7" />
            <stop offset=".46" stopColor="#e5deff" />
            <stop offset=".74" stopColor="#997bff" />
            <stop offset="1" stopColor="#4220b0" />
          </linearGradient>
          <radialGradient id="edge">
            <stop offset=".64" stopColor="white" />
            <stop offset="1" stopColor="black" />
          </radialGradient>
          <mask id="print-mask">
            <ellipse cx="280" cy="250" rx="181" ry="225" fill="url(#edge)" />
          </mask>
        </defs>
        <path stroke="#ada0e7" d="M74 82v-32h32M454 50h32v32M74 418v32h32M454 450h32v-32" />
        <g mask="url(#print-mask)">
          <g
            transform="rotate(23 280 250)"
            stroke="url(#ridge)"
            strokeWidth="3.6"
            strokeLinecap="round"
          >
            {Array.from({ length: 24 }, (_, i) => {
              const r = 9 + i * 8;
              return (
                <path
                  key={i}
                  pathLength="100"
                  strokeDasharray="25 1 33 1.4 30 1 7.6 1"
                  strokeDashoffset={(i * 37) % 100}
                  d={`M${250 - r * 1.35} 502 Q${280 - r} 390 ${280 - r} 225 a${r} ${r * 1.07} 0 0 1 ${2 * r} 0 Q${280 + r} 390 ${250 + r} 502`}
                />
              );
            })}
            <path d="M280 225Q280 390 250 502" />
          </g>
        </g>
      </svg>
      <div className={s.scan} />
    </div>
  );
}
