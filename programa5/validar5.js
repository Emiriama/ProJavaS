// Letras del DNI
const dniLetters = 'TRWAGMYFPDXBNJZSQVHLCKE';

function calculateDniLetter(numberStr) {
  const clean = String(numberStr).replace(/\D/g, '');
  if (!/^[0-9]{1,8}$/.test(clean)) return null;
  const num = parseInt(clean, 10);
  return dniLetters.charAt(num % 23);
}

document.getElementById('calcDNI').addEventListener('click', () => {
  const v = document.getElementById('dniNum').value.trim();
  const letra = calculateDniLetter(v);
  document.getElementById('dniLetra').textContent = letra ?? 'Inválido';
  if (!letra) alert('Introduce un número válido de hasta 8 dígitos.');
});
