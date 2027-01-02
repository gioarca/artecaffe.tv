import { createContext, use } from "react";
import de from "./de.js";
import en from "./en.js";
import it from "./it.js";

// La prima è la lingua principale e sta in "/", le altre in "/en", "/de"…
// Per aggiungerne una: copiare en.js, tradurlo e metterlo in questo elenco.
export const LINGUE = [it, en, de];

export const percorso = (lingua) =>
  lingua === LINGUE[0].lingua ? "/" : `/${lingua}`;
export const testiDi = (lingua) =>
  LINGUE.find((t) => t.lingua === lingua) ?? LINGUE[0];

export const Testi = createContext(LINGUE[0]);
export const useTesti = () => use(Testi);
