// =====================================================================
//  cistella.js · Mostra les línies de la cistella, permet canviar
//  quantitats i eliminar, calcula el resum i envia la comanda.
//  El total bo és el que retorna el servidor; aquí només es mostra
//  una estimació mentre es compra.
// =====================================================================

import { crearComanda } from "./api.js";
import { llegirCistella, desarCistella, formatEur, mostrarMissatge, QUANTITAT_MAXIMA } from "./comu.js";

const tbody = document.getElementById("linies");

function pintar() {
  const cistella = llegirCistella();
  tbody.replaceChildren();
  document.getElementById("cistella-buida").hidden = cistella.length > 0;

  let base = 0, iva = 0;
  for (const linia of cistella) {
    const subtotal = linia.pvp * linia.quantitat;
    base += linia.preu * linia.quantitat;
    iva += subtotal - linia.preu * linia.quantitat;

    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td></td>
      <td>${formatEur(linia.pvp)}</td>
      <td><input type="number" min="1" max="${QUANTITAT_MAXIMA}" value="${linia.quantitat}" aria-label="Quantitat"></td>
      <td>${formatEur(subtotal)}</td>
      <td><button type="button" class="secundari">Eliminar</button></td>`;
    fila.querySelector("td").textContent = linia.nom;   // textContent: evita injectar HTML
    fila.querySelector("input").addEventListener("change", (e) => canviarQuantitat(linia.id, Number(e.target.value)));
    fila.querySelector("button").addEventListener("click", () => eliminar(linia.id));
    tbody.append(fila);
  }

  document.getElementById("resum-base").textContent = formatEur(base);
  document.getElementById("resum-iva").textContent = formatEur(iva);
  document.getElementById("resum-total").textContent = formatEur(base + iva);
}

function canviarQuantitat(id, quantitat) {
  if (!Number.isInteger(quantitat) || quantitat < 1 || quantitat > QUANTITAT_MAXIMA) {
    mostrarMissatge(`La quantitat ha de ser entre 1 i ${QUANTITAT_MAXIMA}.`);
    pintar();
    return;
  }
  desarCistella(llegirCistella().map(l => l.id === id ? { ...l, quantitat } : l));
  pintar();
}

function eliminar(id) {
  desarCistella(llegirCistella().filter(l => l.id !== id));
  pintar();
}

document.getElementById("form-client").addEventListener("submit", async (e) => {
  e.preventDefault();
  const cistella = llegirCistella();
  if (cistella.length === 0) {
    mostrarMissatge("La cistella és buida.");
    return;
  }
  const dades = new FormData(e.target);
  try {
    const resposta = await crearComanda({
      client: { nom: dades.get("nom").trim(), email: dades.get("email").trim() },
      linies: cistella.map(l => ({ idProducte: l.id, quantitat: l.quantitat }))
    });
    desarCistella([]);
    pintar();
    mostrarMissatge(`Comanda #${resposta.id} registrada correctament.`, true);
    // TODO: anar a la pàgina de confirmació i oferir el PDF (GET /api/comandes/{id}/pdf)
  } catch (err) {
    mostrarMissatge(err.message);
  }
});

pintar();
