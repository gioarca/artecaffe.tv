import { Peperoncino } from './Segni.jsx';

// L'interno del caffè, disegnato con i colori della palette. Occupa il posto della foto finché FOTO è null.
const P = 'var(--color-panna)';
const P2 = 'var(--color-panna-2)';
const C = 'var(--color-kraft)';
const L = 'var(--color-legno)';
const M = 'var(--color-marrone)';
const V = 'var(--color-verde)';
const V2 = 'var(--color-verde-2)';
const A = 'var(--color-tostatura)';
const R = 'var(--color-peperoncino)';

function Quadro({ x, y, w, h, cornice = M, children }) {
  const id = `q${x}-${y}`;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="5" y="8" width={w} height={h} fill={M} opacity="0.14" />
      <rect width={w} height={h} fill={cornice} />
      <rect x="9" y="9" width={w - 18} height={h - 18} fill={P} />
      <clipPath id={id}>
        <rect x="22" y="22" width={w - 44} height={h - 44} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
    </g>
  );
}

function Lampada({ x, y }) {
  return (
    <g>
      <path d={`M${x} 0V${y}`} stroke={M} strokeWidth="4" />
      <path d={`M${x - 62} ${y + 50}Q${x - 54} ${y} ${x} ${y - 6}Q${x + 54} ${y} ${x + 62} ${y + 50}Z`} fill={A} />
      <path d={`M${x - 24} ${y + 50}a24 18 0 0 0 48 0Z`} fill={P} />
    </g>
  );
}

function Tavolino({ x }) {
  return (
    <g>
      <ellipse cx={x} cy="722" rx="74" ry="11" fill={M} opacity="0.25" />
      <path d={`M${x} 572V704`} stroke={M} strokeWidth="13" />
      <path d={`M${x - 58} 720Q${x - 6} 712 ${x} 684Q${x + 6} 712 ${x + 58} 720Z`} fill={M} />
      <rect x={x - 118} y="558" width="236" height="17" rx="8" fill={P} />
      <rect x={x - 112} y="573" width="224" height="6" rx="3" fill={C} />
    </g>
  );
}

function Tazza({ x, y = 558, colore = P, vapore }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="-2" rx="38" ry="5" fill={colore} stroke={M} strokeWidth="2.5" />
      <path d="M22-29q19-3 17 10t-23 9" fill="none" stroke={M} strokeWidth="5" />
      <path d="M-25-35H25Q24-6 9-5H-9Q-24-6-25-35Z" fill={colore} stroke={M} strokeWidth="2.5" />
      <ellipse cx="0" cy="-35" rx="25" ry="5" fill={L} stroke={M} strokeWidth="2.5" />
      {vapore && (
        <path className="vapore" d="M-7-50q-9-12 0-24t0-24M9-50q-9-12 0-24t0-24" fill="none" stroke={P} strokeWidth="5" strokeLinecap="round" />
      )}
    </g>
  );
}

/** Sedia in legno curvato, vista di lato e un po' di dietro */
function Sedia({ x, verso = 1 }) {
  return (
    <g transform={`translate(${x} 0) scale(${verso} 1)`} fill="none" stroke={M} strokeWidth="10" strokeLinecap="round">
      <path d="M-46 628Q-60 486 0 484T46 628" />
      <path d="M-24 624Q-30 520 0 518T24 624" strokeWidth="6" />
      <path d="M-46 640L-58 738M46 640L58 738M-26 640L-30 716M26 640L30 716" />
      <path d="M-46 690Q0 676 46 690" strokeWidth="5" />
      <ellipse cx="0" cy="634" rx="58" ry="11" fill={C} strokeWidth="7" />
    </g>
  );
}

function Foglie({ x, y, s = 1 }) {
  const foglia = 'M0 0Q-17-26 0-60Q17-26 0 0Z';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[-68, -38, -12, 16, 44, 70].map((a, i) => (
        <path key={a} d={foglia} transform={`rotate(${a}) translate(0 -14) scale(${i % 2 ? 1.25 : 1})`} fill={i % 2 ? V : V2} />
      ))}
    </g>
  );
}

