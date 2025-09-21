'use strict';
const form = document.getElementById('formTienda');
const res = document.getElementById('res');
const DESCUENTO = 0.15;

form.addEventListener('submit', e => {
  e.preventDefault();
  const total = parseFloat(document.getElementById('total').value);
  if (isNaN(total) || total < 0) {
    res.textContent = 'Ingrese un total válido.';
    return;
  }
  const descuento = total * DESCUENTO;
  const pagar = total - descuento;
  res.textContent = `Descuento: $${descuento.toFixed(2)} — Total a pagar: $${pagar.toFixed(2)}`;
});
