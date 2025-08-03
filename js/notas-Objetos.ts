// !-------------------------------- OBJETOS EN JAVASCRIPT --------------------------------

// ? DEFINICIÓN
// * Un objeto es un conjunto de propiedades, donde cada propiedad tiene una clave y un valor.
// El destructuring extrae los datos del objeto de forma sencilla.
// * Spread Operator '...objeto' copia el contenido del objeto original al actual.
// Object.freeze(objeto): No se puede modificar nada del objeto.
// * Object.seal(objeto): No permite agregar propiedades nuevas pero sí modificar las que tiene.
// Object.assign(obj1, obj2): Une dos objetos.
// * delete objeto.propiedad: Elimina una propiedad del objeto.
// Object.entries(objeto): Convierte el objeto en un array de pares [clave, valor].
// * Object.keys(objeto): Devuelve un array con las claves del objeto.
// Object.values(objeto): Devuelve un array con los valores del objeto.
// * Ejemplo destructuring:
// const { nombre } = objeto;
// * const { nombre: nombreCliente } = cliente; // Renombrar propiedad al extraer
// Ejemplo spread:
// * const nuevoObjeto = { ...objeto };
// Ejemplo delete:
// * delete objeto.precio;
// Ejemplo freeze:
// * Object.freeze(objeto);
// Ejemplo seal:
// * Object.seal(objeto);
// Ejemplo assign:
// * const nuevoObjeto2 = Object.assign(obj1, obj2);
// -------------------------------------------------------------------------------------
