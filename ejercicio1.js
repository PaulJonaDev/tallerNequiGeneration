// los Movimientos del mes

let movimientos = [340000, -70000, 280000, -56000, -350000, 90000];

// Aqui Variables para guardar el total del dinero y la cantidad de retiros
let total = 0;
let cantidadRetiros = 0;

// Recorremos la lista de movimientos
for (let i = 0; i < movimientos.length; i++) {
    total += movimientos[i];

    // Si el movimiento es negativo, contamos un retiro
    if (movimientos[i] < 0) {
        cantidadRetiros++;
    }
}

// Mostramos los resultados del saldo que tienes
console.log("Total de movimientos:", total);
console.log("Cantidad de retiros:", cantidadRetiros);