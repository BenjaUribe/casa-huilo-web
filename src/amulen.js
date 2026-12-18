import "./amulen.css";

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

    <section class="location-section" aria-labelledby="location-title">
      <div class="location-copy">
        <p class="eyebrow">Cómo llegar</p>
        <h2 id="location-title">Estamos en Puerto Fuy</h2>
        <p>Camino Internacional s/n, 5210000 Puerto Fuy, Panguipulli, Región de Los Ríos.</p>
        <p class="map-note">El marcador muestra Puerto Fuy como referencia. Usa los botones para buscar la dirección en tu aplicación de mapas.</p>
        <div class="map-actions" aria-label="Cómo llegar a Cafetería Amulén">
          <a
            class="map-action google-map-link"
            href="https://www.google.com/maps/search/?api=1&query=Camino+Internacional+s%2Fn%2C+5210000+Puerto+Fuy%2C+Panguipulli%2C+Los+R%C3%ADos"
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
