$(document).ready(function () {
    $("#formNumeros").on("submit", function (e) {
        // Prevenir el envío del formulario para manejarlo con jQuery
        e.preventDefault();

        // Obtener los valores de los inputs
        let num1 = parseFloat($("#numero1").val());
        let num2 = parseFloat($("#numero2").val());

        // Validar que ambos sean números válidos
        if (!isNaN(num1) && !isNaN(num2)) {
            // Realizar una operación (Suma en este caso)
            let suma = num1 + num2;

            // Construir el mensaje de resultado
            let mensaje = `La suma de <strong>${num1}</strong> y <strong>${num2}</strong> es: <strong>${suma}</strong>`;

            // Actualizar el contenido del div de resultado
            $("#textoResultado").html(mensaje);

            // Mostrar el contenedor de resultado con un efecto suave
            $("#resultado").hide().removeClass("d-none").fadeIn(600);
        } else {
            // Opcional: manejar el caso de valores no válidos
            console.log("Por favor ingresa números válidos.");
        }
    });

    // Opcional: Limpiar el resultado si el usuario vuelve a escribir
    $("#numero1, #numero2").on("input", function() {
        // Si queremos que se oculte al empezar a escribir de nuevo
        // $("#resultado").fadeOut(300);
    });
});
