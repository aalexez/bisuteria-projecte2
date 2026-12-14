// =====================================================================
//  comu.js · Funcions que fan servir totes les pàgines:
//  la cistella guardada a localStorage, el comptador de la capçalera
//  i el format dels preus.
// =====================================================================

const CLAU_CISTELLA = "nus-cistella";
export const QUANTITAT_MAXIMA = 10;

// Cada línia: { id, nom, imatge, preu, pctIva, pvp, quantitat }
export function llegirCistella() {
  try {
    return JSON.parse(localStorage.getItem(CLAU_CISTELLA)) ?? [];
  } catch {
    return [];
  }
}

export function desarCistella(cistella) {
  localStorage.setItem(CLAU_CISTELLA, JSON.stringify(cistella));
  actualitzarComptador();
}

export function afegirACistella(producte, quantitat = 1) {
  const cistella = llegirCistella();
  const linia = cistella.find(l => l.id === producte.id);
  if (linia) {
    linia.quantitat = Math.min(QUANTITAT_MAXIMA, linia.quantitat + quantitat);
  } else {
    const { id, nom, imatge, preu, pctIva, pvp } = producte;
    cistella.push({ id, nom, imatge, preu, pctIva, pvp, quantitat: Math.min(QUANTITAT_MAXIMA, quantitat) });
  }
  desarCistella(cistella);
}

export function actualitzarComptador() {
  const total = llegirCistella().reduce((suma, l) => suma + l.quantitat, 0);
  const comptador = document.getElementById("comptador-cistella");
  if (comptador) comptador.textContent = total;
}

export function formatEur(valor) {
  return valor.toLocaleString("ca-ES", { style: "currency", currency: "EUR" });
}

export function mostrarMissatge(text, ok = false) {
  const missatge = document.getElementById("missatge");
  if (!missatge) return;
  missatge.textContent = text;
  missatge.classList.toggle("ok", ok);
  missatge.hidden = false;
}

document.addEventListener("DOMContentLoaded", actualitzarComptador);
