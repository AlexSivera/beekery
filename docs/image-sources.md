# Imágenes v2 (`assets/v2/`)

Todas salen de `assets/photos/source/` (fotos del cliente, tomadas de beekery.es), salvo `croissant.webp`.

| Archivo | Sección | Origen | Real / provisional | Recomendación |
|---|---|---|---|---|
| hero-hogaza.webp / -m | Hero | foto-pan.jpg (cliente) | Real | Buena. A futuro: la misma toma a mayor resolución y con más aire a la derecha |
| montgo.webp / -m | Blat de la Marina | fondo_2.jpg (cliente) | Real | Excelente, se mantiene |
| hogazas.webp | Vitrina · Pan | fondo-panes.jpg (cliente) | Real | Se mantiene |
| semifrio.webp / semifrio-tall.webp | Vitrina · Semifríos, Encargos | foto_2.jpg (cliente) | Real | Excelente, se mantiene |
| coca.webp | Vitrina · Cocas | recorte de fondo_carta.png (cliente) | Real | Repetir la foto entera, sin recortar y en vertical |
| tiramisu.webp | Vitrina · Tartas | recorte de fondo_carta.png (cliente) | Real | Repetir completa (en el original la corta el borde) |
| barra.webp | Vitrina · Pan | recorte de fondo_carta.png (cliente) | Real | Buena miga; a futuro, la barra entera en vertical |
| obrador.webp | Los Van Beek | foto_1.jpg (cliente, 407×477), ampliada ×4 con Real-ESRGAN a 1628×1908 | Real, ampliada con IA (provisional) | **Prioridad en la sesión de fotos**: retrato de Raquel y su hermano en el obrador, vertical, con luz de mañana |
| croissant.webp | Vitrina · Bollería | Unsplash, foto VzUE5RtCuBA de personalgraphic.com. https://unsplash.com/photos/VzUE5RtCuBA | **Provisional (stock)**. Licencia Unsplash, gratuita | Sustituir por el cruasán o un roll de Beekery fotografiado igual que el resto: en estudio, sobre blanco y con luz lateral |

| st-harina.webp | La madrugada | Unsplash SEb14_nBjc4, Maite Paternain | **Provisional (stock)**, Licencia Unsplash | Sustituir por harina espolvoreada en el obrador de Beekery |
| st-masa.webp | La madrugada | Unsplash 4yzEtTQLdL4, Arturrro | **Provisional (stock)**, Licencia Unsplash | Manos de Raquel o Luis con una pieza de masa madre |
| st-bollos.webp | La madrugada | Unsplash zTG8dSz10tQ, Victor Rodríguez Iglesias | **Provisional (stock)**, Licencia Unsplash | Formado en la mesa del obrador |
| st-miga.webp | La madrugada | Unsplash byLFu7VTjZQ, Benjamin Jauregui | **Provisional (stock)**, Licencia Unsplash | Corte de una hogaza Blat de la Marina enseñando la miga |
| st-hogaza-manos.webp | Vitrina · Temporada | Unsplash 7ARN514bTuA, Franzi Meyer | **Provisional (stock)**, Licencia Unsplash | Roscón, panettone o mazapanes de Sant Dionís de Beekery |

Las fotos de stock son de ambiente y proceso: manos sin cara, masa y harina. Ninguna se presenta como «nuestro local» ni «nuestro equipo». Descarté una foto de vitrina llena porque parecía otro local concreto.

## Brief para la sesión de fotos
Mismo lenguaje que las fotos actuales de producto: estudio, fondo blanco o de color plano, luz lateral suave y el producto ocupando la mitad inferior del encuadre.
Faltan: bollería (cruasán, rolls, napolitana), una coca entera vista desde arriba, roscón y panettone de temporada, el horno abierto y las manos trabajando la masa.

## Añadidas en la v3 (rama `rediseno-v3`)
| Archivo | Sección | Origen | Real / provisional | Recomendación |
|---|---|---|---|---|
| `assets/v3/hogaza-disc.webp` | Hero (disco de la hogaza) | Recorte circular de `hero-hogaza.webp`, foto real de su web, volteada | Real | Sustituir por una cenital de una hogaza recién salida, sobre fondo oscuro, a 1600 px o más, para recortarla limpia |
| `assets/v3/card-pan.webp` | Tarjeta «Pan» | Recorte vertical de `assets/img/hogaza.jpg`, foto real de su web | Real | Hogaza y barra cortadas, mostrando la miga, en vertical |
| `assets/v3/card-semi.webp` | Tarjeta «Semifríos» | Recorte de `photos/source/foto_2.jpg`, foto real de su web | Real | Semifrío de vitrina en vertical, más cerrado |
| `assets/v2/obrador.webp` | Banda «Hermanos», en blanco y negro | Foto real de su web (407 px), ampliada ×4 con Real-ESRGAN (modelo `realesrgan-x4plus`) a 1628×1908 | Real, ampliada con IA: bordes nítidos, piel algo lisa, texto del paquete ilegible. Pendiente del visto bueno de Raquel y Luis | Retrato de Raquel y Luis en el obrador, en vertical y a 1600 px o más |

En las bandas y las tarjetas de la v3 también se reutilizan imágenes de la v2, documentadas arriba: `st-masa`, `st-harina`, `st-bollos`, `st-miga`, `st-hogaza-manos`, `croissant`, `coca`, `tiramisu`, `montgo-m` y `semifrio-tall`.

