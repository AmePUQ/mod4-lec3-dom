function repetirPalabra() {
    let palabra = document.getElementById("palabra").value;
    let veces = document.getElementById("veces").value;
    let resultado = "";

    for (let i = 0; i < veces; i++) {
        resultado = resultado + palabra + " ";
    }

    document.getElementById("resultadoRepetir").innerHTML = resultado;
}

function aplicarColor() {
    let color = document.getElementById("color").value;

    document.getElementById("textoColor").style.backgroundColor = color;
}

function calcular() {
    let numero1 = Number(document.getElementById("numero1").value);
    let numero2 = Number(document.getElementById("numero2").value);

    let suma = numero1 + numero2;
    let resta = numero1 - numero2;
    let multiplicacion = numero1 * numero2;
    let division = numero1 / numero2;

    let sumaResultados = suma + resta + multiplicacion + division;

    document.getElementById("resultadoCalcular").innerHTML =
        numero1 + " + " + numero2 + " = " + suma + "<br>" +
        numero1 + " - " + numero2 + " = " + resta + "<br>" +
        numero1 + " * " + numero2 + " = " + multiplicacion + "<br>" +
        numero1 + " / " + numero2 + " = " + division + "<br>" +
        "La suma de los resultados es " + sumaResultados;
}

function invertirTexto() {
    let texto = document.getElementById("textoInvertir").value;
    let resultado = "";

    for (let i = texto.length - 1; i >= 0; i--) {
        resultado = resultado + texto[i];
    }

    document.getElementById("resultadoInvertir").innerHTML = resultado;
}