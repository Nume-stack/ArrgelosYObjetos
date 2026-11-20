const ropa = [
    {
        nombre: "Camiseta básica",
        categoria: "Camisetas",
        talla: "M",
        precio: 45000,
        stock: 12
    },
    {
        nombre: "Jean clásico",
        categoria: "Pantalones",
        talla: "L",
        precio: 95000,
        stock: 8
    },
    {
        nombre: "Chaqueta deportiva",
        categoria: "Chaquetas",
        talla: "S",
        precio: 160000,
        stock: 4
    },
    {
        nombre: "Camiseta estampada",
        categoria: "Camisetas",
        talla: "L",
        precio: 60000,
        stock: 0
    },
    {
        nombre: "Pantaloneta",
        categoria: "Pantalones",
        talla: "M",
        precio: 55000,
        stock: 15
    },
    {
        nombre: "Chaqueta impermeable",
        categoria: "Chaquetas",
        talla: "M",
        precio: 210000,
        stock: 3
    },
    {
        nombre: "Camiseta deportiva",
        categoria: "Camisetas",
        talla: "S",
        precio: 70000,
        stock: 6
    },
    {
        nombre: "Jogger",
        categoria: "Pantalones",
        talla: "L",
        precio: 85000,
        stock: 10
    }
];




// 1. Recorrer el arreglo e imprimir el nombre de todas las prendas.
for (const prenda of ropa){
    console.log(prenda.nombre);
}


// 2. Mostrar el nombre y el precio de cada prenda.

// 3. Utilizar un ciclo for tradicional para mostrar el nombre
//    de cada prenda junto con su posición en el arreglo.

for (let i = 0; i < ropa.length;i++){
    console.log("Nombre de la prenda: " + ropa[i].nombre + " posicion en el arreglo: " + i);
}

// 4. Utilizar for...in para recorrer el primer objeto del arreglo
//    e imprimir cada una de sus propiedades y sus respectivos valores.

//--------------------------------------------
// 5. Mostrar únicamente las prendas que tengan stock disponible.

// 6. Mostrar las prendas cuyo precio sea superior a $80.000.

// 7. Contar cuántas prendas pertenecen a la categoría "Camisetas".

// 8. Mostrar las prendas que sean de talla "M".
//----------------------------------------------------------
// 9. Calcular el valor total del inventario.
//    Para ello, multiplicar el precio de cada prenda por su stock
//    y acumular los resultados.

// 10. Calcular cuántas unidades hay disponibles en total,
//     sumando el stock de todas las prendas.

// 11. Calcular el precio promedio de todas las prendas.

// 12. Contar cuántas prendas tienen stock igual a cero.
//--------------------------------------------------------
// 13. Crear un nuevo arreglo que contenga únicamente los nombres
//     de las prendas que tengan stock disponible.

// 14. Crear un nuevo arreglo que contenga únicamente las prendas
//     cuyo precio sea superior a $80.000.

// 15. Crear un nuevo arreglo de objetos que contenga solamente
//     las propiedades nombre y precio de cada prenda.
//-------------------------------------------------------------
// 16. Encontrar la prenda más costosa y mostrar su nombre y precio.

// 17. Encontrar la prenda con mayor cantidad de stock.

// 18. Calcular cuánto dinero representa el inventario
//     de la categoría "Camisetas".

// 19. Mostrar las prendas de talla "M" cuyo precio sea inferior
//     a $100.000.

// 20. Crear un objeto que agrupe la cantidad de prendas
//     por categoría.
//
//     Resultado esperado:
//
//     {
//         Camisetas: 3,
//         Pantalones: 3,
//         Chaquetas: 2
//     }


