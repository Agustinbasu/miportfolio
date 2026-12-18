const PROYECTOS = [
  {
    id: "infinita",
    tipo: "web",
    titulo: "Estética Infinita",
    categoria: "diseno-codigo",
    etiquetaCategoria: "Diseño + Código",
    resumen: "Landing minimalista para centro de estética en Plátanos, con servicios por especialista, precios y turnos por WhatsApp.",
    rol: "Diseño visual y desarrollo front-end completo (HTML, CSS y JS).",
    descripcion:
      "Sitio pensado para que las clientas encuentren rápido los tratamientos, el profesional que los realiza, preguntas frecuentes y ubicación, llevando la reserva directo a WhatsApp sin pasos de más.",
    destacados: [
      "Paleta minimalista blanco, negro y crema con lectura rápida en celular.",
      "Listado de servicios y precios organizado por especialista.",
      "Sección de preguntas frecuentes, mapa y acceso directo a WhatsApp."
    ],
    tecnologias: ["HTML5", "CSS3", "JavaScript", "Responsive"],
    imagen: "assets/infinita.png",
    liveUrl: "https://esteticainfinita.github.io/platanos/",
    repoUrl: ""
  },
  {
    id: "crecerjuntos",
    tipo: "web",
    titulo: "Instituto Crecer Juntos",
    categoria: "diseno-codigo",
    etiquetaCategoria: "Diseño + Código",
    resumen: "Prototipo de web institucional responsive para un colegio de educación especial en Plátanos, Berazategui.",
    rol: "Diseño de interfaz y desarrollo front-end completo.",
    descripcion:
      "Propuesta web creada para presentar la institución, sus espacios, propuesta educativa y canales de contacto con un tono claro, serio y accesible para familias.",
    destacados: [
      "Estructura institucional adaptable a celular, tablet y escritorio.",
      "Integración de galería fotográfica del establecimiento y formas geométricas limpias.",
      "Enlaces directos a redes sociales, correo y WhatsApp."
    ],
    tecnologias: ["HTML5", "CSS3", "JavaScript", "UI/UX", "Responsive"],
    imagen: "assets/crecerjuntos.png",
    liveUrl: "https://agustinbasu.github.io/crecerjuntos/",
    repoUrl: ""
  },
  {
    id: "connexus",
    tipo: "web",
    titulo: "Connexus",
    categoria: "diseno-codigo",
    etiquetaCategoria: "Diseño + Código",
    resumen: "Web responsive de presentación del proyecto artístico Connexus, exhibido en la UNLP.",
    rol: "Diseño y programación completa del sitio web. En paralelo, dentro de la obra física participé en producción y visuales en TouchDesigner.",
    descripcion:
      "Sitio desarrollado en HTML, CSS y JavaScript como carta de presentación del proyecto multimedia Connexus, documentando el concepto, el equipo y el desarrollo exhibido. TouchDesigner se utilizó aparte para las visuales de la instalación, no dentro de la página web.",
    destacados: [
      "Identidad oscura responsive alineada con la estética de la obra.",
      "Presentación clara del concepto, recorrido y materiales del proyecto.",
      "Rol adicional en producción y visuales en TouchDesigner para la exhibición."
    ],
    tecnologias: ["HTML5", "CSS3", "JavaScript", "Responsive"],
    imagen: "assets/connexus.png",
    liveUrl: "https://somos-connexus.github.io/presentacion-connexus/",
    repoUrl: ""
  },
  {
    id: "lacosacine",
    tipo: "web",
    titulo: "La Cosa Cine",
    categoria: "frontend",
    etiquetaCategoria: "Solo Front-end",
    resumen: "Implementación front-end del rediseño de un portal de noticias de cine de La Plata.",
    rol: "Solo implementación y maquetado front-end (el diseño visual original no fue realizado por mí).",
    descripcion:
      "Trabajo enfocado en trasladar un diseño ya definido a código web limpio y funcional, respetando la jerarquía de noticias, imágenes y navegación del portal.",
    destacados: [
      "Maquetado fiel de la propuesta de rediseño en HTML, CSS y JavaScript.",
      "Organización en grillas pensada para lectura ágil de novedades de cine.",
      "Publicación funcional mediante GitHub Pages."
    ],
    tecnologias: ["HTML5", "CSS3", "JavaScript"],
    imagen: "assets/lacosacine.png",
    liveUrl: "https://agustinbasu.github.io/lacosacine/",
    repoUrl: ""
  },
  {
    id: "pandora",
    tipo: "interactivo",
    titulo: "Las Memorias de Pandora",
    categoria: "interactivo",
    etiquetaCategoria: "TouchDesigner + Python",
    resumen: "Instalación interactiva grupal con mapping sobre una vasija y cuatro relieves activados mediante botones físicos.",
    rol: "Programación lógica en TouchDesigner (nodos Keyboard In) y script en Python por CMD para mapear los botones físicos a teclas.",
    descripcion:
      "Obra desarrollada para Lenguaje de los Nuevos Medios (2026) — Facultad de Artes, UNLP. Mi parte técnica conectó los botones físicos normales de la interfaz con el sistema visual y sonoro: usé Python ejecutado desde CMD para reasignar cada botón a una tecla específica, y dentro de TouchDesigner configuré nodos Keyboard In que detectan esa pulsación y deciden qué visual se ve, cómo se mueve y cuándo suena cada elemento.",
    destacados: [
      "Mapeo de botones físicos a teclas mediante Python corrido en la terminal (CMD).",
      "Detección de cada pulsación en TouchDesigner con nodos Keyboard In.",
      "Control de estados, tiempos y activación de visuales sobre la vasija y los cuatro relieves."
    ],
    tecnologias: ["TouchDesigner", "Python (CMD)", "Keyboard In", "Mapping"],
    imagen: "assets/pandora-portada.jpg",
  
    youtubeId: "Yz6ZLzZNE8g",
    galeria: [
      { src: "assets/pandora-touch.png", alt: "Red de nodos en TouchDesigner de Las Memorias de Pandora" },
      { src: "assets/pandora-interfaz.png", alt: "Interfaz física con los cuatro cuencos y botones" }
    ],
    liveUrl: "",
    repoUrl: ""
  }
];



