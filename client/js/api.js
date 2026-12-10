// =====================================================================
//  api.js · Totes les crides al servidor estan aquí.
//  Mentre el servidor no estigui fet, USAR_MOCK = true llegeix els
//  fitxers de la carpeta mock/. Quan DAM tingui els endpoints,
//  només cal posar USAR_MOCK = false.
// =====================================================================

const API_URL = "http://localhost:8080/api";
const USAR_MOCK = true;

// Error amb el format pactat al contracte: { codi, missatge, camp }
export class ErrorApi extends Error {
  constructor(codi, missatge, camp = null) {
    super(missatge);
    this.codi = codi;
    this.camp = camp;
  }
}

async function peticio(url, opcions = {}) {
  let resposta;
  try {
    resposta = await fetch(url, opcions);
  } catch (e) {
    throw new ErrorApi("SENSE_CONNEXIO", "No es pot connectar amb el servidor.");
  }
  const dades = await resposta.json().catch(() => null);
  if (!resposta.ok) {
    throw new ErrorApi(dades?.codi ?? "ERROR", dades?.missatge ?? "S'ha produït un error.", dades?.camp);
  }
  return dades;
}

async function llegirMock(nom) {
  return peticio(`mock/${nom}.json`);
}

// GET /api/categories
export async function getCategories() {
  if (USAR_MOCK) return llegirMock("categories");
  return peticio(`${API_URL}/categories`);
}

// GET /api/productes?categoria=&cerca=&preuMin=&preuMax=
export async function getProductes(filtres = {}) {
  if (USAR_MOCK) {
    const productes = await llegirMock("productes");
    return filtrarEnLocal(productes, filtres);
  }
  const params = new URLSearchParams();
  for (const [clau, valor] of Object.entries(filtres)) {
    if (Array.isArray(valor)) valor.forEach(v => params.append(clau, v));
    else if (valor !== "" && valor != null) params.append(clau, valor);
  }
  return peticio(`${API_URL}/productes?${params}`);
}

// GET /api/productes/{id}
export async function getProducte(id) {
  if (USAR_MOCK) {
    const producte = (await llegirMock("productes")).find(p => p.id === Number(id));
    if (!producte) throw new ErrorApi("PRODUCTE_NO_TROBAT", `No existeix cap producte amb id ${id}.`);
    return producte;
  }
  return peticio(`${API_URL}/productes/${id}`);
}

// POST /api/comandes  { client: {nom, email}, linies: [{idProducte, quantitat}] }
export async function crearComanda(comanda) {
  if (USAR_MOCK) {
    return { id: 100, total: null, missatge: "Comanda simulada (mode mock)" };
  }
  return peticio(`${API_URL}/comandes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(comanda)
  });
}

// En mode mock els filtres es fan al navegador; amb el servidor els fa DAM.
function filtrarEnLocal(productes, { categoria = [], cerca = "", preuMin = "", preuMax = "" }) {
  const text = cerca.trim().toLowerCase();
  return productes.filter(p =>
    (categoria.length === 0 || categoria.includes(String(p.categoria.id))) &&
    (text === "" || p.nom.toLowerCase().includes(text) || p.material.toLowerCase().includes(text)) &&
    (preuMin === "" || p.pvp >= Number(preuMin)) &&
    (preuMax === "" || p.pvp <= Number(preuMax))
  );
}
