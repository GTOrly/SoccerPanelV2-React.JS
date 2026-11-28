# Panel de resultados de fútbol

Aplicación web hecha con **React** para llevar un torneo de fútbol aficionado: se registran los marcadores de los partidos y la **tabla de posiciones** se recalcula al instante. No necesita backend; los datos viven en memoria mientras la página está abierta.

## Qué permite hacer

- **Ver los equipos**: seis equipos con escudo propio (dibujado en SVG) y su posición actual.
- **Registrar partidos**: se elige local y visitante, se escribe el marcador y se ve una vista previa con escudos y nombres antes de guardar.
- **Validar los datos**: no deja repetir el mismo equipo en ambos lados y exige marcadores enteros, no negativos y de máximo 99.
- **Consultar el historial**: todos los partidos registrados, con filtro por equipo y botón para eliminar cada resultado.
- **Seguir la tabla de posiciones**: partidos jugados, ganados, empatados y perdidos, goles a favor y en contra, diferencia de goles y puntos (3 por victoria, 1 por empate, 0 por derrota). Se ordena por puntos, diferencia de goles y goles a favor.
- **Usarla en el celular**: la interfaz se adapta a pantallas pequeñas y la tabla se desplaza en horizontal manteniendo visible el nombre del equipo.

Cuando no hay partidos registrados, la aplicación lo indica y ofrece un botón para cargar partidos de ejemplo.

## Cómo ejecutarla

Requisitos: [Node.js](https://nodejs.org/) 20 o superior.

```bash
git clone <url-del-repositorio>
cd  ("nombre de la carbeta")
npm install
npm run dev
```

Abre la dirección que muestra la terminal (normalmente http://localhost:5173).

Otros comandos:

| Comando | Qué hace |
| --- | --- |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Sirve esa versión para revisarla |
| `npm test` | Ejecuta las pruebas de los cálculos y validaciones |

## Estructura del proyecto

```
src/
├── App.jsx                      # Estado principal y composición de la página
├── main.jsx                     # Punto de entrada
├── styles.css                   # Estilos (diseño adaptable)
├── components/
│   ├── Escudo.jsx               # Escudo SVG de un equipo
│   ├── ListaEquipos.jsx         # Tarjetas de equipos
│   ├── FormularioPartido.jsx    # Formulario con validación y vista previa
│   ├── ResultadoPartido.jsx     # Marcador con escudos y nombres
│   ├── HistorialPartidos.jsx    # Lista de partidos, filtro y eliminación
│   └── TablaPosiciones.jsx      # Tabla de posiciones
├── data/
│   ├── equipos.js               # Los seis equipos
│   └── ejemplo.js               # Partidos de muestra
└── utils/
    ├── standings.js             # Cálculo y ordenamiento de la tabla
    ├── validaciones.js          # Reglas de validación del formulario
    └── standings.test.js        # Pruebas
```

## Cómo funciona

### Componentes

- **`App`** guarda los datos compartidos y reparte funciones para agregar y eliminar partidos.
- **`ListaEquipos`** muestra una tarjeta por equipo con su posición, puntos y partidos jugados.
- **`FormularioPartido`** controla los campos del formulario, valida al enviar y muestra los errores junto a cada campo. Su vista previa usa `ResultadoPartido`.
- **`HistorialPartidos`** lista los partidos del más reciente al más antiguo, aplica el filtro por equipo y permite eliminar.
- **`TablaPosiciones`** dibuja la tabla y resalta unos segundos las filas de los equipos afectados por el último cambio.
- **`Escudo`** y **`ResultadoPartido`** son piezas visuales reutilizadas en varios lugares.

### Manejo del estado

Todo se gestiona con `useState`:

- `partidos` (en `App`) es la única fuente de datos: una lista de objetos `{ id, localId, visitanteId, golesLocal, golesVisitante }`. Agregar un partido añade un elemento; eliminarlo lo quita con `filter()`.
- `equipos` (en `App`) contiene los seis equipos registrados, cada uno con identificador único, nombre y escudo.
- Cada formulario o filtro guarda su propio estado local (campos del formulario, errores, equipo filtrado).
- La tabla **no se guarda en el estado**: se deriva de `partidos` con `useMemo`. Por eso siempre está sincronizada, tanto al registrar como al eliminar un partido.

### Cálculos

`calcularTabla(equipos, partidos)` en `src/utils/standings.js`:

1. Crea una fila en cero por equipo.
2. Con `reduce()` recorre los partidos y suma el resultado a las filas del local y del visitante: victoria (3 puntos), empate (1) o derrota (0), más goles a favor y en contra. La diferencia de goles es `GF − GC`.
3. Ordena con `sort()` por puntos, diferencia de goles y goles a favor; si todavía hay empate, por nombre.

Las listas se pintan con `map()` usando una `key` única, y el historial se filtra con `filter()`.

## Tecnologías

React 19 con componentes funcionales y Hooks, [Vite](https://vite.dev/) como herramienta de desarrollo y CSS plano, sin librerías adicionales.
