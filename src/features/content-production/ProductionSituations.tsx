import { productionSituations } from './data';
import s from '@/features/development/ServiceSections.module.scss';
import art from './ProductionSituations.module.scss';

function Illustration({ index }: { index: number }) {
  return (
    <svg className={art.illustration} viewBox="0 0 600 350" fill="none" aria-hidden="true">
      {index === 0 && <>
        <g transform="rotate(-9 240 180)">
          <rect x="142" y="52" width="212" height="268" rx="16" fill="#d2cbe6" />
          <rect x="160" y="38" width="212" height="268" rx="16" fill="white" stroke="#d6d6d6" />
          <rect x="184" y="65" width="64" height="9" rx="4.5" fill="#302168" />
          <path d="M184 105h155M184 122h124M184 159h155M184 176h144M184 213h155M184 230h106" stroke="#cdcad3" strokeWidth="7" strokeLinecap="round" />
          <rect x="184" y="257" width="86" height="24" rx="12" fill="#ece9f3" />
        </g>
        <g transform="rotate(8 404 190)">
          <rect x="316" y="112" width="178" height="124" rx="16" fill="#302168" />
          <path d="m390 150 38 24-38 24z" fill="white" />
          <rect x="333" y="216" width="142" height="3" rx="1.5" fill="#8d80b8" />
          <circle cx="367" cy="217" r="5" fill="white" />
        </g>
        <circle cx="418" cy="269" r="24" fill="white" />
        <path d="m407 269 7 7 15-16" stroke="#302168" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </>}
      {index === 1 && <>
        <rect x="81" y="62" width="438" height="248" rx="16" fill="#24212b" />
        <path d="M82 91h436" stroke="#4b4656" />
        <circle cx="100" cy="77" r="4" fill="#aaa1c0" /><circle cx="114" cy="77" r="4" fill="#777080" />
        <rect x="104" y="108" width="234" height="112" rx="8" fill="#504074" />
        <circle cx="274" cy="147" r="38" fill="#9d8cbd" />
        <path d="m106 209 72-72 79 83H106z" fill="#c6badc" />
        <rect x="358" y="108" width="137" height="7" rx="3.5" fill="#746c82" />
        <path d="M358 132h103M358 151h126M358 171h85" stroke="#4b4656" strokeWidth="6" strokeLinecap="round" />
        {[0, 1, 2].map((row) => <g key={row}>
          <rect x="106" y={239 + row * 18} width="80" height="11" rx="3" fill="#60507f" />
          <rect x="192" y={239 + row * 18} width={row === 1 ? 164 : 112} height="11" rx="3" fill={row === 1 ? '#b9aad5' : '#8d79b3'} />
          <rect x={row === 1 ? 362 : 310} y={239 + row * 18} width="94" height="11" rx="3" fill="#60507f" />
        </g>)}
        <path d="M271 229v68" stroke="white" strokeWidth="2" /><path d="m266 229 5 7 5-7" fill="white" />
      </>}
      {index === 2 && <>
        {[0, 1, 2].map((card) => <g key={card} transform={`translate(${100 + card * 135} ${card === 1 ? 38 : 65}) rotate(${(card - 1) * 9} 65 120)`}>
          <rect width="130" height="240" rx="16" fill={card === 1 ? '#302168' : 'white'} stroke={card === 1 ? '#302168' : '#d6d6d6'} />
          <rect x="15" y="18" width="62" height="5" rx="2.5" fill={card === 1 ? '#ada0ce' : '#b1a6c8'} />
          <rect x="15" y="43" width="100" height="110" rx="10" fill={card === 1 ? '#67538f' : '#e5dfef'} />
          <circle cx="65" cy="98" r={25 + card * 4} fill={card === 1 ? '#c5b9de' : '#9c8ab9'} />
          <path d="M17 174h94M17 186h72" stroke={card === 1 ? '#d7cee7' : '#b8aec9'} strokeWidth="5" strokeLinecap="round" />
          <rect x="15" y="206" width="100" height="19" rx="9.5" fill={card === 1 ? 'white' : '#302168'} />
        </g>)}
      </>}
      {index === 3 && <>
        <g transform="rotate(-5 285 170)">
          <rect x="114" y="48" width="350" height="256" rx="18" fill="white" stroke="#d6d6d6" />
          <path d="M115 102h348" stroke="#e3e0e8" />
          <rect x="139" y="72" width="100" height="9" rx="4.5" fill="#302168" />
          {[0, 1, 2, 3, 4].map((col) => [0, 1, 2].map((row) => <rect key={`${col}-${row}`} x={137 + col * 62} y={121 + row * 54} width="47" height="39" rx="7" fill={(col + row) % 3 === 0 ? '#302168' : (col + row) % 3 === 1 ? '#d2c7e6' : '#f0edf5'} />))}
          <path d="m206 194 6 6 13-14m124-40 6 6 13-14m0 94 6 6 13-14" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
        </g>
        <rect x="388" y="229" width="134" height="55" rx="14" fill="#302168" />
        <circle cx="416" cy="256" r="13" stroke="white" strokeWidth="1.5" />
        <path d="M416 248v8l6 4M442 250h59M442 262h43" stroke="white" strokeWidth="2" strokeLinecap="round" />
      </>}
    </svg>
  );
}

export function ProductionSituations() {
  return (
    <section className={`${s.section} ${s.build}`} aria-labelledby="production-situations">
      <div className={s.container}>
        <h2 id="production-situations" className={s.heading}>З чим можна прийти</h2>
        <div className={s.bento}>
          {productionSituations.map((item, index) => (
            <article className={`${s.buildCard} ${index === 0 || index === 3 ? s.large : ''}`} key={item.title}>
              <div className={s.buildInfo}><h3>{item.title}</h3><p>{item.text}</p></div>
              <div className={s.buildMedia}><Illustration index={index} /></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
