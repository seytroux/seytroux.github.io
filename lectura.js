/*
  PÁGINA DE LECTURA (apuntes)
  ---------------------------
  Se abre como lectura.html?id=ID-DE-LA-OBRA y dibuja el campo "texto" de
  esa obra. El texto se escribe en content.js entre comillas invertidas (`)
  con esta notación sencilla; los bloques se separan con una línea en blanco:

    ## Título de sección
    Un párrafo común.
    *cursiva*  y  **negrita**   (dentro de cualquier párrafo)
    1. Un punto numerado (el número queda colgado a la izquierda).

    > Texto de una cita. Cada línea empieza con ">".
    >                       (un ">" solo separa párrafos dentro de la cita)
    > — Autor, *Título de la obra*, p. 22      (la fuente, opcional)

    ![Pie de la imagen](images/archivo.jpg)       (una imagen)
    ![Etiqueta :: Pie](images/archivo.jpg)        (con una etiqueta arriba)
    Varias líneas de imágenes seguidas, sin línea en blanco entre ellas,
    forman una fila (hasta 3 por fila).

    <svg>…</svg>   Un bloque que empieza con "<" se inserta tal cual (HTML).
*/

document.getElementById("anio").textContent = new Date().getFullYear();

const contenedor = document.getElementById("lectura");
const idObra = new URLSearchParams(location.search).get("id");
const obra = typeof obras !== "undefined"
  ? obras.find(o => o.id === idObra && o.categoria === "apuntes")
  : null;

function escapar(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function enLinea(s) {
  return escapar(s)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>");
}

const imagenesLectura = [];

function figura(linea) {
  const m = linea.match(/^!\[(.*)\]\((.+)\)$/);
  if (!m) return "";
  const [etiqueta, pie] = m[1].includes(" :: ") ? m[1].split(" :: ") : ["", m[1]];
  const indice = imagenesLectura.length;
  imagenesLectura.push({ src: m[2], descripcion: pie });
  return `
    <figure>
      ${etiqueta ? `<span class="etiqueta">${enLinea(etiqueta)}</span>` : ""}
      <img src="${m[2]}" alt="${escapar(pie)}" data-indice="${indice}" decoding="async">
      <figcaption>${enLinea(pie)}</figcaption>
    </figure>`;
}

function bloque(texto) {
  const lineas = texto.split("\n").map(l => l.trimEnd());
  const primera = lineas[0];

  if (primera.startsWith("## ")) {
    return `<h2 class="lectura-seccion">${enLinea(primera.slice(3))}</h2>`;
  }

  if (primera.startsWith("<")) {
    return texto;
  }

  if (lineas.every(l => l.startsWith("![") )) {
    return `<div class="figuras n-${Math.min(lineas.length, 3)}">${lineas.map(figura).join("")}</div>`;
  }

  if (lineas.every(l => l.startsWith(">"))) {
    const parrafos = [];
    let actual = [];
    let fuente = "";
    lineas.forEach(l => {
      const t = l.replace(/^>\s?/, "");
      if (t.startsWith("— ")) { fuente = t; return; }
      if (t === "") { if (actual.length) parrafos.push(actual.join(" ")); actual = []; return; }
      actual.push(t);
    });
    if (actual.length) parrafos.push(actual.join(" "));
    return `<blockquote class="cita">${parrafos.map(p => `<p>${enLinea(p)}</p>`).join("")}${fuente ? `<footer class="cita-fuente">${enLinea(fuente)}</footer>` : ""}</blockquote>`;
  }

  const punto = primera.match(/^(\d+)\.\s+/);
  if (punto) {
    const cuerpo = lineas.join(" ").replace(/^\d+\.\s+/, "");
    return `<p class="punto"><span class="num">${punto[1]}</span>${enLinea(cuerpo)}</p>`;
  }

  return `<p>${enLinea(lineas.join(" "))}</p>`;
}

if (!obra) {
  document.title = "Menesteres";
  contenedor.innerHTML = `
    <h1 class="lectura-titulo">No encontré este texto</h1>
    <p class="lectura-volver"><a href="index.html">← Volver al archivo</a></p>`;
} else {
  document.title = `${obra.titulo} — Menesteres`;
  const meta = [obra.resumen, obra.fecha].filter(Boolean).join(" · ");
  const cuerpo = obra.texto.trim().split(/\n\s*\n/).map(bloque).join("\n");

  contenedor.innerHTML = `
    <h1 class="lectura-titulo">${enLinea(obra.titulo)}</h1>
    <p class="lectura-meta">${enLinea(meta)}</p>
    ${cuerpo}
    <p class="lectura-volver"><a href="index.html">← Volver al archivo</a></p>`;

  contenedor.querySelectorAll("img[data-indice]").forEach(img => {
    img.addEventListener("click", () =>
      abrirLightbox(imagenesLectura, obra.titulo, Number(img.dataset.indice)));
  });
}
