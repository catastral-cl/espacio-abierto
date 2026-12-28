// Portada del Lab: buscador que manda a la ficha (comuna + dirección o rol). Sin dependencias; CSP script-src 'self'.
const $ = s => document.querySelector(s);
const titulo = s => (s || '').toLowerCase().replace(/(^|\s)\S/g, t => t.toUpperCase());
const norm = s => (s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
let COMUNAS = [];
fetch('/api/ficha/comunas').then(r => r.json()).then(cs => {
  COMUNAS = cs; $('#comunas').innerHTML = cs.map(c => `<option value="${titulo(c.nombre)}">`).join('');
}).catch(() => {});
$('#buscar').addEventListener('submit', e => {
  e.preventDefault(); const err = $('#error'); err.textContent = '';
  const txt = norm($('#comuna').value), q = $('#q').value.trim();
  const c = COMUNAS.find(x => norm(x.nombre) === txt) || COMUNAS.filter(x => norm(x.nombre).startsWith(txt))[0];
  if (!txt || !c) { err.textContent = 'Elige una comuna de la lista.'; $('#comuna').focus(); return; }
  if (!q) { err.textContent = 'Escribe una dirección (calle y número) o un rol manzana-predio.'; $('#q').focus(); return; }
  const rol = q.match(/^(\d{1,5})\s*[-\/. ]\s*(\d{1,5})$/);
  if (window.medir) medir('buscar_portada', {comuna: titulo(c.nombre), modo: rol ? 'rol' : 'direccion'});
  location.href = rol ? `/ficha?c=${c.comuna}&r=${+rol[1]}-${+rol[2]}` : `/ficha?c=${c.comuna}&q=${encodeURIComponent(q)}`;
});
document.querySelectorAll('#proyectos a.card').forEach(a => a.addEventListener('click', () => { if (window.medir) medir('proyecto_click', {proyecto: a.getAttribute('href')}); }));