function Finestra() {
  return (
    <g>
      <path d="M70 446V186a128 128 0 0 1 256 0V446Z" fill={M} />
      <clipPath id="vetro">
        <path d="M84 434V186a114 114 0 0 1 228 0V434Z" />
      </clipPath>
      <g clipPath="url(#vetro)">
        <rect x="70" y="40" width="270" height="410" fill={P} />
        {/* la casa di fronte, con il portico */}
        <path d="M70 176H340V450H70Z" fill={C} />
        <path d="M60 180L198 140L340 180Z" fill={L} />
        {[104, 178, 252].map((x) => (
          <g key={x}>
            <rect x={x} y="206" width="36" height="58" fill={V} />
            <path d={`M${x + 18} 206v58`} stroke={C} strokeWidth="3" />
          </g>
        ))}
        {[84, 166, 248].map((x) => (
          <path key={x} d={`M${x} 450V340a33 33 0 0 1 66 0V450Z`} fill={M} opacity="0.78" />
        ))}
      </g>
      <path d="M198 72V434M84 196H312M84 316H312" stroke={M} strokeWidth="8" />
      <rect x="54" y="438" width="288" height="17" rx="3" fill={M} />
      <path d="M262 438l-8-44h56l-8 44Z" fill={P} stroke={M} strokeWidth="2.5" />
      <Foglie x={282} y={404} s={0.95} />
    </g>
  );
}

function Banco() {
  return (
    <g>
      <rect x="1238" y="206" width="380" height="13" fill={M} />
      {[1262, 1312, 1362].map((x) => (
        <path key={x} d={`M${x} 172h38q-2 32-12 34h-14q-10-2-12-34Z`} fill={P} stroke={M} strokeWidth="2.5" />
      ))}
      <rect x="1424" y="140" width="42" height="66" rx="5" fill={L} />
      <rect x="1430" y="130" width="30" height="13" rx="3" fill={M} />
      <rect x="1478" y="152" width="42" height="54" rx="5" fill={V2} />
      <rect x="1484" y="142" width="30" height="13" rx="3" fill={M} />
      <Foglie x={1566} y={186} s={0.8} />
      <path d="M1546 178h40l-6 28h-28Z" fill={C} />

      {/* la treccia di peperoncini, appesa alla mensola */}
      <path d="M1398 219V264" stroke={M} strokeWidth="3" />
      {[
        [1398, 232, 62],
        [1398, 232, 118],
        [1398, 252, 58],
        [1398, 252, 122],
        [1398, 264, 90],
      ].map(([x, y, a]) => (
        <Peperoncino key={`${y}-${a}`} transform={`translate(${x} ${y}) rotate(${a}) scale(0.26) translate(-58 -66)`} />
      ))}

      {/* macchina del caffè */}
      <rect x="1372" y="326" width="206" height="104" rx="16" fill={R} />
      <rect x="1372" y="350" width="206" height="12" fill={P2} />
      <path d="M1392 326v-12h166v12" fill="none" stroke={M} strokeWidth="6" />
      <circle cx="1548" cy="392" r="11" fill={P} />
      {[1418, 1482].map((x) => (
        <g key={x}>
          <rect x={x - 17} y="376" width="34" height="14" rx="4" fill={M} />
          <path d={`M${x} 383h-34`} stroke={M} strokeWidth="7" strokeLinecap="round" />
          <path d={`M${x - 12} 408h24q-1 18-7 18h-10q-6 0-7-18Z`} fill={P} />
        </g>
      ))}
      <rect x="1364" y="428" width="222" height="14" rx="4" fill={M} />

      {/* brioche sotto la campana */}
      <path d="M1222 432q8-34 34-34t30 34ZM1276 432q6-30 30-30t32 30Z" fill={L} />
      <path d="M1238 428q4-18 12-28M1262 428q0-18-2-28M1292 430q4-16 10-26M1316 430q-2-16-6-26" stroke={M} strokeWidth="3" fill="none" />
      <path d="M1206 434v-24a74 74 0 0 1 148 0v24Z" fill={P} opacity="0.3" />
      <circle cx="1280" cy="330" r="8" fill={M} />
      <rect x="1196" y="432" width="168" height="10" rx="4" fill={P} />

      <rect x="1168" y="440" width="460" height="20" rx="4" fill={P} />
      <rect x="1184" y="460" width="440" height="284" fill={L} />
      <rect x="1184" y="460" width="440" height="9" fill={M} opacity="0.35" />
      {[1206, 1348, 1490].map((x) => (
        <rect key={x} x={x} y="492" width="122" height="222" fill="none" stroke={M} strokeWidth="5" opacity="0.6" />
      ))}
      <rect x="1184" y="732" width="440" height="14" fill={M} />
    </g>
  );
}

