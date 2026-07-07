// Importamos el prompt
const prompt = require("prompt-sync")();

let opcion;

// Aqui Mostramos el menú hasta que el usuario decida salir
do {
    console.log("\n=== MENÚ NEQUI ===");
    console.log("1. Ver saldo");
    console.log("2. Enviar dinero");
    console.log("3. Recargar");
    console.log("4. Salir");

    opcion = prompt("Selecciona una opción: ");

    if (opcion === "1") {
        console.log("Consultando tu saldo...");
    }

    if (opcion === "2") {
        console.log("Enviando dinero...");
    }

    if (opcion === "3") {
        console.log("Recargando saldo a tu cuenta...");
    }

    if (opcion === "4") {
        console.log("Saliendo de la aplicación...Adiós!");
    }

} while (opcion !== "4");