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




/* // 1. Recorrer el arreglo e imprimir el nombre de todas las prendas.

for (const prendas of ropa) {
    console.log(prendas.nombre);
}
 */

/* // 2. Mostrar el nombre y el precio de cada prenda.
for(const prendas of ropa){
    console.log("nombre:" + prendas.nombre + " precio: " + prendas.precio);
}
 */

/* // 3. Utilizar un ciclo for tradicional para mostrar el nombre
//    de cada prenda junto con su posición en el arreglo.

for (let i = 0; i <ropa.length; i++){
    console.log ("nombre:" + ropa[i].nombre+ "  posición:  " + i);
} */


// 4. Utilizar for...in para recorrer el primer objeto del arreglo
//    e imprimir cada una de sus propiedades y sus respectivos valores.

/* for (const registro in ropa[0]) {
    console.log (registro + ":"+ ropa[0][registro]);
} */
//--------------------------------------------
// 5. Mostrar únicamente las prendas que tengan stock disponible.

/* for (const prendas of ropa) {
    if (prendas.stock > 0) {
        console.log(prendas.nombre);
    }
} */

// 6. Mostrar las prendas cuyo precio sea superior a $80.000.
 
/* for (const prendas of ropa) {
    if (prendas.precio > 80000) {
        console.log(prendas.nombre);
    }
} */

// 7. Contar cuántas prendas pertenecen a la categoría "Camisetas".
/* for (const prendas of ropa) {
    if (prendas.categoria === "Camisetas") {
        console.log(prendas.nombre);
    }
} */
// 8. Mostrar las prendas que sean de talla "M".
/* for (const prendas of ropa) {
    if (prendas.talla === "M") {
        console.log(prendas.nombre);
    }
} */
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


//21. Mostrar las prendas cuyo precio esté entre $50.000 y $100.000.

//22. Mostrar las prendas que tengan stock superior a 5 unidades y precio inferior a $100.000.

//23. Mostrar las prendas que no tengan stock disponible.

//24. Mostrar las prendas que sean de categoría "Chaquetas" o "Pantalones".

//25. Mostrar las prendas que tengan talla "M" y stock superior a 5.

//26. Mostrar el nombre de las prendas y clasificarlas según su stock:
//- Stock igual a 0: "Agotado".
//- Stock entre 1 y 5: "Stock bajo".
//- Stock superior a 5: "Disponible".
//27. Mostrar las prendas cuyo precio sea superior al promedio de todos los precios.

//28. Mostrar las prendas que tengan un precio superior a $80.000 o stock inferior a 5.

//29. Contar cuántas prendas tienen un precio superior a $100.000.

//30. Calcular cuánto dinero representan todas las prendas que tienen stock disponible.

//31. Calcular el valor total del inventario, pero únicamente de la categoría "Pantalones".

//32. Calcular cuántas unidades hay disponibles de cada talla.

//33. Mostrar las prendas que tengan un precio inferior a $60.000 y sean de talla "S".

//34. Mostrar las prendas que tengan un precio superior a $150.000 y sean de categoría "Chaquetas".

//35. Crear un nuevo arreglo que contenga únicamente los nombres de las prendas que tengan stock igual a cero.

//36. Crear un nuevo arreglo que contenga únicamente las prendas cuyo precio sea inferior a $70.000 y sean de talla "M".

//37. Crear un nuevo arreglo de objetos que contenga solamente las propiedades nombre, precio y stock de cada prenda.   

//38. Encontrar la prenda más económica y mostrar su nombre y precio.

//39. Encontrar la prenda con menor cantidad de stock.

//40. Calcular cuánto dinero representa el inventario de la categoría "Camisetas" y mostrar el resultado.

//41. Mostrar las prendas de talla "L" cuyo precio sea superior a $90.000.

//42. Crear un objeto que agrupe la cantidad de prendas por talla.

//    