export default function Scena({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1600 780"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="L'interno di un caffè: quadri alla parete, due tavolini con le tazzine, il banco con la macchina del caffè e una finestra sui portici"
    >
      <radialGradient id="luce">
        <stop offset="0" stopColor={P} stopOpacity="0.95" />
        <stop offset="1" stopColor={P} stopOpacity="0" />
      </radialGradient>
      <rect width="1600" height="780" fill={P2} />
      <ellipse cx="400" cy="190" rx="250" ry="210" fill="url(#luce)" />
      <ellipse cx="1172" cy="190" rx="250" ry="210" fill="url(#luce)" />
      <g>
        <rect x="-10" y="455" width="1620" height="200" fill={V} />
        <rect x="-10" y="446" width="1620" height="13" fill={V2} />
        <rect x="-10" y="648" width="1620" height="150" fill={L} />
        <path d="M-10 690H1610M-10 740H1610M180 650V690M620 650V690M1080 650V690M380 690V740M860 690V740M90 740V790M700 740V790M1140 740V790" stroke={M} strokeWidth="3" opacity="0.35" />
        <rect x="-10" y="640" width="1620" height="13" fill={M} />

        <Finestra />
        <Lampada x={400} y={92} />
        <Lampada x={1172} y={92} />

        <Quadro x={496} y={104} w={164} h={214}>
          <rect width="200" height="240" fill={P2} />
          <circle cx="98" cy="78" r="29" fill={A} />
          <path d="M0 140Q50 96 100 136T200 118V240H0Z" fill={V2} />
          <path d="M0 176Q70 138 200 184V240H0Z" fill={V} />
        </Quadro>
        <Quadro x={684} y={76} w={142} h={128} cornice={L}>
          <rect width="160" height="140" fill={A} />
          <path d="M42 54h50q0 42-16 42H58Q42 96 42 54ZM92 62q18-2 14 12t-18 8" fill={P} />
        </Quadro>
        <Quadro x={684} y={228} w={142} h={112} cornice={V}>
          <rect width="160" height="130" fill={C} />
          <path d="M22 74h100M22 58h100" stroke={M} strokeWidth="6" />
          <path d="M44 90V48q16-18 26 0V90ZM82 90V48q16-18 26 0V90Z" fill={M} />
        </Quadro>
        <Quadro x={850} y={92} w={220} h={236}>
          <rect width="240" height="260" fill={P2} />
          <circle cx="110" cy="118" r="66" fill={A} />
          <Peperoncino transform="translate(76 62) rotate(38) scale(0.86) translate(-58 -66)" />
        </Quadro>

        {/* la panca */}
        <rect x="444" y="452" width="690" height="124" rx="26" fill={C} />
        <path d="M582 456V572M720 456V572M858 456V572M996 456V572" stroke={L} strokeWidth="4" opacity="0.6" />
        <rect x="432" y="566" width="714" height="38" rx="14" fill={L} />
        <path d="M466 604V654M1112 604V654M789 604V654" stroke={M} strokeWidth="12" />

        <Tavolino x={600} />
        <Tavolino x={970} />
        <Tazza x={560} vapore />
        <g>
          <rect x="622" y="546" width="78" height="12" rx="2" fill={V2} />
          <rect x="628" y="535" width="68" height="11" rx="2" fill={M} />
        </g>
        <Tazza x={1032} />
        <path d="M914 558q-14-22-4-38h30q10 16-4 38Z" fill={V2} stroke={M} strokeWidth="2.5" />
        <path d="M925 520Q921 486 908 462M925 520Q930 480 946 456M925 520V448" stroke={M} strokeWidth="3.5" fill="none" />
        <path d="M908 466q-20-8-18-28 20 6 18 28ZM946 460q2-24 22-28 2 22-22 28ZM925 452q-15-18 0-38 15 20 0 38Z" fill={P} stroke={M} strokeWidth="2" />

        <Sedia x={786} />
        <Banco />
      </g>
    </svg>
  );
}
