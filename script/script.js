//9+5

let operacion
function procesarOperacion(valor1, valor2) {
    switch (operacion) {
        case "+":
            return resultadoSuma(valor1, valor2);
        case "-":
            return resultadoResta(valor1, valor2);
        case "/":
            return resultadoDivision(valor1, valor2)
        case "x":
            return resultadoMultiplicacion(valor1, valor2)

        default:
            return "";
    }
}
function resultadoSuma(numero1, numero2) {
    return (numero1 + numero2)

}

function resultadoResta(numero1, numero2) {
    return (numero1 - numero2)
}

function resultadoDivision(numero1, numero2) {
    if (numero2 == 0)
        return "operacion invalida"
    return (numero1 / numero2)

}

function resultadoMultiplicacion(numero1, numero2) {
    return (numero1 * numero2)

}


function appendToDisplay(cadena) {
    console.log(cadena)
    const input = document.getElementById("display")
    input.value += cadena
}

function setOperacion(operador) {
    const input = document.getElementById("display")
    input.value += operador
    operacion = operador
}

function deleteLast(){
const input = document.getElementById("display")
input.value = input.value.slice(0, -1);
if (input.value === "") {
        input.value = "0";
    }
}

function setResultado() {
    const input = document.getElementById("display")
    const firstIndex = input.value.indexOf(operacion)
    const valor1 = input.value.split(operacion, 1);
    const valor2 = input.value.substring(firstIndex + 1);
     const resultado = procesarOperacion(
        Number(valor1[0]),
        Number(valor2)
    );

    input.value = resultado;
}


