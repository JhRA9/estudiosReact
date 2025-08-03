// -------------------------------------------------------------------------------------

// !-------------------------------- LOCALSTORAGE EN EL NAVEGADOR --------------------------------

// ? DEFINICIÓN
// * Es una memoria persistente del navegador donde se pueden guardar datos.
// * Memoria persistente: Tipo de almacenamiento que no se borra al recargar o cerrar el navegador.
// * Navegador: Programa que usamos para acceder a páginas web (Chrome, Firefox, etc).

// ? CARACTERÍSTICAS
// - No se borra al recargar la página ni al cerrar el navegador.
// - Solo guarda strings, pero se pueden guardar objetos usando JSON.stringify y JSON.parse.
// - Diferencia con sessionStorage: localStorage es persistente, sessionStorage solo dura mientras la pestaña esté abierta.
// * String: Cadena de texto.
// * Objeto: Estructura que agrupa información en pares clave-valor.

// ? EJEMPLO
// * localStorage.setItem('clave', 'valor'); // Guardar
// * localStorage.getItem('clave'); // Leer
// * localStorage.removeItem('clave'); // Borrar
// * const texto = '["Tomate","Lechuga"]';
// * const array = JSON.parse(texto); // array = ["Tomate", "Lechuga"]
