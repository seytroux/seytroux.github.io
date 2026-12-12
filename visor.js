// Visor de imágenes a pantalla completa (lo usan index.html y lectura.html).
// Necesita en el HTML el bloque <div id="lightbox"> con sus botones.

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

const lbPrev = document.getElementById("lb-prev");
const lbNext = document.getElementById("lb-next");
const lbContador = document.getElementById("lb-contador");
const lbDescripcion = document.getElementById("lb-descripcion");

// Una imagen puede ser un texto ("images/a.jpg") o un objeto
// { src, descripcion, estado } para llevar su propia leyenda.
function normalizarImagen(item) {
  return typeof item === "string" ? { src: item } : item;
}

let galeria = [];
let galeriaIdx = 0;
let galeriaAlt = "";

function mostrarGaleria() {
  const actual = galeria[galeriaIdx];
  lightboxImg.src = actual.src;
  lightboxImg.alt = galeriaAlt;
  const leyenda = actual.descripcion
    ? actual.descripcion + (actual.estado ? ` · ${actual.estado}` : "")
    : "";
  lbDescripcion.textContent = leyenda;
  lightbox.classList.toggle("con-descripcion", Boolean(leyenda));
  const varias = galeria.length > 1;
  lbPrev.style.display = varias ? "" : "none";
  lbNext.style.display = varias ? "" : "none";
  lbContador.textContent = varias ? `${galeriaIdx + 1} / ${galeria.length}` : "";
}

function abrirLightbox(imagenes, alt, inicio = 0) {
  galeria = imagenes.map(normalizarImagen);
  galeriaIdx = inicio;
  galeriaAlt = alt;
  mostrarGaleria();
  lightbox.classList.add("visible");
}

function moverGaleria(paso) {
  galeriaIdx = (galeriaIdx + paso + galeria.length) % galeria.length;
  mostrarGaleria();
}

lightbox.addEventListener("click", () => lightbox.classList.remove("visible"));
lbPrev.addEventListener("click", e => { e.stopPropagation(); moverGaleria(-1); });
lbNext.addEventListener("click", e => { e.stopPropagation(); moverGaleria(1); });

let toqueX = 0;
let toqueY = 0;

lightbox.addEventListener("touchstart", e => {
  toqueX = e.changedTouches[0].clientX;
  toqueY = e.changedTouches[0].clientY;
}, { passive: true });

lightbox.addEventListener("touchend", e => {
  if (galeria.length < 2) return;
  const dx = e.changedTouches[0].clientX - toqueX;
  const dy = e.changedTouches[0].clientY - toqueY;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
    moverGaleria(dx < 0 ? 1 : -1);
  }
}, { passive: true });

document.addEventListener("keydown", e => {
  if (!lightbox.classList.contains("visible")) return;
  if (e.key === "Escape") lightbox.classList.remove("visible");
  if (e.key === "ArrowLeft" && galeria.length > 1) moverGaleria(-1);
  if (e.key === "ArrowRight" && galeria.length > 1) moverGaleria(1);
});
