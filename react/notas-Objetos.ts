// -------------------------------------------------------------------------------------

// !-------------------------------- OBJETOS EN REACT --------------------------------

// ? DEFINICIÓN
// * Los objetos permiten agrupar información en pares clave-valor.
// Objeto: Estructura que almacena datos relacionados mediante claves y valores.
// * Clave: Nombre de la propiedad dentro del objeto.
// Valor: Dato asociado a la clave.
// * El destructuring extrae los datos del objeto de forma sencilla.
// Spread Operator '...objeto' copia el contenido del objeto original al actual.
// * Object.freeze(objeto): No se puede modificar nada del objeto.
// Object.seal(objeto): No permite agregar propiedades nuevas pero sí modificar las que tiene.
// * Object.assign(obj1, obj2): Une dos objetos.
// delete objeto.propiedad: Elimina una propiedad del objeto.
// * Object.entries(objeto): Convierte el objeto en un array de pares [clave, valor].
// Object.keys(objeto): Devuelve un array con las claves del objeto.
// * Object.values(objeto): Devuelve un array con los valores del objeto.

// ? MÉTODOS ÚTILES
// * Object.entries(objeto): Convierte el objeto en un array de pares [clave, valor].
// - Permite recorrer el objeto fácilmente con .map.
// - Útil para mostrar cada propiedad en una lista.
// * Ejemplo:
// Object.entries(objeto).map(([clave, valor]) => <li>{clave}: {valor}</li>)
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
