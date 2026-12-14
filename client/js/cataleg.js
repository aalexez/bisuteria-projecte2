// =====================================================================
//  cataleg.js · Carrega les categories i els productes, aplica els
//  filtres i afegeix productes a la cistella (botó o arrossegar).
// =====================================================================

import { getCategories, getProductes } from "./api.js";
import { afegirACistella, formatEur, mostrarMissatge } from "./comu.js";

const formFiltres = document.getElementById("filtres");
const contenidor = document.getElementById("productes");
const plantilla = document.getElementById("plantilla-producte");
const zonaCistella = document.getElementById("zona-cistella");
let productesActuals = [];

async function iniciar() {
  try {
    const categories = await getCategories();
    pintarCategories(categories);
    await carregarProductes();
  } catch (e) {
    mostrarMissatge(e.message);
  }
}

function pintarCategories(categories) {
  const fieldset = document.getElementById("filtre-categories");
  for (const categoria of categories) {
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "checkbox";
    input.name = "categoria";
    input.value = categoria.id;
    label.append(input, ` ${categoria.nom}`);
    fieldset.append(label);
  }
}

async function carregarProductes() {
  const dades = new FormData(formFiltres);
  const filtres = {
    categoria: dades.getAll("categoria"),
    cerca: dades.get("cerca") ?? "",
    preuMin: dades.get("preuMin") ?? "",
    preuMax: dades.get("preuMax") ?? ""
  };
  productesActuals = await getProductes(filtres);
  pintarProductes(productesActuals);
}

function pintarProductes(productes) {
  contenidor.replaceChildren();
  document.getElementById("total-productes").textContent =
    `${productes.length} productes · preus amb IVA inclòs`;

  for (const producte of productes) {
    const fitxa = plantilla.content.cloneNode(true);
    const article = fitxa.querySelector("article");
    const enllac = `fitxa.html?id=${producte.id}`;

    article.dataset.id = producte.id;
    fitxa.querySelector(".imatge").href = enllac;
    fitxa.querySelector("img").src = `img/productes/${producte.imatge}`;
    fitxa.querySelector("img").alt = producte.nom;
    fitxa.querySelector(".categoria").textContent = producte.categoria.nom;
    fitxa.querySelector("h2 a").href = enllac;
    fitxa.querySelector("h2 a").textContent = producte.nom;
    fitxa.querySelector(".material").textContent = producte.material;
    fitxa.querySelector(".preu").textContent = formatEur(producte.pvp);
    fitxa.querySelector(".iva").textContent = `IVA ${producte.pctIva} %`;
    fitxa.querySelector(".afegir").addEventListener("click", () => afegir(producte));

    // Drag and drop: guardem l'id del producte que s'arrossega
    article.addEventListener("dragstart", (e) => e.dataTransfer.setData("text/plain", producte.id));

    contenidor.append(fitxa);
  }
}

function afegir(producte) {
  afegirACistella(producte, 1);
  mostrarMissatge(`«${producte.nom}» s'ha afegit a la cistella.`, true);
}

// Zona on es deixen anar els productes
zonaCistella.addEventListener("dragover", (e) => {
  e.preventDefault();
  zonaCistella.classList.add("sobre");
});
zonaCistella.addEventListener("dragleave", () => zonaCistella.classList.remove("sobre"));
zonaCistella.addEventListener("drop", (e) => {
  e.preventDefault();
  zonaCistella.classList.remove("sobre");
  const id = Number(e.dataTransfer.getData("text/plain"));
  const producte = productesActuals.find(p => p.id === id);
  if (producte) afegir(producte);
});

formFiltres.addEventListener("submit", (e) => {
  e.preventDefault();
  carregarProductes().catch(err => mostrarMissatge(err.message));
});
formFiltres.addEventListener("reset", () => {
  setTimeout(() => carregarProductes().catch(err => mostrarMissatge(err.message)));
});

iniciar();
