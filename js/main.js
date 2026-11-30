// Tostadero Farallones - scripts del sitio

// HU-03: validación del formulario de contacto
const form = document.getElementById('formContacto');
const aviso = document.getElementById('formMensaje');

form.addEventListener('submit', function (e) {
  e.preventDefault();
  const nombre = form.nombre.value.trim();
  const correo = form.correo.value.trim();
  const mensaje = form.mensaje.value.trim();
  const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);

  if (!nombre || !correo || !mensaje) {
    aviso.textContent = 'Por favor completa todos los campos obligatorios.';
    aviso.className = 'form-mensaje error';
  } else if (!correoValido) {
    aviso.textContent = 'Escribe un correo electrónico válido.';
    aviso.className = 'form-mensaje error';
  } else {
    aviso.textContent = '¡Gracias, ' + nombre + '! Te responderemos pronto.';
    aviso.className = 'form-mensaje ok';
    form.reset();
  }
});

// HU-05: menú desplegable en celulares
const menuToggle = document.getElementById('menuToggle');
const navLista = document.getElementById('navLista');

menuToggle.addEventListener('click', () => navLista.classList.toggle('abierto'));
navLista.querySelectorAll('a').forEach(enlace =>
  enlace.addEventListener('click', () => navLista.classList.remove('abierto'))
);
