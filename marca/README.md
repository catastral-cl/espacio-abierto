# Logo Lab Catastral 2026 — «Parcela abierta»

Sub-sello de Catastral para el espacio abierto (lab.catastral.cl, org GitHub `catastral-cl`).
Decidido por Cris el 27-12-2026 a partir del lienzo
https://claude.ai/artifact/6vz9KJURVSUmniaVDhyZiD (ronda 1 opción A, ronda 2 variante A3 «todo en puntos»).

## Idea
La parcela de Catastral (mismo polígono y misma faceta lima), pero dibujada en **puntos** en vez de trazo
continuo: un límite que no está cerrado, un predio que se está midiendo. Mismo lenguaje que el logo
Cordillera de Tremen: una sola faceta en color, geometría de trazo grueso, pero aquí el trazo es más fino.

## Paleta y tipografía (familia Catastral)
| Uso | Valor |
|---|---|
| Tinta (puntos y wordmark) | #0F172A |
| Faceta y etiqueta «LAB» | #A3E635 |
| Fondo claro / papel | #FFFFFF / #F1F5F9 |

Wordmark: DM Sans Bold, mayúsculas, tracking +8 % (vectorizado en los SVG, no requiere la fuente).
«LAB» va dentro de una etiqueta lima con texto tinta; «CATASTRAL» en tinta (blanco sobre fondos oscuros).

## Archivos
| Archivo | Uso |
|---|---|
| lab_h.svg / .png | horizontal, fondo transparente, para fondos claros |
| lab_h_blanco.svg / .png | horizontal en blanco + lima, para fondos oscuros |
| lab_h_mono.svg / .png | horizontal una tinta (impresión, timbre); la faceta va plena en tinta |
| lab_v.* / lab_v_blanco.* / lab_v_mono.* | lo mismo en versión apilada |
| lab_isotipo*.svg / .png | solo el isotipo (caja 100×100): 38 puntos r 2,5 cada ~10 u |
| lab_isotipo_mini.svg / .png | **miniatura** (28 puntos r 3,6 cada ~13,5 u): avatar, favicon, cualquier uso bajo 48 px |
| favicon.svg | favicon (geometría mini) con cambio automático a blanco en modo oscuro |
| favicon-512.png / favicon-32.png | favicon raster (geometría mini) |
| *_sobre_blanco.png / *_sobre_tinta.png | vistas previas con fondo, para enviar por correo |
| generador.py | genera todos los SVG (requiere fontTools y DMSans-Bold.ttf); los PNG se hicieron con Chrome headless a 4× |

## Construcción del isotipo (caja 100×100)
Contorno: (12,30) (60,8) (92,30) (84,86) (18,92). Aristas interiores: (40,17)→(47,89) y (43,7,55)→(92,30).
Faceta lima: (40,17) (60,8) (92,30) (43,7,55). Los puntos se reparten por arista con un punto exacto en cada
vértice; separación ~10 u (r 2,5) en el maestro y ~13,5 u (r 3,6) en la miniatura.
En la versión mono se omiten los puntos que caen sobre los bordes de la faceta (la faceta plena ya dibuja ese borde).


