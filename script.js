document.getElementById("anio").textContent = new Date().getFullYear();

const stream = document.getElementById("stream");
const filtros = document.querySelectorAll(".filtro");

function formatearFecha(anio) {
  return anio;
}

const etiquetas = {
  poesia: "Poesía",
  literatura: "Literatura",
  pintura: "Pintura",
  fotografia: "Fotografía",
  arquitectura: "Arquitectura",
  apuntes: "Apuntes"
};

const orden_categorias = ["poesia", "literatura", "apuntes", "pintura", "fotografia", "arquitectura"];

function ordenarPorFecha(lista) {
  // Más reciente primero. Si dos obras comparten año, gana la que
  // esté más abajo en content.js (se asume que lo nuevo se agrega al final).
  return [...lista].sort((a, b) => {
    const porFecha = b.fecha.localeCompare(a.fecha);
    if (porFecha !== 0) return porFecha;
    return obras.indexOf(b) - obras.indexOf(a);
  });
}

function intercalar(lista) {
  const grupos = orden_categorias.map(cat =>
    ordenarPorFecha(lista.filter(o => o.categoria === cat))
  );

  const resultado = [];
  let i = 0;
  let quedan = true;
  while (quedan) {
    quedan = false;
    for (const grupo of grupos) {
      if (grupo[i]) {
        resultado.push(grupo[i]);
        quedan = true;
      }
    }
    i++;
  }

  return resultado;
}

function render(filtro) {
  const visibles = filtro === "todo"
    ? intercalar(obras)
    : ordenarPorFecha(obras.filter(o => o.categoria === filtro));

  stream.innerHTML = "";

  visibles.forEach(obra => {
    const li = document.createElement("li");
    li.className = "obra";

    const imagenes = (obra.imagenes && obra.imagenes.length
      ? obra.imagenes
      : (obra.imagen ? [obra.imagen] : [])).map(normalizarImagen);

    if (obra.categoria === "apuntes") {
      li.innerHTML = `
        <a class="obra-cabecera" href="lectura.html?id=${encodeURIComponent(obra.id)}">
          <span class="obra-titulo">${obra.titulo}</span>
        </a>
      `;
      stream.appendChild(li);
      return;
    }

    li.innerHTML = `
      ${imagenes.length ? `<img class="obra-imagen" src="${imagenes[0].src}" alt="${obra.titulo || obra.resumen || ""}" loading="lazy">` : ""}
      ${obra.titulo ? `<button class="obra-cabecera" aria-expanded="false">
        <span class="obra-titulo">${obra.titulo}</span>
      </button>` : ""}
      <div class="obra-detalle"></div>
    `;

    const cabecera = li.querySelector(".obra-cabecera");
    const detalle = li.querySelector(".obra-detalle");
    const imagenEl = li.querySelector(".obra-imagen");

    if (imagenEl) {
      imagenEl.addEventListener("click", () => abrirLightbox(imagenes, obra.titulo || obra.resumen || ""));
    }

    if (!obra.titulo) {
      stream.appendChild(li);
      return;
    }

    if (obra.estado) {
      const estadoEl = document.createElement("p");
      estadoEl.className = "obra-categoria";
      estadoEl.textContent = obra.estado;
      detalle.appendChild(estadoEl);
    }

    const fechaEl = document.createElement("p");
    fechaEl.className = "obra-fecha";
    fechaEl.textContent = formatearFecha(obra.fecha);
    detalle.appendChild(fechaEl);

    if (obra.resumen && !obra.texto) {
      const resumenEl = document.createElement("p");
      resumenEl.className = "obra-resumen";
      resumenEl.textContent = obra.resumen;
      detalle.appendChild(resumenEl);
    }

    if (obra.foto) {
      const fotoEl = document.createElement("img");
      fotoEl.className = "obra-foto";
      fotoEl.src = obra.foto;
      fotoEl.alt = obra.titulo;
      fotoEl.loading = "lazy";
      fotoEl.addEventListener("click", () => abrirLightbox([obra.foto], obra.titulo));
      detalle.appendChild(fotoEl);
    }

    if (obra.texto) {
      const p = document.createElement("div");
      p.className = "obra-texto" + (obra.categoria === "poesia" ? " poema" : "");
      p.innerHTML = obra.texto.split("\n\n").map(par => `<p>${par}</p>`).join("");
      detalle.appendChild(p);
    }

    cabecera.addEventListener("click", () => {
      const abierta = li.classList.toggle("abierta");
      cabecera.setAttribute("aria-expanded", abierta);
    });

    stream.appendChild(li);
  });
}

filtros.forEach(enlace => {
  enlace.addEventListener("click", e => {
    e.preventDefault();
    filtros.forEach(f => f.classList.remove("activo"));
    enlace.classList.add("activo");
    render(enlace.dataset.filter);
  });
});

render("todo");
