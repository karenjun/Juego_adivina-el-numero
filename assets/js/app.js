
// ===============================
// *  JUEGO: ADIVINA EL NÚMERO
// ===============================


// * MENSAJE INICIAL DE BIENVENIDA

// Se muestra en pantalla y también en alerta
document.getElementById("historial").innerHTML = "Bienvenido al juego de adivina el número!";
window.alert("Bienvenido al juego de adivina el número!");


 
//  ↓  Aqui defini que mi numero fuera un numero aleatorio entre 1 y 10, en Math.random() * 10 me da un numero entre 0 y 9, y al sumarle 1 me da un numero entre 1 y 10, y con Math.floor() redondeo el numero hacia abajo para que sea un numero entero.

// * GENERAMOS UN NUM ALEATORIO ENTRE 1 Y 10
//  ↓  Número aleatorio → uso correcto de Math.random() y Math.floor() para obtener un número entre 1 y 10.
const numAzar = Math.floor(Math.random() * 10) + 1



// * LISTA PARA GGUARDAR LOS INTENTOS DEL USUARIO
// let lista = [] →  guarda los números ya usados.
let lista = [];



// ===============================
// * CICLO PRINCIPAL DE INTENTOS
// ===============================

// Ciclo principal → for controla los 3 intentos, while asegura que el número ingresado sea válido.
for (let i = 0; i < 3; i++) {
    let verificador = 0;

    // Mientras el número no sea válido, seguimos pidiendo
    while (verificador == 0) {
        let contador = i + 1;
        let num = parseInt(prompt("Ingrese un número " + contador + ":"));

        // Validación de rango
        if (isNaN(num) || num < 1 || num > 10) {
            window.alert("Número inválido, por favor ingrese un número entre 1 y 10");
        }
        
        // Validaciones en if → rango (1–10), validación de repetidos en else if (función revisarLista).

        // Validación de repetidos
        else if (!revisarLista(lista, num)) {           
        // revisarLista devuelve false si el número ya fue usado
        // entonces mostramos alerta y pedimos otro
        }

         // Si pasa validaciones, revisamos si acertó
         else {
            if (num === numAzar) {
                window.alert("👉 ¡Has acertado!");
                // CUANDO GANA ---------------------
                document.getElementById("historial").innerHTML = "🎉 GANASTE!";
                document.getElementById("historial").className = "ganaste";
                i = 3; // fuerza salida del ciclo for
                verificador = 1;
            } else {
                window.alert("No has acertado.");
                // Mostrar historial de intentos en pantalla
                document.getElementById("historial").innerHTML = "Intentos: " + lista.join(", ");

                // CUANDO PIERDE ----------------------
                // Condición final: si es el último intento (i == 2)
                if (i == 2) {
                    document.getElementById("historial").innerHTML = "❌ Se acabaron los intentos <br>El número era: " + numAzar;
                    document.getElementById("historial").className = "perdiste";
                }
                verificador = 1;
            }
        }
    }
}

//Condición final → cuando i == 2 significa que estamos en el tercer intento. Si falla, mostramos mensaje de fin de juego y el número secreto.

//Porque usamos if (i == 2) .
//Por qué: Necesitamos controlar el flujo del juego. El usuario tiene exactamente 3 intentos, ni más ni menos. Si no acierta en esos 3, el juego debe terminar y mostrar el número secreto.
// ¿Cómo?: Usamos la variable i del for para saber en qué intento estamos. Cuando i == 2 significa que estamos en el tercer intento (porque empieza en 0). En ese caso, mostramos el mensaje de fin de juego y rompemos el ciclo.



// ===============================
// FUNCIÓN PARA REVISAR REPETIDOS
// ===============================

//En caso que el número ingresado cumpla las condiciones, se procede a revisar que no haya sido previamente seleccionado por el usuario. Para estose diseñará una función específica.

function revisarLista(lista, numero) {
    if (lista.includes(numero)) {
        window.alert("Ya has elegido este número.");
        return false;
    } else {
        lista.push(numero);
        return true;
    }
}


//Por último, y luego de haber revisado que no haya repitencia de números por parte del usuario, se verificará coincidencia con el valor seleccionado automáticamente por el programa. En caso que haya acertado, se genera una alerta que lo indica, y viceversa.



//HISTORIAL → se actualiza en el HTML dentro de un <div id="historial">.
