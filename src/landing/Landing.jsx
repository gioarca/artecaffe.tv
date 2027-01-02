import { FOTO, FUORI_MENU, GIORNATA, LOCALE, MOSTRA } from "./content.js";
import Footer from "./Footer.jsx";
import Scena from "./Scena.jsx";
import { Foglie, Icona, Marchio, Peperoncino, Timbro } from "./Segni.jsx";
import { LINGUE, percorso, Testi, testiDi, useTesti } from "./testi/index.js";

const INSTAGRAM = `https://www.instagram.com/${LOCALE.instagram}/`;
const bordo = "mx-auto w-full max-w-[88rem] px-5 md:px-10";
const link =
  "inline-flex min-h-11 items-center underline decoration-1 underline-offset-[5px] hover:decoration-2";
const titolo =
  "font-insegna text-[clamp(1.55rem,2.9vw,2.5rem)] leading-[1.18] font-extrabold tracking-[-0.02em] text-balance";

/** Link veri, uno per lingua: funzionano anche senza JavaScript e li seguono i motori di ricerca */
function Lingue() {
  const t = useTesti();
  return (
    <nav aria-label={t.lingue} className="flex gap-4 font-orari md:gap-5">
      {LINGUE.map(({ lingua, nomeLingua }) => (
        <a
          key={lingua}
          href={percorso(lingua)}
          hrefLang={lingua}
          lang={lingua}
          aria-label={nomeLingua}
          aria-current={lingua === t.lingua ? "page" : undefined}
          className="inline-flex min-h-11 min-w-6 items-center uppercase decoration-peperoncino decoration-2 underline-offset-[6px] hover:underline aria-[current=page]:font-medium aria-[current=page]:underline"
        >
          {lingua}
        </a>
      ))}
    </nav>
  );
}

function Apertura() {
  const t = useTesti();
  const riquadro =
    "block aspect-square w-full rounded-lg object-cover sm:aspect-[16/10] lg:aspect-auto lg:h-[min(62svh,40rem)]";
  return (
    <header className={bordo}>
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-2 pt-5 pb-5 md:pt-7 md:pb-7">
        <div className="flex items-center gap-[clamp(0.7rem,1.6vw,1.5rem)]">
          <Marchio className="size-[clamp(3.75rem,8.5vw,7.5rem)] shrink-0" />
          <h1 className="font-insegna text-[clamp(2.1rem,5.6vw,5rem)] leading-none font-black tracking-[-0.015em]">
            artecaffè
          </h1>
        </div>
        <div className="flex grow flex-wrap items-center justify-between gap-x-10 md:grow-0">
          <nav
            aria-label={t.sezioni}
            className="flex gap-4 whitespace-nowrap font-medium sm:gap-5 sm:text-lg md:gap-8"
          >
            <a className={link} href="#bar">
              {t.menu.bar}
            </a>
            <a className={link} href="#mostre">
              {t.menu.mostre}
            </a>
            <a className={link} href="#dove">
              {t.menu.dove}
            </a>
          </nav>
          <Lingue />
        </div>
      </div>
      {FOTO ? (
        <img className={riquadro} src={FOTO.src} alt={FOTO.alt[t.lingua]} />
      ) : (
        <Scena className={riquadro} descrizione={t.scena} />
      )}
      <div className="grid gap-x-16 gap-y-5 pt-10 md:grid-cols-[1.2fr_1fr] md:pt-14">
        <p className={titolo}>{t.motto}</p>
        <p className="max-w-[46ch] text-lg leading-relaxed text-pretty md:pt-1">
          {t.intro}
        </p>
      </div>
    </header>
  );
}

function Bar() {
  const t = useTesti();
  return (
    <section
      id="bar"
      className={`${bordo} grid grid-cols-1 gap-x-16 gap-y-8 py-20 md:py-28 lg:grid-cols-[1fr_1.7fr] lg:grid-rows-[auto_1fr]`}
    >
      <div>
        <h2 className={titolo}>{t.giornata.titolo}</h2>
        <p className="mt-3 text-lg">
          {t.giornata.sabato(t.ora(LOCALE.orarisabato.chiude))}
        </p>
      </div>
      <ul className="border-t border-kraft lg:col-start-2 lg:row-span-2 lg:row-start-1">
        {GIORNATA.map((f) => (
          <li
            key={f.chiave}
            className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 border-b border-kraft py-4 sm:gap-x-5 sm:text-lg xl:grid-cols-[auto_12rem_1fr_auto]"
          >
            <Icona
              nome={f.icona}
              className="row-span-2 size-8 sm:size-11 xl:row-span-1"
            />
            <h3 className="font-insegna text-lg font-bold tracking-[-0.01em] sm:text-xl">
              {t.giornata[f.chiave].nome}
            </h3>
            <p className="col-span-2 col-start-2 row-start-2 xl:col-span-1 xl:col-start-3 xl:row-start-1">
              {t.giornata[f.chiave].testo}
            </p>
            <p className="font-orari font-medium whitespace-nowrap text-peperoncino xl:col-start-4">
              {t.dalle(t.ora(f.dalle))}
            </p>
          </li>
        ))}
      </ul>
      {FUORI_MENU && (
        <div className="flex items-center gap-5 self-end rounded-lg bg-tostatura p-6">
          <svg
            className="w-14 shrink-0 sm:w-20"
            viewBox="44 48 168 56"
            aria-hidden="true"
          >
            <Peperoncino />
          </svg>
          <div className="min-w-0 hyphens-auto">
            <p>{t.fuoriMenu.etichetta}</p>
            <h3 className="mt-1 font-insegna text-lg leading-snug font-bold">
              {t.fuoriMenu.nome}
            </h3>
            <p className="mt-1">{t.fuoriMenu.testo}</p>
          </div>
        </div>
      )}
    </section>
  );
}

