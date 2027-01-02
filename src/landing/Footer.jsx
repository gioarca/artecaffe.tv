import { AZIENDA } from "./content.js";
import { Marchio } from "./Segni.jsx";
import { useTesti } from "./testi/index.js";

/** La pagina è generata alla build: l'anno si corregge nel browser se nel frattempo è cambiato */
function Anno() {
  const anno = new Date().getFullYear();
  return (
    <span
      suppressHydrationWarning
      ref={(el) => {
        if (el) el.textContent = anno;
      }}
    >
      {anno}
    </span>
  );
}

/** Dati legali e firma. I valori sono in content.js; children: link di servizio (es. area di gestione) */
export default function Footer({ children }) {
  const a = AZIENDA;
  const t = useTesti();
  return (
    <footer className="bg-tostato text-panna">
      <div className="mx-auto grid w-full max-w-[88rem] gap-x-16 gap-y-10 px-5 py-12 md:px-10 md:py-14 lg:grid-cols-[1fr_auto]">
        <div className="flex items-center gap-4 self-start">
          <Marchio className="size-16 shrink-0" />
          <div>
            <p className="font-insegna text-2xl leading-none font-black tracking-[-0.015em]">
              artecaffè
            </p>
            <p className="mt-2">{t.motto}</p>
          </div>
        </div>
        <address className="leading-relaxed not-italic">
          <p className="font-bold">
            {a.titolare} · {a.forma}
          </p>
          <p>{a.indirizzo}</p>
          <p>
            <span className="whitespace-nowrap">
              {t.footer.partitaIva}{" "}
              <span className="font-orari">{a.partitaIva}</span>
            </span>
            {a.codiceFiscale && (
              <span className="whitespace-nowrap">
                {" "}
                · C.F. <span className="font-orari">{a.codiceFiscale}</span>
              </span>
            )}
          </p>
          <p>
            {t.footer.sedeLegale}: {a.sedeLegale}
          </p>
          <p>
            Email:{" "}
            <a
              className="inline-flex min-h-11 items-center underline decoration-1 underline-offset-[5px] hover:decoration-2"
              href={`mailto:${a.email}`}
            >
              {a.email}
            </a>
          </p>
        </address>
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-legno pt-5 lg:col-span-2">
          <p>
            © <Anno /> artecaffè, {t.footer.gia}
          </p>
          {children}
        </div>
      </div>
    </footer>
  );
}
