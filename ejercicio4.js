// Lista de movimientos del usuario

let movimientos = [
    { tipo: "ingreso", valor: 250000 },
    { tipo: "retiro", valor: -50000 },
    { tipo: "ingreso", valor: 0 },
    { tipo: "comercio", valor: -35000 },
    { tipo: "retiro", valor: 0 },
    { tipo: "ingreso", valor: 90000 }
];

// Recorremos la lista de movimientos

for (let i = 0; i < movimientos.length; i++) {

    // Si el movimiento vale 0, lo ignoramos x completo!!!
    if (movimientos[i].valor === 0) {
        continue;
    }

    // Si encontramos un pago a comercio, lo mostramos aqui en la posición y detenemos el recorrido
    
    if (movimientos[i].tipo === "comercio") {
        console.log("Pago a comercio encontrado en la posición:", i);
        break;
    }
}