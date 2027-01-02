// I segni della brand identity: marchio, peperoncino, foglia, timbro, motivo a foglie e icone.
const FOGLIA = 'M0,0 C10,-14 34,-14 44,0 C34,14 10,14 0,0 Z';

export function Peperoncino({ transform, picciolo = 'var(--color-verde)', colore = 'var(--color-peperoncino)' }) {
  return (
    <g transform={transform}>
      <path d="M60,58 C100,78 160,80 206,56 C186,96 108,106 62,74 C52,70 52,62 60,58 Z" fill={colore} />
      <ellipse cx="58" cy="66" rx="9" ry="13" fill={picciolo} />
    </g>
  );
}

function Rametto() {
  const venatura = <path d="M5,0 H38" stroke="var(--color-panna)" strokeWidth="2" strokeLinecap="round" />;
  return (
    <>
      <circle cx="100" cy="100" r="98" fill="var(--color-tostatura)" />
      <circle cx="100" cy="100" r="80" fill="var(--color-panna)" />
      <g fill="none" stroke="var(--color-marrone)" strokeLinecap="round">
        <path d="M72,150 C84,122 96,94 124,58" strokeWidth="5" />
        <path d="M90,110 L76,104" strokeWidth="4" />
      </g>
      <g fill="var(--color-verde)">
        <g transform="translate(112,74) rotate(-135)">
          <path d={FOGLIA} />
          {venatura}
        </g>
        <g transform="translate(118,66) rotate(-35) scale(0.9)">
          <path d={FOGLIA} />
          {venatura}
        </g>
        <path d={FOGLIA} transform="translate(124,58) rotate(-80) scale(0.55)" />
        <g transform="translate(101,91) rotate(-4) scale(1.15)">
          <path d={FOGLIA} />
          {venatura}
        </g>
        <g transform="translate(83,125) rotate(24) scale(1.3)">
          <path d={FOGLIA} />
          {venatura}
        </g>
      </g>
      <g transform="translate(66,100) rotate(-30)">
        <ellipse rx="13" ry="18" fill="var(--color-marrone)" />
        <path d="M0,-14 C-5,-6 5,6 0,14" fill="none" stroke="var(--color-panna)" strokeWidth="3" strokeLinecap="round" />
      </g>
    </>
  );
}

/** Il marchio: un rametto di caffè con le foglie e un chicco, nel cerchio della tostatura */
export function Marchio({ className }) {
  return (
    <svg className={className} viewBox="0 0 200 200" aria-hidden="true">
      <Rametto />
    </svg>
  );
}

export function Timbro({ className, descrizione }) {
  return (
    <svg className={className} viewBox="0 0 200 200" role="img" aria-label={descrizione}>
      <path id="giro-timbro" d="M16,100 a84,84 0 1,1 168,0 a84,84 0 1,1 -168,0" fill="none" />
      <circle cx="100" cy="100" r="98" fill="var(--color-panna)" />
      <text fontFamily="var(--font-orari)" fontWeight="500" fontSize="12.5" fill="var(--color-marrone)">
        <textPath href="#giro-timbro" textLength="515">
          ARTECAFFÈ · COLAZIONI E APERITIVI · TREVISO ·
        </textPath>
      </text>
      <svg x="33" y="33" width="134" height="134" viewBox="0 0 200 200">
        <Rametto />
      </svg>
    </svg>
  );
}

/** Motivo a foglie, da mettere su fondo verde */
export function Foglie({ className }) {
  return (
    <svg className={className} aria-hidden="true" width="100%" height="100%">
      <pattern id="motivo-foglie" width="96" height="80" patternUnits="userSpaceOnUse">
        {['translate(10,44)', 'translate(58,74)'].map((t) => (
          <g key={t} transform={`${t} rotate(-35) scale(0.75)`}>
            <path d={FOGLIA} fill="var(--color-verde-2)" />
            <path d="M5,0 H38" stroke="var(--color-verde)" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        ))}
      </pattern>
      <rect width="100%" height="100%" fill="url(#motivo-foglie)" />
    </svg>
  );
}

const ICONE = {
  caffe: ['M10,18 H32 V26 A11,11 0 0 1 10,26 Z', 'M32,20 H36 A4,4 0 0 1 36,28 H32', 'M6,41 H40', 'M18,5 C15,8 21,10 18,13', 'M25,5 C22,8 28,10 25,13'],
  brioche: ['M6,32 C9,16 39,16 42,32 C36,28 30,28 24,32 C18,28 12,28 6,32 Z', 'M16,21 L19,29', 'M24,18 V30', 'M32,21 L29,29'],
  spritz: ['M14,8 H34 L32,20 A8,8 0 0 1 16,20 Z', 'M24,28 V40', 'M16,40 H32', 'M30,9 a5,5 0 1 1 10,0 a5,5 0 1 1 -10,0'],
  tramezzino: ['M6,36 L24,10 L42,36 Z', 'M11,30 H37'],
};

export function Icona({ nome, className }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      {ICONE[nome].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
