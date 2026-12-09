// Muestra el año actual en el pie de página
document.getElementById('anio').textContent = new Date().getFullYear();

const botonCopiar = document.getElementById('copiar-enlace');
const estadoCopia = document.getElementById('estado-copia');
const enlacePortafolio = 'https://github.com/mariana874/mi-portafolio';

botonCopiar.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(enlacePortafolio);
    estadoCopia.textContent = 'Enlace copiado.';
  } catch {
    estadoCopia.textContent = 'Puedes copiar el enlace manualmente: ' + enlacePortafolio;
  }
});
