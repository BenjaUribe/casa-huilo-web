import "./style.css";

const photos = [
  {
    src: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1400&q=85",
    alt: "Cabaña de madera entre árboles, imagen de referencia",
    caption: "Naturaleza y descanso",
  },
  {
    src: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1400&q=85",
    alt: "Casa de madera en un entorno natural, imagen de referencia",
    caption: "Un lugar para desconectar",
  },
  {
    src: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1400&q=85",
    alt: "Interior acogedor, imagen de referencia",
    caption: "Espacios para compartir",
  },
];

document.querySelector("#app").innerHTML = `
  <header class="site-header">
    <a class="brand" href="#" aria-label="Casa Huilo, inicio">
      <img class="brand-logo" src="/logo-casa-huilo.jpg" alt="" />
      <span class="brand-name">casa huilo<span class="brand-dot">.</span></span>
    </a>
    <nav class="site-nav" aria-label="Navegación principal">
      <a href="#ubicacion">Ubicación</a>
      <a href="#habitaciones">Habitaciones</a>
      <a href="#contacto">Contacto</a>
    </nav>
  </header>

  <main class="page-shell">
    <section class="layout-grid" aria-label="Información de Casa Huilo">
      <div class="property-title">
        <p class="eyebrow">Tranquilidad, respeto y conexíon con la naturaleza.</p>
        <h1>Casa Huilo</h1>
      </div>

      <section class="panel carousel-panel" aria-labelledby="photos-title">
        <div class="panel-heading">
          <div>
            <p class="eyebrow">Conócenos</p>
            <h2 id="photos-title">Un vistazo a Casa Huilo</h2>
          </div>
          <span class="reference-tag">Fotos referenciales</span>
        </div>
        <div class="carousel">
          <img
            class="carousel-image"
            src="${photos[0].src}"
            alt="${photos[0].alt}"
          />
          <p class="carousel-caption">${photos[0].caption}</p>
          <button class="carousel-control previous" type="button" aria-label="Foto anterior">‹</button>
          <button class="carousel-control next" type="button" aria-label="Foto siguiente">›</button>
        </div>
        <div class="carousel-footer">
          <div class="carousel-dots" aria-label="Seleccionar foto">
            ${photos.map((_, index) => `<button class="carousel-dot${index === 0 ? " is-active" : ""}" type="button" aria-label="Mostrar foto ${index + 1}" aria-pressed="${index === 0}" data-slide="${index}"></button>`).join("")}
          </div>
          <span class="carousel-count" aria-live="polite">01 / 03</span>
        </div>
      </section>

      <section class="panel location-panel" id="ubicacion" aria-labelledby="location-title">
        <div class="panel-heading">
          <div>
            <p class="eyebrow">Encuéntranos</p>
            <h2 id="location-title">Ubicación</h2>
          </div>
          <span class="map-pin" aria-hidden="true">⌖</span>
        </div>
        <p class="panel-note">Ubicación indicada para Casa Huilo.</p>
        <iframe
          class="map-frame"
          title="Mapa de Casa Huilo"
          src="https://www.openstreetmap.org/export/embed.html?bbox=-72.00%2C-39.847%2C-71.96%2C-39.807&layer=mapnik&marker=-39.8270494%2C-71.9800103"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
        ></iframe>
        <div class="map-actions" aria-label="Abrir ubicación de Casa Huilo">
          <a
            class="map-action google-map-link"
            href="https://www.google.com/maps/search/?api=1&query=-39.8270494%2C-71.9800103"
            target="_blank"
            rel="noreferrer"
          >Google Maps <span aria-hidden="true">↗</span></a>
          <a
            class="map-action waze-map-link"
            href="https://waze.com/ul?ll=-39.8270494%2C-71.9800103&navigate=yes"
            target="_blank"
            rel="noreferrer"
          >Waze <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <div class="gallery-action">
        <a class="primary-link" href="#galeria">Ir a la galería <span aria-hidden="true">↓</span></a>
      </div>

      <section class="panel rooms-panel" id="habitaciones" aria-labelledby="rooms-title">
        <div class="panel-heading">
          <div>
            <p class="eyebrow">Tu estadía</p>
            <h2 id="rooms-title">Habitaciones</h2>
          </div>
          <span class="panel-icon" aria-hidden="true">⌂</span>
        </div>
        <p class="panel-note">Servicios incluidos en las habitaciones.</p>
        <ul class="amenity-list">
          <li>Desayuno</li>
          <li>Estacionamiento</li>
          <li>Wi-Fi</li>
          <li>Toallas</li>
          <li>Hervidor</li>
          <li>Calefacción</li>
          <li>Vasos</li>
        </ul>
      </section>

      <section class="panel contact-panel" id="contacto" aria-labelledby="contact-title">
        <div class="panel-heading">
          <div>
            <p class="eyebrow">Estamos para ayudarte</p>
            <h2 id="contact-title">Contacto</h2>
          </div>
          <span class="panel-icon" aria-hidden="true">↗</span>
        </div>
        <p class="panel-note">Escríbenos por WhatsApp o síguenos en Instagram.</p>
        <ul class="info-list contact-list">
          <li>
            <span>WhatsApp</span>
            <a class="contact-value" href="https://wa.me/56956384092" target="_blank" rel="noreferrer">+56 9 5638 4092</a>
          </li>
          <li>
            <span>Instagram</span>
            <a class="contact-value" href="https://www.instagram.com/casa_huilo/" target="_blank" rel="noreferrer">@casa_huilo</a>
          </li>
        </ul>
      </section>
    </section>

    <section class="gallery-section" id="galeria" aria-labelledby="gallery-title">
      <div class="section-heading">
        <div>
          <p class="eyebrow">Momentos para recordar</p>
          <h2 id="gallery-title">Galería</h2>
        </div>
        <span class="reference-tag">Fotos referenciales · videos por agregar</span>
      </div>
      <div class="gallery-grid">
        ${photos.map((photo) => `
          <figure class="gallery-item">
            <img src="${photo.src}" alt="${photo.alt}" loading="lazy" />
            <figcaption>${photo.caption}</figcaption>
          </figure>
        `).join("")}
        <div class="video-placeholder">
          <span class="video-icon" aria-hidden="true">▶</span>
          <strong>Videos de Casa Huilo</strong>
          <span>Espacio para agregar videos</span>
        </div>
      </div>
    </section>
  </main>

  <a
    class="page-switch"
    href="/amulen.html"
    aria-label="Ir a Cafetería Amulén"
    title="Ir a Cafetería Amulén"
  >
    <img src="/logo-amulen.jpeg" alt="" />
  </a>

  <footer class="site-footer">
    <span>Casa Huilo</span>
    <span>Un espacio para disfrutar la naturaleza.</span>
  </footer>
`;

const image = document.querySelector(".carousel-image");
const caption = document.querySelector(".carousel-caption");
const count = document.querySelector(".carousel-count");
const dots = [...document.querySelectorAll(".carousel-dot")];
let currentPhoto = 0;

function showPhoto(index) {
  currentPhoto = (index + photos.length) % photos.length;
  image.src = photos[currentPhoto].src;
  image.alt = photos[currentPhoto].alt;
  caption.textContent = photos[currentPhoto].caption;
  count.textContent = `${String(currentPhoto + 1).padStart(2, "0")} / ${String(photos.length).padStart(2, "0")}`;

  dots.forEach((dot, dotIndex) => {
    const isActive = dotIndex === currentPhoto;
    dot.classList.toggle("is-active", isActive);
    dot.setAttribute("aria-pressed", String(isActive));
  });
}

document.querySelector(".previous").addEventListener("click", () => showPhoto(currentPhoto - 1));
document.querySelector(".next").addEventListener("click", () => showPhoto(currentPhoto + 1));
dots.forEach((dot) => {
  dot.addEventListener("click", () => showPhoto(Number(dot.dataset.slide)));
});