const scrollProgress = document.getElementById("scrollProgress");
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
const allNavLinks = document.querySelectorAll(".nav-link");
const typedWord = document.getElementById("typedWord");
const proyectosSection = document.getElementById("proyectos");
const filterBtns = document.querySelectorAll(".filter-btn");
const projectsGrid = document.getElementById("projectsGrid");
const extrasGrid = document.getElementById("extrasGrid");

const projectModal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const modalMedia = document.getElementById("modalMedia");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalRole = document.getElementById("modalRole");
const modalDescription = document.getElementById("modalDescription");
const modalHighlights = document.getElementById("modalHighlights");
const modalTags = document.getElementById("modalTags");
const modalLinks = document.getElementById("modalLinks");

const copyEmailBtn = document.getElementById("copyEmailBtn");
const emailText = document.getElementById("emailText");
const toast = document.getElementById("toast");
const currentYear = document.getElementById("currentYear");



function activarFallbackImagenes(contenedor = document) {
  const imagenes = contenedor.querySelectorAll("img[data-placeholder]");

  imagenes.forEach((img) => {
    const marcarComoFaltante = () => {
      const padre = img.parentElement;
      if (!padre || padre.classList.contains("img-missing")) return;

      padre.classList.add("img-missing");
      const aviso = document.createElement("div");
      aviso.className = "placeholder-label";
      aviso.innerHTML = `<strong>Imagen pendiente</strong>${img.dataset.placeholder}`;
      padre.appendChild(aviso);
    };

    img.addEventListener("error", marcarComoFaltante, { once: true });

    if (img.complete && img.naturalWidth === 0) {
      marcarComoFaltante();
    }
  });
}



window.addEventListener("scroll", () => {
  const scrollActual = window.scrollY;
  const alturaTotal = document.documentElement.scrollHeight - window.innerHeight;
  const porcentaje = alturaTotal > 0 ? (scrollActual / alturaTotal) * 100 : 0;
  scrollProgress.style.width = `${porcentaje}%`;
});



