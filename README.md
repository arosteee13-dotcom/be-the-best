# Build your legacy

Juego web de carrera futbolística. La entrada es `index.html`; no necesita build ni servidor para jugar.

## Estructura

- `index.html`: juego principal, motor de partido, carrera, interfaz y estilos.
- `js/design.js`: render de personajes, avatares y aspecto de entrenadores.
- `js/data/clubs.js`: calendario, clubes, ligas y metadatos de Serie A.
- `js/data/players.js`: plantillas y mapas de aspecto de jugadores.
- `js/data/kits.js`: equipaciones base y detalladas.
- `js/data/stadiums.js`: datos de estadios, aforo, presión e IDs de arte.
- `assets/`: recursos estáticos, como el icono.
- `docs/datos/`: calendario y banderas de referencia.
- `docs/prototipos/`: pruebas visuales y de sonido.
- `docs/capturas/`: capturas locales de desarrollo, no versionadas.
- `tools/generar_calendario.js`: regenera el calendario de Serie B y lo escribe en `js/data/clubs.js`.

## Herramienta de calendario

```bash
node tools/generar_calendario.js
```

El script actualiza `const CAL=...` dentro de `js/data/clubs.js`.
