# Casa Huilo

Base para el sitio web de Casa Huilo, construida con Vite, pnpm, JavaScript y CSS.

## Requisitos

- Node.js 20.19+ (o 22.12+)
- pnpm

## Empezar

```sh
pnpm install
pnpm dev
```

Vite mostrará la dirección local para abrir el sitio en el navegador.

## Comandos

- `pnpm dev`: inicia el servidor local de desarrollo.
- `pnpm build`: genera la versión de producción en `dist/`.
- `pnpm preview`: previsualiza localmente la versión compilada.

## Estructura

- `index.html`: documento principal.
- `src/main.js`: punto de entrada y contenido inicial.
- `src/style.css`: estilos y diseño responsive.
- `amulen.html`: página de Cafetería Amulén, accesible mediante el botón flotante con el logo desde ambas páginas.
- `src/amulen.js` y `src/amulen.css`: contenido y estilos de la cafetería.

## Contenido por completar

La página de Casa Huilo incluye imágenes referenciales y un mapa con sus coordenadas. Sus servicios, WhatsApp e Instagram ya están cargados; falta agregar el correo, los detalles de capacidad y tipo de habitación, y los videos de la galería. Las fotos del carrusel y de la galería se configuran al inicio de `src/main.js`.

La página de Cafetería Amulén muestra el horario indicado, la dirección proporcionada y accesos directos a Google Maps y Waze. El marcador del mapa insertado es una referencia del pueblo.