function cerrarMenuMovil() {
  navLinks.classList.remove("is-open");
  navToggle.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("no-scroll");
}

navToggle.addEventListener("click", () => {
  const estaAbierto = navLinks.classList.toggle("is-open");
  navToggle.classList.toggle("is-open", estaAbierto);
  navToggle.setAttribute("aria-expanded", String(estaAbierto));
  document.body.classList.toggle("no-scroll", estaAbierto);
});

allNavLinks.forEach((link) => {
  link.addEventListener("click", cerrarMenuMovil);
});



const frasesHero = [
  "negocios locales",
  "proyectos creativos",
  "instituciones",
  "tu próxima idea"
];

const prefiereMenosMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!prefiereMenosMovimiento) {
  let indiceFrase = 0;
  let indiceLetra = frasesHero[0].length;
  let borrando = true;

  function animarTipeo() {
    const fraseActual = frasesHero[indiceFrase];

    if (borrando) {
      indiceLetra--;
      typedWord.textContent = fraseActual.slice(0, indiceLetra);
      if (indiceLetra === 0) {
        borrando = false;
        indiceFrase = (indiceFrase + 1) % frasesHero.length;
      }
    } else {
      indiceLetra++;
      typedWord.textContent = fraseActual.slice(0, indiceLetra);
      if (indiceLetra === fraseActual.length) {
        borrando = true;
        setTimeout(animarTipeo, 1800);
        return;
      }
    }

    setTimeout(animarTipeo, borrando ? 45 : 75);
  }

  setTimeout(animarTipeo, 1600);
}



function crearTarjetaHTML(proyecto, claseExtra = "") {
  return `
    <article class="card project-card ${claseExtra}">
      <div class="project-thumb">
        <img
          src="${proyecto.imagen}"
          alt="Captura del proyecto ${proyecto.titulo}"
          data-placeholder="${proyecto.imagen}"
          loading="lazy"
        />
        <span class="project-badge">${proyecto.etiquetaCategoria}</span>
      </div>

      <div class="project-body">
        <h3>${proyecto.titulo}</h3>
        <p>${proyecto.resumen}</p>

        <div class="project-tags">
          ${proyecto.tecnologias
            .map((tech) => `<span class="project-tag">${tech}</span>`)
            .join("")}
        </div>

        <div class="project-footer">
          <button
            type="button"
            class="project-detail-btn"
            data-open-project="${proyecto.id}"
          >
            Ver detalles →
          </button>
          ${
            proyecto.liveUrl
              ? `<a href="${proyecto.liveUrl}" target="_blank" rel="noopener noreferrer" class="project-live-link">Ver web ↗</a>`
              : `<span class="project-live-link">Video + demo</span>`
          }
        </div>
      </div>
    </article>
  `;
}

function renderizarProyectos(filtro = "todos") {
  const soloWebs = PROYECTOS.filter((proyecto) => proyecto.tipo === "web");
  const filtrados =
    filtro === "todos"
      ? soloWebs
      : soloWebs.filter((proyecto) => proyecto.categoria === filtro);

  projectsGrid.innerHTML = filtrados
    .map((proyecto) => crearTarjetaHTML(proyecto))
    .join("");

  activarFallbackImagenes(projectsGrid);
}

function renderizarExtras() {
  if (!extrasGrid) return;
  const interactivos = PROYECTOS.filter((proyecto) => proyecto.tipo === "interactivo");
  extrasGrid.innerHTML = interactivos
    .map((proyecto) => crearTarjetaHTML(proyecto, "extra-card"))
    .join("");

  activarFallbackImagenes(extrasGrid);
}


renderizarProyectos("todos");
renderizarExtras();


filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderizarProyectos(btn.dataset.filter);
  });
});


proyectosSection.addEventListener("click", (evento) => {
  const boton = evento.target.closest("[data-open-project]");
  if (!boton) return;

  const idBuscado = boton.dataset.openProject;
  const proyectoEncontrado = PROYECTOS.find((p) => p.id === idBuscado);
  if (proyectoEncontrado) {
    abrirModal(proyectoEncontrado);
  }
});



