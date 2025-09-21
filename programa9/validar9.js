function calcularUtilidad(salario, antiguedad) {
    let porcentaje = 0;
  
    if (antiguedad < 1) {
      porcentaje = 0.05;
    } else if (antiguedad < 2) {
      porcentaje = 0.07;
    } else if (antiguedad < 5) {
      porcentaje = 0.10;
    } else if (antiguedad < 10) {
      porcentaje = 0.15;
    } else {
      porcentaje = 0.20;
    }
  
    return salario * porcentaje;
  }
  
  document.getElementById("utilidadForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const salario = parseFloat(document.getElementById("salario").value);
    const antiguedad = parseInt(document.getElementById("antiguedad").value);
  
    if (isNaN(salario) || isNaN(antiguedad) || salario <= 0 || antiguedad < 0) {
      document.getElementById("resultado").textContent = "Por favor ingresa valores válidos.";
      return;
    }
  
    const utilidad = calcularUtilidad(salario, antiguedad);
    document.getElementById("resultado").textContent = 
      `La utilidad es: $${utilidad.toFixed(2)}`;
  });
  