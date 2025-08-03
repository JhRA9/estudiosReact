// -------------------------------------------------------------------------------------
// !-------------------------------- FUNCIONES EN REACT --------------------------------

// ? DEFINICIÓN
// * Las funciones permiten realizar operaciones y manipular datos dentro de los componentes.
// * Función: Bloque de código que realiza una tarea específica y puede recibir parámetros.

// ? TIPOS DE FUNCIONES

// ? findIndex
// * Busca en un array el primer elemento que cumpla una condición y devuelve su posición (índice). Si no lo encuentra, devuelve -1.
// - Recorre el array desde el inicio.
// - Solo devuelve el índice del primer elemento que cumple la condición.
// - Si no encuentra ninguno, retorna -1.
// * Ejemplo:
// * const array = [{nombre: "Carro"}, {nombre: "Moto"}];
// * const idx = array.findIndex(obj => obj.nombre === "Moto"); // idx = 1