function Mostre() {
  const t = useTesti();
  return (
    <section id="mostre" className={bordo}>
      <div className="grid overflow-hidden rounded-lg bg-verde text-panna md:grid-cols-2">
        <div className="self-center px-6 py-12 md:px-12 md:py-16 lg:px-16">
          <h2 className={titolo}>{MOSTRA ? MOSTRA.titolo : t.mostre.titolo}</h2>
          {MOSTRA ? (
            <p className="mt-5 text-lg leading-relaxed">
              {MOSTRA.artista}
              <br />
              {MOSTRA.date[t.lingua]}
            </p>
          ) : (
            <p className="mt-5 max-w-[38ch] text-lg leading-relaxed text-pretty">
              {t.mostre.testo}
            </p>
          )}
          <a className={`${link} mt-3 text-lg`} href={INSTAGRAM}>
            {t.mostre.segui(`@${LOCALE.instagram}`)}
          </a>
        </div>
        {/* la cornice, sul motivo a foglie: con una mostra in corso ospita l'opera */}
        <div className="relative grid place-items-center px-6 py-12 md:px-10 md:py-16">
          <Foglie className="absolute inset-0" />
          <div className="relative w-full max-w-md border-[14px] border-marrone bg-panna p-6 md:p-8">
            {MOSTRA?.immagine ? (
              <img
                className="block w-full"
                src={MOSTRA.immagine}
                alt={MOSTRA.alt[t.lingua]}
              />
            ) : (
              <div className="grid aspect-[5/4] place-items-center bg-panna-2 p-4 text-center text-marrone">
                <p className="max-w-[12ch] font-insegna text-xl leading-snug font-bold">
                  {t.mostre.cornice}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Dove() {
  const t = useTesti();
  const orari = [
    [t.dove.feriali, t.dove.orario(LOCALE.orari.apre, LOCALE.orari.chiude)],
    [
      t.dove.sabato,
      t.dove.orario(LOCALE.orarisabato.apre, LOCALE.orarisabato.chiude),
    ],
    [t.dove.domenica, t.dove.chiuso],
  ];
  return (
    <section id="dove" className="mt-20 bg-marrone text-panna md:mt-28">
      <div
        className={`${bordo} flex flex-wrap items-center justify-between gap-x-16 gap-y-12 pt-16 pb-14 md:pt-20 md:pb-16`}
      >
        <div className="max-w-full">
          <h2 className="font-insegna text-[clamp(1.6rem,3.7vw,3.25rem)] leading-[1.15] font-extrabold tracking-[-0.03em] text-balance">
            {LOCALE.indirizzo}
            <br />
            {LOCALE.citta}
          </h2>
          <dl className="mt-7 max-w-md text-lg">
            {orari.map(([giorni, ore]) => (
              <div key={giorni} className="flex justify-between gap-6 py-1">
                <dt>{giorni}</dt>
                <dd className="font-orari whitespace-nowrap">{ore}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-4 flex flex-wrap gap-x-9 text-lg">
            <a
              className={link}
              href={LOCALE.mappa}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.dove.mappa}
            </a>
            <a
              className={link}
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          </div>
        </div>
        <Timbro
          className="size-[clamp(13rem,22vw,19rem)]"
          descrizione={t.timbro}
        />
      </div>
    </section>
  );
}

/** lingua: "it", "en" o "de". children: link di servizio in fondo alla pagina (es. area di gestione) */
export default function Landing({ lingua, children }) {
  return (
    <Testi value={testiDi(lingua)}>
      <div className="landing overflow-x-clip bg-panna font-testo text-marrone antialiased">
        <Apertura />
        <main>
          <Bar />
          <Mostre />
          <Dove />
        </main>
        <Footer>{children}</Footer>
      </div>
    </Testi>
  );
}
