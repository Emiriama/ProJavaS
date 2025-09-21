const letrasDNI = "TRWAGMYFPDXBNJZSQVHLCKE";

function calcularLetraDNI(numero) {
  return letrasDNI[numero % 23];
}

document.getElementById("dniForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const numero = parseInt(document.getElementById("dniNumero").value);

  if (isNaN(numero) || numero < 0 || numero > 99999999) {
    document.getElementById("resultado").textContent = "Número de DNI inválido.";
    return;
  }

  const letra = calcularLetraDNI(numero);
  document.getElementById("resultado").textContent = 
    `El DNI completo es: ${numero}-${letra}`;
});
