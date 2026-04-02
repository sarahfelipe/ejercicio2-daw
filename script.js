// Ejecutar el código cuando el documento esté listo
$(document).ready(function() {

    // Redimensionar imagen con doble clic
    let originalWidth, originalHeight;
    let enlarged = false;

    $("#multimedia").on("load", function() {
        originalWidth = $(this).width();
        originalHeight = $(this).height();
    }).each(function() {
        if(this.complete) $(this).trigger("load");
    });

    $("#resizeImg").dblclick(function() {
        if (!enlarged) {
            $("#multimedia").width(originalWidth * 2);
            $("#multimedia").height(originalHeight * 2);
            enlarged = true;
        } else {
            $("#multimedia").width(originalWidth);
            $("#multimedia").height(originalHeight);
            enlarged = false;
        }
    });

    // Borde rojo al pasar el ratón
    $("#setBorderRed").hover(
        function() {
            $("#multimedia").css("border", "3px solid red");
        },
        function() {
            $("#multimedia").css("border", "none");
        }
    );

    // Fade in/out al hacer clic
    $("#fadeImg").click(function() {
        $("#multimedia").fadeToggle();
    });

    // Ejercicio 2: añadir y eliminar párrafos
    $("#addCaption").click(function(event) {
        event.preventDefault(); // Evita que el botón recargue la página

        let text = $("#captionText").val().trim();
        if(text !== "") {
            let p = $("<p></p>").text(text);
            $("#captions").append(p);
            $("#captionText").val("");

            // Al hacer clic en el párrafo recién creado, se elimina
            p.click(function() {
                $(this).remove();
            });
        }
    });

});