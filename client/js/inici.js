// =====================================================================
//  inici.js · Pàgina d'inici.
//  El joc (canvas + arrossegar i deixar anar) es farà al final,
//  tal com diu l'ordre d'implementació de l'enunciat.
// =====================================================================

import "./comu.js";

const canvas = document.getElementById("canvas-joc");
const ctx = canvas.getContext("2d");

// Provisional: dibuixa el fil buit perquè es vegi on anirà el joc
function dibuixarProvisional() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = "#8A7F99";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(40, canvas.height / 2);
  ctx.lineTo(canvas.width - 40, canvas.height / 2);
  ctx.stroke();

  ctx.fillStyle = "#5E5670";
  ctx.font = "16px Inter, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("Aquí anirà el joc «Enfila el collaret»", canvas.width / 2, canvas.height / 2 - 30);
}

document.getElementById("reiniciar-joc").addEventListener("click", dibuixarProvisional);

dibuixarProvisional();
