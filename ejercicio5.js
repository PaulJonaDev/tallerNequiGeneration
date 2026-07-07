// Lista de usuarios con sus respectivos movimientos

let usuarios = [
    {
        nombre: "Jonathan Paul",
        movimientos: [300000, -50000, 1800000]
    },
    {
        nombre: "Maria Alejandra",
        movimientos: [3000000, -100000, -25000]
    },
    {
        nombre: "Jadbleydy Camacho",
        movimientos: [15000000, -50000, 50000]
    }
];

// Recorremos  a cada usuario
for (let i = 0; i < usuarios.length; i++) {

    // Recontamos el total para cada usuario
    let totalUsuario = 0;

    // Recorremos ahora los movimientos del usuario actual
    for (let j = 0; j < usuarios[i].movimientos.length; j++) {
        totalUsuario += usuarios[i].movimientos[j];
    }

    // Mostramos el total de platica del usuario
    console.log("Usuario:", usuarios[i].nombre);
    console.log("Total:", totalUsuario);
}