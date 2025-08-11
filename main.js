document.getElementById("btn-factorial").addEventListener("click", function() {
    const inputNumero = document.getElementById("numero");
    const resultadoDiv = document.getElementById("resultado");
    const numero = parseInt(inputNumero.value);
    let resultado = 1;

    if (isNaN(numero)) {
        resultadoDiv.classList.remove("alert-success");
        resultadoDiv.classList.add("alert-danger");
        resultadoDiv.innerText = "Ingrese un número válido.";
        resultadoDiv.style.display = "block";
        return;
    }

    if (numero < 0) {
        resultadoDiv.classList.remove("alert-success");
        resultadoDiv.classList.add("alert-danger");
        resultadoDiv.innerText = "No se puede calcular el factorial de un número negativo.";
        resultadoDiv.style.display = "block";
        return;
    }

    for (let i = 1; i <= numero; i++) {
        resultado *= i;
    }

    resultadoDiv.classList.remove("alert-danger");
    resultadoDiv.classList.add("alert-success");
    resultadoDiv.innerText = `El factorial de ${numero} es ${resultado}`;
    resultadoDiv.style.display = "block";

    // Deshabilitar el input
    inputNumero.disabled = true;
});

document.getElementById("btn-limpiar").addEventListener("click", function() {
    const inputNumero = document.getElementById("numero");
    const resultadoDiv = document.getElementById("resultado");

    // Limpiar input
    inputNumero.value = "";

    // Ocultar resultado
    resultadoDiv.style.display = "none";

    // Habilitar input
    inputNumero.disabled = false;

    // Opcional: poner foco en el input para mejor UX
    inputNumero.focus();
});
