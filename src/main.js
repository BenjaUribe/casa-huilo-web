import "./style.css";

const photos = [
  {
    src: "/casa-huilo-hostal-1.png",
    alt: "Vista frontal del hostal de madera rodeado de montañas y árboles",
    caption: "Nuestro hostal en la naturaleza",
  },
  {
    src: "/casa-huilo-hostal-2.png",
    alt: "Habitación del hostal preparada con dos camas individuales",
    caption: "Habitaciones acogedoras",
  },
  {
    src: "/casa-huilo-hostal-3.png",
    alt: "Vista lateral del hostal de madera junto al bosque",
    caption: "Un lugar para descansar en Puerto Fuy",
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
          <span class="reference-tag">Fotos del hostal</span>
        </div>
        <div class="carousel">
          <img
            class="carousel-image"
            src="${photos[0].src}"
            alt="${photos[0].alt}"
          />
          <button class="carousel-control previous" type="button" aria-label="Foto anterior">‹</button>
          <button class="carousel-control next" type="button" aria-label="Foto siguiente">›</button>
        </div>
        <p class="carousel-caption">${photos[0].caption}</p>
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
            href="https://maps.app.goo.gl/hPSwc15GGVJUstCE9"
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
        <div class="room-tabs" role="tablist" aria-label="Servicios y habitaciones">
          <button class="room-tab" id="room-tab-services" type="button" role="tab" aria-selected="true" aria-controls="room-panel-services" tabindex="0">Servicios</button>
          <button class="room-tab" id="room-tab-1" type="button" role="tab" aria-selected="false" aria-controls="room-panel-1" tabindex="-1">Hab. 1</button>
          <button class="room-tab" id="room-tab-2" type="button" role="tab" aria-selected="false" aria-controls="room-panel-2" tabindex="-1">Hab. 2</button>
          <button class="room-tab" id="room-tab-3" type="button" role="tab" aria-selected="false" aria-controls="room-panel-3" tabindex="-1">Hab. 3</button>
          <button class="room-tab" id="room-tab-4" type="button" role="tab" aria-selected="false" aria-controls="room-panel-4" tabindex="-1">Hab. 4</button>
        </div>
        <div class="room-tabpanel" id="room-panel-services" role="tabpanel" aria-labelledby="room-tab-services" tabindex="0">
          <p class="panel-note">Servicios incluidos con todas las habitaciones.</p>
          <ul class="amenity-list">
            <li>Desayuno</li>
            <li>Estacionamiento</li>
            <li>Wi-Fi</li>
            <li>Toallas</li>
            <li>Hervidor</li>
            <li>Calefacción</li>
            <li>Vasos</li>
          </ul>
        </div>
        <div class="room-tabpanel" id="room-panel-1" role="tabpanel" aria-labelledby="room-tab-1" tabindex="0" hidden>
          <h3 class="room-panel-title">Habitación 1</h3>
          <p class="room-description">Cama matrimonial (2 plazas).</p>
        </div>
        <div class="room-tabpanel" id="room-panel-2" role="tabpanel" aria-labelledby="room-tab-2" tabindex="0" hidden>
          <h3 class="room-panel-title">Habitación 2</h3>
          <p class="room-description">Cama matrimonial king + cama individual.</p>
          <p class="room-note">La cama king se puede separar y dejar como dos camas individuales.</p>
        </div>
        <div class="room-tabpanel" id="room-panel-3" role="tabpanel" aria-labelledby="room-tab-3" tabindex="0" hidden>
          <h3 class="room-panel-title">Habitación 3</h3>
          <p class="room-description">Cama king matrimonial.</p>
          <p class="room-note">Se puede separar y dejar como dos camas individuales.</p>
        </div>
        <div class="room-tabpanel" id="room-panel-4" role="tabpanel" aria-labelledby="room-tab-4" tabindex="0" hidden>
          <h3 class="room-panel-title">Habitación 4</h3>
          <p class="room-description">Cama king matrimonial.</p>
          <p class="room-note">Se puede separar y dejar como dos camas individuales.</p>
        </div>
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
            <span>
              <svg class="contact-icon whatsapp-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M20.1 11.7a8.1 8.1 0 0 1-12 7l-4.2 1.1 1.1-4.1a8.1 8.1 0 1 1 15.1-4Z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" />
                <path d="M9 8.2c.2-.4.4-.5.7-.5h.5c.2 0 .3.1.4.3l.7 1.7c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.3-.1.5.6 1.2 1.5 2.1 2.7 2.7.2.1.4.1.5-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.2.3.4 0 .3-.2 1.2-.8 1.6-.5.4-1.3.6-2.1.3-1.2-.4-2.6-1.1-3.9-2.4-1.2-1.2-2-2.6-2.3-3.7-.2-.8 0-1.5.4-1.9.3-.3.6-.4 1-.4Z" fill="currentColor" />
              </svg>
              WhatsApp
            </span>
            <a class="contact-value" href="https://wa.me/56956384092" target="_blank" rel="noreferrer">+56 9 5638 4092</a>
          </li>
          <li>
            <span>
              <svg class="contact-icon instagram-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <rect x="3.25" y="3.25" width="17.5" height="17.5" rx="5" fill="none" stroke="currentColor" stroke-width="1.8" />
                <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8" />
                <circle cx="17.6" cy="6.8" r="1.1" fill="currentColor" />
              </svg>
              Instagram
            </span>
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
        <span class="reference-tag">Fotos del hostal · videos por agregar</span>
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

const roomTabs = [...document.querySelectorAll(".room-tab")];
const roomPanels = [...document.querySelectorAll(".room-tabpanel")];

function selectRoomTab(tab, moveFocus = false) {
  roomTabs.forEach((roomTab) => {
    const isSelected = roomTab === tab;
    roomTab.setAttribute("aria-selected", String(isSelected));
    roomTab.tabIndex = isSelected ? 0 : -1;
  });

  roomPanels.forEach((panel) => {
    panel.hidden = panel.id !== tab.getAttribute("aria-controls");
  });

  if (moveFocus) {
    tab.focus();
  }
}

roomTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectRoomTab(tab));
  tab.addEventListener("keydown", (event) => {
    let nextIndex;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % roomTabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + roomTabs.length) % roomTabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = roomTabs.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    selectRoomTab(roomTabs[nextIndex], true);
  });
});
