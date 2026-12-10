// =====================================================================
//  fitxa.js · Mostra un producte a partir de l'id de la URL
//  (fitxa.html?id=3) i l'afegeix a la cistella.
// =====================================================================

import { getProducte } from "./api.js";
import { afegirACistella, formatEur, mostrarMissatge, QUANTITAT_MAXIMA } from "./comu.js";

const id = new URLSearchParams(location.search).get("id");
let producte = null;

async function iniciar() {
  if (!id) {
    mostrarMissatge("No s'ha indicat cap producte.");
    return;
  }
  try {
    producte = await getProducte(id);
    pintar(producte);
  } catch (e) {
    document.getElementById("fitxa-nom").textContent = "Producte no trobat";
    mostrarMissatge(e.message);
  }
}

function pintar(p) {
  document.title = `${p.nom} · Nus`;
  document.getElementById("ruta-nom").textContent = p.nom;
  document.getElementById("fitxa-imatge").src = `img/productes/${p.imatge}`;
  document.getElementById("fitxa-imatge").alt = p.nom;
  document.getElementById("fitxa-categoria").textContent = p.categoria.nom;
  document.getElementById("fitxa-nom").textContent = p.nom;
  document.getElementById("fitxa-descripcio").textContent = p.descripcio;
  document.getElementById("fitxa-material").textContent = p.material;
  document.getElementById("fitxa-pvp").textContent = formatEur(p.pvp);
  document.getElementById("fitxa-desglossament").textContent =
    `${formatEur(p.preu)} + IVA ${p.pctIva} %`;
}

document.getElementById("form-afegir").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!producte) return;
  const quantitat = Number(new FormData(e.target).get("quantitat"));
  if (!Number.isInteger(quantitat) || quantitat < 1 || quantitat > QUANTITAT_MAXIMA) {
    mostrarMissatge(`La quantitat ha de ser entre 1 i ${QUANTITAT_MAXIMA}.`);
    return;
  }
  afegirACistella(producte, quantitat);
  mostrarMissatge(`S'ha afegit a la cistella (${quantitat}).`, true);
});

iniciar();