## v3, revisión 2: fotos reales de Beekery (17/11/2026)
Fuente: fotos subidas por la propietaria a la ficha de Google Maps «Beekery Obrador» (Av. de Gandia, 25), filtro «Del propietario». Sustituyen al stock y a las fotos de poca calidad.

| Archivo | Sección | Contenido |
|---|---|---|
| `assets/v3/card-pan.webp` | Tarjeta «Pan» | Hogazas recién horneadas en la rejilla del obrador |
| `assets/v3/card-cocas.webp` | Tarjeta «Cocas» | Cocas de cebolla caramelizada |
| `assets/v3/card-bolleria.webp` | Tarjeta «Bollería» | Rolls de hojaldre en la vitrina (sustituye al cruasán de stock) |
| `assets/v3/card-tartas.webp` | Tarjeta «Tartas» | Tarta de galleta de cacao con medallones con la B |
| `assets/v3/card-temporada.webp` | Tarjeta «Temporada» | Panettone (sustituye a la foto de stock de manos) |
| `assets/v3/card-semi.webp` | Tarjeta «Semifríos» | Recorte más cerrado del semifrío amarillo (`photos/source/foto_2.jpg`) |
| `assets/v3/band-obrador.webp` | Banda «Madrugada» | Cocas formadas a mano en el obrador (sustituye a `st-masa`, de stock) |
| `assets/v3/step-obrador.webp` | Madrugada, paso «El obrador» | El obrador con sus hornos (sustituye a `st-harina`, de stock) |
| `assets/v3/band-tarta.webp` | Banda «Encargos» | Tarta de pistacho y frutos rojos con medallón (sustituye al semifrío con fondo gris) |

Siguen siendo de stock `st-bollos` (formado a mano) y `st-miga` (la miga), y `obrador.webp` (los hermanos) es una ampliación con IA de una foto de 407 px, provisional hasta tener el original o una foto nueva.

**Descartadas a propósito:** las fotos de 2023 de la ficha «Obrador Beekery». Son de la antigua cafetería del Passeig del Saladar, no del obrador de Madrigueres, que abrió el 3 de noviembre de 2026.

## v3, revisión 3: Instagram y Facebook (17/11/2026)
Fuente: publicaciones de @obradorbeekery en Instagram. Son fotos propias del negocio.

| Archivo | Sección | Contenido |
|---|---|---|
| `assets/v3/band-masa.webp` | Banda «Madrugada» | Masas reposando bajo el lino (post del 31/10/2026, 1200 px) |
| `assets/v3/card-tartas.webp` | Tarjeta «Tartas» | Tarta de boda con flores (portada de reel, 540 px: cambiarla por el original en alta) |
| `assets/v3/sede-gandia.webp` | Dos obradores · Av. de Gandia | Fachada azul con el rótulo (portada de reel, 540 px) |
| `assets/v3/sede-madrigueres.webp` | Dos obradores · Madrigueres | El nuevo obrador de noche (portada de reel, 640 px) |

En «Madrugada» se mantienen, a petición del cliente, las fotos de stock de harina, formado y miga, que dan un acabado profesional.

Datos de Facebook (página «beekerydenia»):
- Anuncio del nuevo obrador en Ptda. Madrigueres, 26, junto al de siempre en la Avenida de Gandia.
- Email público: beekery@hotmail.com.

Datos de Instagram:
- Reapertura el 3 de noviembre de 2026, con la dirección exacta: local 8A, detrás del San Carlos.
- Bunyols de carabassa en Fallas.
- Casca de Reyes.
- Roscón sin gluten, vegano o sin azúcar.
- Panettone y pandoro.
- Huevos de chocolate en Pascua.

## Mapas ilustrados (v3, revisión 5)
`assets/v3/map-gandia.svg` y `assets/v3/map-madrigueres.svg` se generan con `tools/make-maps.js` a partir de datos de **OpenStreetMap** (© colaboradores de OpenStreetMap, licencia ODbL). La atribución está visible sobre cada mapa y enlaza a openstreetmap.org/copyright.

- El pin, «¡Aquí!» y las etiquetas (Col·legi Llebeig, Hiper Dénia, Hospital San Carlos, Lidl, Cementeri, avenidas) son HTML encima del SVG. Sus posiciones salen del propio script.
- Las coordenadas de los obradores son las de sus fichas de Google Maps.
- Sustituyen a los iframes de Google Maps, así que la web ya no carga cookies de Google en esta sección. El botón «Cómo llegar» sigue abriendo Google Maps.

## v3, revisión 6: portada y espigas (18/11/2026)
| Archivo | Sección | Origen | Real / provisional |
|---|---|---|---|
| `assets/v3/pan-tabla.webp` | Hero | Recorte con fondo transparente facilitado por el cliente (pan.webp) | **Provisional**: no consta que sea pan de Beekery. Sustituir por una cenital de una hogaza de Beekery sobre tabla y paño, recortada con fondo transparente, a 2000 px o más |
| `assets/v3/trigo.webp` | Espigas decorativas (vitrina y «Dos obradores») | Ilustración facilitada por el cliente (trigo.webp) | Recurso gráfico; confirmar la licencia si viene de un banco de imágenes |
| `assets/v3/card-pan.webp` | Tarjeta «Pan» | Instagram @obradorbeekery (hogazas con dibujo de harina) | Real |

El pin y «¡Aquí!» de cada mapa enlazan a la ficha de Google Maps de su obrador.
