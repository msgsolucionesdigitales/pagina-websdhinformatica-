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

// Formulario: valida los campos y abre el correo del visitante con el mensaje ya escrito
const formulario = document.querySelector('#formulario');
if (formulario) {
  formulario.noValidate = true;
  const campos = [...formulario.querySelectorAll('input, textarea')];

  // Caracteres que se descartan mientras se escribe
  const descartar = {
    Nombre: /[^\p{L}\p{M}\s'’.-]/gu,
    Whatsapp: /[^\d\s+()-]/g,
  };

  // Devuelve el mensaje de error, o vacío si el campo está bien
  const revisar = ({ name, value }) => {
    const texto = value.trim();
    if (name === 'Nombre' && !/\p{L}{2}/u.test(texto)) return 'Escribí tu nombre.';
    if (name === 'Mensaje' && !texto) return 'Contanos qué necesitás.';
    if (name === 'E-mail' && texto && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(texto)) return 'Revisá el e-mail. Ej.: juan@correo.com';
    if (name === 'Whatsapp' && texto) {
      const digitos = texto.replace(/\D/g, '').length;
      if (digitos < 8 || digitos > 15) return 'Revisá el número, con código de área. Ej.: 341 555-0000';
    }
    return '';
  };

  const mostrarError = (campo) => {
    const error = revisar(campo);
    const caja = campo.closest('.campo');
    caja.classList.toggle('invalido', !!error);
    caja.querySelector('.error').textContent = error;
    campo.setAttribute('aria-invalid', !!error);
    return !error;
  };

  campos.forEach((campo) => {
    campo.addEventListener('input', (e) => {
      const patron = descartar[campo.name];
      if (patron && !e.isComposing) {
        const limpio = campo.value.replace(patron, '');
        if (limpio !== campo.value) {
          const cursor = campo.selectionStart - (campo.value.length - limpio.length);
          campo.value = limpio;
          campo.setSelectionRange(cursor, cursor);
        }
      }
      if (campo.closest('.campo').classList.contains('invalido')) mostrarError(campo);
    });
    campo.addEventListener('blur', () => { if (campo.value) mostrarError(campo); });
  });

  formulario.addEventListener('submit', (e) => {
    e.preventDefault();
    const malos = campos.filter((campo) => !mostrarError(campo));
    if (malos.length) { malos[0].focus(); return; }
    const cuerpo = campos.filter((campo) => campo.value.trim())
      .map((campo) => `${campo.name}: ${campo.value.trim()}`).join('\r\n');
    location.href = 'mailto:sdh@sdhinformatica.com.ar?subject=' +
      encodeURIComponent('Consulta desde la web') + '&body=' + encodeURIComponent(cuerpo);
  });
}
