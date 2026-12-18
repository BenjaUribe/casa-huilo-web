import "./style.css";

document.querySelector("#app").innerHTML = `
  <header class="site-header">
    <a class="brand" href="/" aria-label="Casa Huilo, inicio">casa huilo<span>.</span></a>
    <a class="header-link" href="mailto:hola@casahuilo.cl">Hablemos <span aria-hidden="true">↗</span></a>
  </header>

  <main>
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-copy">
        <p class="eyebrow"><span class="eyebrow-dot"></span> Un lugar para volver a lo esencial</p>
        <h1 id="hero-title">Respira.<br />Estás en <em>Casa Huilo.</em></h1>
        <p class="intro">
          Naturaleza, calma y buenos momentos. Estamos preparando un espacio
          pensado para desconectar y disfrutar a tu ritmo.
        </p>
        <a class="primary-link" href="mailto:hola@casahuilo.cl">
          Escríbenos <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div class="hero-art" role="img" aria-label="Ilustración abstracta de montañas y un refugio">
        <div class="sun"></div>
        <div class="mountain mountain-back"></div>
        <div class="mountain mountain-front"></div>
        <div class="cabin">
          <div class="cabin-roof"></div>
          <div class="cabin-body"><span class="cabin-window"></span></div>
        </div>
        <p class="art-caption">Sur de Chile · Naturaleza sin prisa</p>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <span>Casa Huilo</span>
    <span>Un proyecto en construcción, con cariño.</span>
  </footer>
`;
