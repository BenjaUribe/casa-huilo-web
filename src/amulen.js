import "./amulen.css";

const cafePhotos = [
  {
    src: "/amulen-local-1.png",
    alt: "Entrada de madera de la Cafetería Amulén",
    caption: "La entrada de Amulén",
  },
  {
    src: "/amulen-local-2.png",
    alt: "Vista del local de Amulén y el camino de Puerto Fuy",
    caption: "Nuestro local en Puerto Fuy",
  },
  {
    src: "/amulen-producto-1.png",
    alt: "Bebida fría con crema y chocolate servida en Amulén",
    caption: "Un antojo para disfrutar",
  },
];

document.querySelector("#app").innerHTML = `
  <header class="cafe-header">
    <a class="home-link" href="/" aria-label="Volver a Casa Huilo">
      <img src="/logo-casa-huilo.jpg" alt="" />
      <span>Casa Huilo</span>
    </a>
    <span class="header-location">Puerto Fuy · Chile</span>
  </header>

  <main class="cafe-page">
    <section class="cafe-hero" aria-labelledby="cafe-title">
      <div class="cafe-logo-wrap">
        <img class="cafe-logo" src="/logo-amulen.jpeg" alt="Logo de Cafetería Amulén, Puerto Fuy" />
      </div>
      <div class="cafe-intro">
        <p class="eyebrow">Cafetería · Puerto Fuy</p>
        <h1 id="cafe-title">Cafetería Amulén</h1>
        <p class="intro-text">Te esperamos en Puerto Fuy.</p>
        <div class="hours-card">
          <span class="hours-icon" aria-hidden="true">◷</span>
          <div>
            <p class="hours-label">Horario de atención</p>
            <p class="hours-time">09:00 <span>a</span> 18:30</p>
          </div>
        </div>
      </div>
    </section>

    <section class="cafe-gallery" id="local-y-productos" aria-labelledby="gallery-title">
      <div class="gallery-heading">
        <div>
          <p class="eyebrow">Conoce Amulén</p>
          <h2 id="gallery-title">Local y productos</h2>
        </div>
        <p class="gallery-description">Un espacio acogedor y algo rico para disfrutar en Puerto Fuy.</p>
      </div>
      <div class="cafe-carousel" role="group" aria-roledescription="carrusel" aria-label="Local y productos de Amulén">
        <img
          class="cafe-carousel-image"
          src="${cafePhotos[0].src}"
          alt="${cafePhotos[0].alt}"
        />
        <p class="cafe-carousel-caption" aria-live="polite">${cafePhotos[0].caption}</p>
        <button class="cafe-carousel-control previous" type="button" aria-label="Foto anterior">‹</button>
        <button class="cafe-carousel-control next" type="button" aria-label="Foto siguiente">›</button>
      </div>
      <div class="cafe-carousel-footer">
        <div class="cafe-carousel-dots" aria-label="Seleccionar foto">
          ${cafePhotos.map((_, index) => `<button class="cafe-carousel-dot${index === 0 ? " is-active" : ""}" type="button" aria-label="Mostrar foto ${index + 1}" aria-pressed="${index === 0}" data-slide="${index}"></button>`).join("")}
        </div>
        <span class="cafe-carousel-count" aria-live="polite">01 / 03</span>
      </div>
    </section>

    <section class="location-section" aria-labelledby="location-title">
      <div class="location-copy">
        <p class="eyebrow">Cómo llegar</p>
        <h2 id="location-title">Estamos en Puerto Fuy</h2>
        <p>Camino Internacional s/n, 5210000 Puerto Fuy, Panguipulli, Región de Los Ríos.</p>
        <p class="map-note">El marcador muestra Puerto Fuy como referencia. Usa los botones para buscar la dirección en tu aplicación de mapas.</p>
        <div class="map-actions" aria-label="Cómo llegar a Cafetería Amulén">
          <a
            class="map-action google-map-link"
            href="https://maps.app.goo.gl/ZUhvc7kJuGyfEVP49"
            target="_blank"
            rel="noreferrer"
          >Google Maps <span aria-hidden="true">↗</span></a>
          <a
            class="map-action waze-map-link"
            href="https://waze.com/ul?q=Camino%20Internacional%20s%2Fn%2C%205210000%20Puerto%20Fuy%2C%20Panguipulli%2C%20Los%20R%C3%ADos&navigate=yes"
            target="_blank"
            rel="noreferrer"
          >Waze <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <iframe
        class="cafe-map"
        title="Mapa de referencia de Puerto Fuy"
        src="https://www.openstreetmap.org/export/embed.html?bbox=-71.93%2C-39.90%2C-71.86%2C-39.85&layer=mapnik&marker=-39.8732995%2C-71.8944513"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
      ></iframe>
    </section>
  </main>

  <a
    class="page-switch"
    href="/"
    aria-label="Ir a Casa Huilo"
    title="Ir a Casa Huilo"
  >
    <img src="/logo-casa-huilo.jpg" alt="" />
  </a>

  <footer class="cafe-footer">
    <span>Cafetería Amulén</span>
    <a href="/">Volver a Casa Huilo</a>
  </footer>
`;

const carouselImage = document.querySelector(".cafe-carousel-image");
const carouselCaption = document.querySelector(".cafe-carousel-caption");
const carouselCount = document.querySelector(".cafe-carousel-count");
const carouselDots = [...document.querySelectorAll(".cafe-carousel-dot")];
let currentPhoto = 0;

function showCafePhoto(index) {
  currentPhoto = (index + cafePhotos.length) % cafePhotos.length;
  carouselImage.src = cafePhotos[currentPhoto].src;
  carouselImage.alt = cafePhotos[currentPhoto].alt;
  carouselCaption.textContent = cafePhotos[currentPhoto].caption;
  carouselCount.textContent = `${String(currentPhoto + 1).padStart(2, "0")} / ${String(cafePhotos.length).padStart(2, "0")}`;

  carouselDots.forEach((dot, dotIndex) => {
    const isActive = dotIndex === currentPhoto;
    dot.classList.toggle("is-active", isActive);
    dot.setAttribute("aria-pressed", String(isActive));
  });
}

document.querySelector(".cafe-carousel-control.previous").addEventListener("click", () => showCafePhoto(currentPhoto - 1));
document.querySelector(".cafe-carousel-control.next").addEventListener("click", () => showCafePhoto(currentPhoto + 1));
carouselDots.forEach((dot) => {
  dot.addEventListener("click", () => showCafePhoto(Number(dot.dataset.slide)));
});
