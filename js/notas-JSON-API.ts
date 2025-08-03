// !-------------------------------- JSON Y API EN JAVASCRIPT --------------------------------

// ? JSON
// * "JavaScript Object Notation". Es un formato de texto ligero para intercambiar datos.
// Se parece a los objetos de JS, pero es solo texto.
// * Muy usado para enviar y recibir datos en APIs web.
// Ejemplo de JSON:
// * {
//   "nombre": "Jhon",
//   "edad": 21
// }
//
// ? API
// * Es una "puerta" para que dos programas se comuniquen y compartan datos.
// fetch: Es una función de JS para pedir datos a un API web (hace solicitudes HTTP).
// * Promise: Representa un valor que estará disponible en el futuro (cuando termine una petición).
// Ejemplo:
// * fetch("https://jsonplaceholder.typicode.com/comments")
//   .then(respuesta => respuesta.json())
//   .then(datos => console.log(datos))
//   .catch(error => console.log(error));
// performance.now(): Medimos el tiempo en que tarda hacer toda la ejecución de la API.
// * endpoint: Es la url de la API.
// -------------------------------------------------------------------------------------
