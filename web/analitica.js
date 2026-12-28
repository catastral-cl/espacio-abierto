// Analítica del Lab: Google Analytics 4 (misma propiedad que catastral.cl). La inicialización vive aquí y no inline
// porque la CSP del sitio solo permite scripts propios. `medir(evento, parámetros)` es la única función que usan las
// páginas; si GA no cargó (bloqueador, sin red), no hace nada. No se envía ningún dato del usuario: solo el evento y
// la comuna o el tipo de predio consultado.
window.dataLayer = window.dataLayer || [];
function gtag(){ dataLayer.push(arguments); }
gtag('js', new Date());
gtag('config', 'G-XBT4E3HY7H', { anonymize_ip: true });
window.medir = function (evento, params) { try { gtag('event', evento, params || {}); } catch (e) {} };
