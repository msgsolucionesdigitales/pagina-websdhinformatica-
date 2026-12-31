// Menú en celulares y tablets
const boton = document.querySelector('.boton-menu');
const menu = document.querySelector('.menu');
const abrirMenu = (abierto) => {
  menu.classList.toggle('abierto', abierto);
  boton.setAttribute('aria-expanded', abierto);
};
boton.addEventListener('click', () => abrirMenu(!menu.classList.contains('abierto')));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') abrirMenu(false); });

// Carrusel de la página de inicio
const carrusel = document.querySelector('.carrusel');
if (carrusel) {
  const fotos = [...carrusel.querySelectorAll('img')];
  let actual = 0;
  let reloj;
  const mostrar = (n) => {
    fotos[actual].classList.remove('activa');
    actual = (n + fotos.length) % fotos.length;
    fotos[actual].classList.add('activa');
    clearInterval(reloj);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      reloj = setInterval(() => mostrar(actual + 1), 5000);
    }
  };
  carrusel.querySelector('.anterior').addEventListener('click', () => mostrar(actual - 1));
  carrusel.querySelector('.siguiente').addEventListener('click', () => mostrar(actual + 1));
  mostrar(0);
}

// Formulario: abre el correo del visitante con el mensaje ya escrito
const formulario = document.querySelector('#formulario');
if (formulario) {
  // El nombre no acepta números
  const nombre = formulario.elements.Nombre;
  nombre.addEventListener('input', () => {
    const limpio = nombre.value.replace(/[0-9]/g, '');
    if (limpio !== nombre.value) nombre.value = limpio;
  });

  formulario.addEventListener('submit', (e) => {
    e.preventDefault();
    const datos = new FormData(formulario);
    const cuerpo = [...datos].map(([campo, valor]) => `${campo}: ${valor}`).join('\n');
    location.href = 'mailto:sdh@sdhinformatica.com.ar?subject=' +
      encodeURIComponent('Consulta desde la web') + '&body=' + encodeURIComponent(cuerpo);
  });
}
