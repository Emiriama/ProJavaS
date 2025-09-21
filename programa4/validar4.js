'use strict';
const form = document.getElementById('formNotas');
const res = document.getElementById('res');

form.addEventListener('submit', e => {
  e.preventDefault();
  const p1 = parseFloat(document.getElementById('p1').value);
  const p2 = parseFloat(document.getElementById('p2').value);
  const p3 = parseFloat(document.getElementById('p3').value);
  const final = parseFloat(document.getElementById('final').value);
  const trabajo = parseFloat(document.getElementById('trabajo').value);

  if ([p1,p2,p3,final,trabajo].some(n => isNaN(n) || n < 0 || n > 10)) {
    res.textContent = 'Todas las notas deben ser entre 0 y 10.';
    return;
  }

  const promedioParciales = (p1+p2+p3)/3;
  const calificacion = promedioParciales*0.55 + final*0.30 + trabajo*0.15;
  res.textContent = `Calificación final: ${calificacion.toFixed(2)}`;
});
