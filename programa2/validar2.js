// validar2.js
'use strict';

const form = document.getElementById('formVendedor');
const res = document.getElementById('res');
const TASA_COMISION = 0.10; // 10%

form.addEventListener('submit', function(event) {
  event.preventDefault(); // evita recarga

  // Obtener y validar valores
  const sueldo = parseFloat(document.getElementById('sueldo').value);
  const v1 = parseFloat(document.getElementById('v1').value);
  const v2 = parseFloat(document.getElementById('v2').value);
  const v3 = parseFloat(document.getElementById('v3').value);

  if (Number.isNaN(sueldo) || sueldo < 0) {
    res.textContent = 'Por favor ingresa un sueldo base válido (>= 0).';
    return;
  }

  // si alguna venta está mal -> la tratamos como 0 y avisamos (no interrumpimos)
  const ventas = [v1, v2, v3].map((v, i) => {
    if (Number.isNaN(v) || v < 0) {
      // opcional: podrías mostrar una alerta o marcar el input; aquí regresamos 0
      return 0;
    }
    return v;
  });

  const comisiones = ventas.map(v => v * TASA_COMISION);
  const totalComisiones = comisiones.reduce((a, b) => a + b, 0);
  const totalMes = sueldo + totalComisiones;

  // Resultado amigable
  res.textContent = `Comisiones: $${totalComisiones.toFixed(2)} — detalle: $${comisiones[0].toFixed(2)}, $${comisiones[1].toFixed(2)}, $${comisiones[2].toFixed(2)}. Total mes: $${totalMes.toFixed(2)}.`;
});
