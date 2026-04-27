//hasta que se termina de cargar el DOM se ejecuta el codigo 
$(function () {
    $("#btnOcultar").on("click", function () {
        $("#formulario").hide();
    });
    $("#btnMostrar").on("click", function () {
        $("#formulario").show();
    });
    $("#btnOcultarParrafos").on("click", function () {
        $(".parrafo").hide(4000);
    });
    $("#btnMostrarParrafos").on("click", function () {
        $(".parrafo").show(4000);
    });

});

