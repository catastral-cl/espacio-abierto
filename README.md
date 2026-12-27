<p align="center"><img src="marca/lab_h.svg" width="260" alt="Lab Catastral"></p>

# Espacio abierto · Lab Catastral

Proyectos de **[catastral.cl](https://catastral.cl)** publicados gratis para la comunidad inmobiliaria de Chile:
corredores, tasadores, arquitectos, estudiantes, periodistas y cualquiera que necesite entender un predio.

Cada proyecto vive en su propio repositorio de esta organización, con su código, su método y sus datos de
muestra, y se sirve en **`lab.catastral.cl/<proyecto>`**. Sin registro, sin muro de pago, sin letra chica.
El nombre público del espacio es **Lab Catastral**: la portada de lab.catastral.cl explica qué es y por qué es abierto.

## Proyectos

| Proyecto | Qué entrega | Repositorio | En línea |
|---|---|---|---|
| Ficha de un predio | Todo lo público de un rol SII en una sola página: avalúo y contribuciones con su serie, construcciones, polígono, compraventas inscritas con fecha y monto, ventas cercanas y norma del plan regulador | [`ficha-predio`](https://github.com/catastral-cl/ficha-predio) | [lab.catastral.cl/ficha](https://lab.catastral.cl/ficha) |
| El suelo agrícola que riega el Mapocho | Cuánto suelo agrícola de la RM y San Antonio queda junto a los ríos y canales que llevan el agua del derrame de Los Bronces (2026), predio por predio: viz 3D, tablas de predios expuestos, clase de suelo SII, uso de la tierra CIREN y derechos de agua DGA | [derrame-mapocho-maipo](https://github.com/catastral-cl/derrame-mapocho-maipo) | [exp.catastral.cl/derrame](https://exp.catastral.cl/derrame) |
| Tasación abierta | Dos cifras para cualquier casa o departamento (fórmula pura y con la oferta publicada), cada una con su error medido en ventas reales, los comparables que usó y el método a la vista | [`tasacion-abierta`](https://github.com/catastral-cl/tasacion-abierta) (privado hasta limpiar el historial) | [lab.catastral.cl/tasacion](https://lab.catastral.cl/tasacion) (beta, 27-12-2026) |

La portada trae un buscador (comuna + dirección o rol) que manda directo a la ficha del predio (`web/lab.js`).

## Reglas del espacio

- **Gratis de verdad.** Lo que se publica aquí no pide correo, no vende un informe completo ni esconde cifras.
- **Fuentes públicas, declaradas.** Catastro del SII, formularios 2890 (compraventas que los Conservadores informan al SII),
  Tesorería General de la República, planes reguladores. Cada proyecto dice de dónde sale cada número y hasta dónde llega.
- **Sin personas.** Ningún proyecto publica el dueño de un predio, su RUT ni sus contactos. El predio es la unidad; la persona no.
- **Reproducible.** El código que produce cada resultado está en el repositorio; los datos masivos no, pero se explica cómo obtenerlos.
- **El avalúo fiscal no es un precio de venta.** Se repite en cada ficha porque se confunde seguido.

## Contribuir y seguridad

Las reglas para reportar errores, proponer cambios y avisar vulnerabilidades son las mismas en todos los repositorios
de la organización: [`CONTRIBUTING.md`](https://github.com/catastral-cl/.github/blob/main/CONTRIBUTING.md) y
[`SECURITY.md`](https://github.com/catastral-cl/.github/blob/main/SECURITY.md).

## Cómo se arma un proyecto nuevo

1. Un repositorio público en esta organización, con `README.md`, `LICENSE` (MIT para el código) y un `METODOLOGIA.md` cuando hay cifras.
2. Una carpeta `web/` que se publica tal cual en `lab.catastral.cl/<proyecto>` con el `deploy.sh` del repositorio
   (el servidor se pasa por la variable `DEPLOY_HOST`; nunca se escribe en el repositorio).
3. Una fila en la tabla de arriba y una tarjeta en `web/index.html` de este repositorio.

Antes de publicar, cada página se prueba a 390 px de ancho (viewport móvil real, no una ventana angosta): nada debe desbordar ni forzar el viewport.

## Licencia

Código bajo licencia MIT (`LICENSE`). Los datos derivados del SII y de otras fuentes públicas se publican con su fuente;
revisa las condiciones de cada fuente antes de redistribuirlos.

---

Un proyecto de [Tremen](https://tremen.tech) · [catastral.cl](https://catastral.cl)
