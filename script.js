function mostrarColor() {

    let color = document.getElementById("color").value;

    document.getElementById("cuadroColor").style.backgroundColor = color;
}

function mostrarImagen() {

    let imagen = document.getElementById("vehiculo").value;

    document.getElementById("cuadroImagen").innerHTML =
        "<img src='" + imagen + "' alt='Imagen'>";
}