function abrirModal(proyecto) {
  modalCategory.textContent = proyecto.etiquetaCategoria;
  modalTitle.textContent = proyecto.titulo;
  modalRole.textContent = proyecto.rol;
  modalDescription.textContent = proyecto.descripcion;

  modalHighlights.innerHTML = proyecto.destacados
    .map((item) => `<li>${item}</li>`)
    .join("");

  modalTags.innerHTML = proyecto.tecnologias
    .map((tech) => `<span class="project-tag">${tech}</span>`)
    .join("");

  const botones = [];
  if (proyecto.liveUrl) {
    botones.push(
      `<a href="${proyecto.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Ver sitio en vivo ↗</a>`
    );
  }
  if (proyecto.repoUrl) {
    botones.push(
      `<a href="${proyecto.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Ver código en GitHub ↗</a>`
    );
  }
  modalLinks.innerHTML = botones.join("");

  const tieneVideoReal = proyecto.youtubeId && proyecto.youtubeId !== "TU_ID_DE_YOUTUBE";

  let mediaHTML = "";
  if (tieneVideoReal) {
    mediaHTML = `
      <div class="modal-media-frame">
        <iframe
          src="https://www.youtube.com/embed/${proyecto.youtubeId}?rel=0"
          title="Video de ${proyecto.titulo}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        ></iframe>
      </div>
    `;
  } else {
    mediaHTML = `
      <div class="modal-media-frame">
        <img
          src="${proyecto.imagen}"
          alt="Vista de ${proyecto.titulo}"
          data-placeholder="${proyecto.imagen}"
        />
      </div>
      ${
        proyecto.youtubeId === "TU_ID_DE_YOUTUBE"
          ? `<div class="modal-video-note">Tip: cuando subas el video a YouTube, pegá su ID donde dice "TU_ID_DE_YOUTUBE" en main.js y aparece el reproductor acá.</div>`
          : ""
      }
    `;
  }

  if (proyecto.galeria && proyecto.galeria.length > 0) {
    mediaHTML += `
      <div class="modal-gallery">
        ${proyecto.galeria
          .map(
            (foto) => `
            <div class="modal-gallery-item">
              <img src="${foto.src}" alt="${foto.alt}" data-placeholder="${foto.src}" />
            </div>
          `
          )
          .join("")}
      </div>
    `;
  }

  modalMedia.innerHTML = mediaHTML;
  activarFallbackImagenes(modalMedia);

  projectModal.classList.add("is-open");
  projectModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}

function cerrarModal() {
  projectModal.classList.remove("is-open");
  projectModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
  modalMedia.innerHTML = "";
}

modalClose.addEventListener("click", cerrarModal);

projectModal.addEventListener("click", (evento) => {
  if (evento.target === projectModal) {
    cerrarModal();
  }
});

document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape") {
    if (projectModal.classList.contains("is-open")) cerrarModal();
    if (navLinks.classList.contains("is-open")) cerrarMenuMovil();
  }
});



let temporizadorToast;

function mostrarToast(mensaje) {
  toast.textContent = mensaje;
  toast.classList.add("is-visible");

  clearTimeout(temporizadorToast);
  temporizadorToast = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2400);
}

copyEmailBtn.addEventListener("click", async () => {
  const correo = emailText.textContent.trim();
  try {
    await navigator.clipboard.writeText(correo);
    mostrarToast("Email copiado al portapapeles");
  } catch {
    mostrarToast("Abrí con Live Server o copiá el email manualmente");
  }
});



const observadorReveal = new IntersectionObserver(
  (entradas, observador) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("is-visible");
        observador.unobserve(entrada.target);
      }
    });
  },
  { threshold: 0.14 }
);

document.querySelectorAll(".reveal").forEach((el) => observadorReveal.observe(el));

const secciones = document.querySelectorAll("section[id]");

const observadorSecciones = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;

      const idActual = entrada.target.getAttribute("id");
      allNavLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${idActual}`);
      });
    });
  },
  { rootMargin: "-40% 0px -50% 0px" }
);

secciones.forEach((seccion) => observadorSecciones.observe(seccion));



currentYear.textContent = new Date().getFullYear();
activarFallbackImagenes(document);
