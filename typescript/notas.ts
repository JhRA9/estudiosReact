// ! ------------------------------APRENDIZAJE GENERAL------------------------------

// Los nuevos conceptos son: Genericos, Extends, Modulos, DOM, React, Angular, Type, Decoradores

// Un DOM es la estrucutra de la pagina web que se puede modificar mientras el usuario la esta visualizando.

// Defer es que se llama el script despues de que se cargue la pagina

// un '=' es para asignar

// Si se crea una clase, se hace en archivos separados

// dos '==' es para comparar si lo de la derecha tiene el mismo valor que el de la izquierda:
// 5 == "5" true (porque convierte el string a número)

// Comparacion estricta, si tiene 3 '===' compara tanto el valor como el tipo
// 5 === "5"  false (porque uno es número y el otro string)
// 5 === 5    true

// Tuplas, basicamente dos valores juntos en una estructura tipo array.

// ! ------------------------------APRENDIZAJE FUNCIONES----------------------------

// Las funciones se debe especificar que debe devolver, ejemplo: un string, number void, etc
// Los valores que retorne la funcion no se guardan por fuera de la funcion, por ende se debe guardar en una variable y luego enviar el argumento.
// Los parametros (Los que se definen en la funcion) no importa ponerles otro nombre, me refiero a que no importa mandarles un nombre diferente desde el console.log a la funcion.
// Los argumentos son los que se le pasan a la funcion por medi ode console.log.
// Si utilizo una interfaz para una funcion, tambien debo devolver uan interfaz
// * -------------------------------TIPOS DE FUNCIONES------------------------------
// ----------------------------------
// ? forEach()
// Recorre un arreglo pero sin devolver un arreglo, simplemente hace que se ejecute una funcion para cada elemento del arreglo

// let numeros = [1, 2, 3];
// numeros.forEach((num) => {
//   console.log(num * 2);
// });

// ----------------------------------
// ? filter()
// recorre un arreglo y crea otro arreglo pero solo con los datos filtrados.
// let resultadoArraymodificado = array.filter(elemento => elemento > 5);
// ----------------------------------
// ? Map
// recorre un arreglo y devuelve un arreglo modificado
// Ejemplo de como utilizar map:

// let nuevoArray = array.map((elemento, indice, arrayOriginal) => {
//      Aquí va la lógica para modificar el elemento
//   return elementoModificado;
// });

// elemento: el valor actual del arreglo.
// indice (opcional): la posición del elemento.
// arrayOriginal (opcional): el arreglo completo.
// ----------------------------------
// ? Reduce()
// recorre un arreglo y combina todos sus elementos, en un solo valor. La primera variable, es el acomulador (la cual empieza en 0) y la segunda la variable es la que esta reccoriendo el array. Cuando recorre almacena, y la tercera variable es el valor del acomulador
// let suma = array.reduce((acum, elemento) => acum + elemento, 0);
// ----------------------------------
// ? Math.max()
// recibe un array o lista de numeros y devuelve el numero mas alto
// ----------------------------------
// NOTA: para retornar dos valores se hace de la forma
// let suma: Sumar = (a: number, b: number): number => {
//   return a + b;
// };
// ----------------------------------
// NOTA: tener cuidado con la compilacio, todas las variables deben ser unicas para que no de problemas
// ----------------------------------
//   el ?: significa que es opcional
// ----------------------------------
// interface Persona2 {
//   readonly nombre: string;
//   readonly edad: number;
//   readonly esDesarrollador: boolean;
// }
// Basicamente una vez que se ejecute, ya no se puede actualizar los datos de la persona2
// La forma de extender una interface es:
// interface Empleado extends Persona2 {
//   readonly puesto: string;
// }
// * -------------------------------METODO Y FUNCION------------------------------
// La diferencia entre metodo y funcion es que una funcion puede llamarse desde cualquier parte, en cambio el metodo es una funcion pero dentro de una clase o objeto

// * -------------------------------AGREGAR Y QUITAR------------------------------
// para aregar un elemento a la lista se debe utilizar nombreLista.push(variableAgregar)
// para QUITAR EL ULTIMO ELEMENTO de la lista se debe utilizar nombreLista.pop

// ! ------------------------------APRENDIZAJE CLASES------------------------------
// Principal diferencia, la interfaz no tiene logica y la clase si tiene logica.
// * -------------------------------CONSTRUCTOR------------------------------
//   La funcion del constructor, es recibir los datos ingresados y guardarlos dentro de las propiedades del objeto.
//   Con respecto a las variables que tiene el constructor, no importa el nombre, solo importa los valores que le llegaran para que luego los asigne.
// La clase utiliza un constructor para que le lleguen los datos, asi luego puede guardarlo en las propiedades
// En cambio con la interfaz se pasan directamente (es mas facil pasar los valores por la clase)
// TS y JS ya saben que todo lo que esta dentro de la clase es un metodo, por eso no importa no ponerle el function
// -----------------------------------------------------------------------
// La forma de importar y exportar unac clase de ts es
// export class Persona {}
// import { nombre de la clase } from "ruta del archivo donde esta la clase ./";

// * -------------------------------PROYECTED------------------------------
// Dentro de la clase se puede utilizar la propiedad pero por fuera de la clase no. Ejemplo:
// let persona1 = new Persona("Jhon", 21, true);
// console.log(persona1.nombre); ✅ Sí puedes (public)
// console.log(persona1.edad); ❌ No puedes (protected)
// -----------------------------------------------------------------------
// saludar(): string {
//   return `Hola, mi nombre es ${this.nombre} y tengo ${this.edad} años`;
// }
// Como saludar es un metodo dentro de la clase, pues si puede utilizar edad
// -----------------------------------------------------------------------
// * -------------------------------PRIVATE------------------------------
// Basicamente nadie, aparte de la propia clase, puede utilizar las propiedades de la clase
// * -------------------------------HEREDAR------------------------------
// Para el constructor de la clase hija se debe hacer lo siguiente:
// 1) Pasarle los parametros que originalmente eran del padre (osea deben estar tanto los parametros del padre como del hijo, un parametro es el valor que le llega a la funcion).
// 2) Debe llamarse la funcion super() y pasarle los parametros, nuevamente, del padre
// 3) Por ultimo se le asigna la propiedad al parametro
// -----------------------------------------------------------------------
// Puedo retornar un metodo y conectarle adicionalmente la informacion de la clase extendida
// -----------------------------------------------------------------------
// Cuando uso `extends` (heredo de una clase):
// - Heredo propiedades, métodos y el constructor de la clase padre.
// - Solo agrego o sobreescribo lo que yo necesite.
// -----------------------------------------------------------------------
// Cuando uso `implements` (implemento una interfaz):
// - La interfaz me exige ciertas propiedades y métodos.
// - Yo los declaro y defino en mi clase.
// - No heredo nada; solo hago que todas las propiedades de la interfaz esten presentes.
// -----------------------------------------------------------------------
// Si yo creo una variable pero le asigno el tipo de una clase, lo que hara es pedirle las propiedades de la clase pero no se podra acceder a los metodos de dicha clase. Independienteme tengo que pasarle la clase si quiero crear una arreglo de tipo Libro. Entonecs en este caso no funciona de la siguiente manera:
// let arrayLibros: Libro[] = [{titulo:'Ls ojos de mi princesa',autor:'Carlos Algo xd', anio:2020,prestado: false}]
// Si yo creo una variable pero le asigno el tipo de una clase, lo que hara es pedirle las propiedades de la clase pero no se podra acceder a los metodos de dicha clase.
// -----------------------------------------------------------------------
// Esta funcion es especial por que lo que hace es que recibe un parametro de tipo 't' y este debe tener la propiedad length, y luego retorna un valor numerico.

// function obtenerLongitud<T extends { length: number }>(obj: T): number
// -----------------------------------------------------------------------
// * DIFERENCIA ENTRE EXTENDER Y IMPLEMENTAR
// ? EXTENDER
// Basicamente hereda de la clase padre, hereda tanto las propiedades como sus metodos y podra modificarlos en cualquier momento
// ? IMPLEMENTAR
// Se utiliza para cumplir con la estructura de la interfaz o de la clase abstracta
// Osea toca volver a definir las propiedades
// -----------------------------------------------------------------------
// ? UTILIZAR UNA LISTA SIN CREAR
// basicamente se toma la propiedad de la lista, se le pone la funcion push y luego pasarle el objeto que se quiere itroducir:

// class Tienda {
//   private listaProductos: Producto[]=[]
//   public agregarProducto(producto: Producto):Producto[] {
//     this.listaProductos.push(producto)
//   }
// }

// -----------------------------------------------------------------------
// '...' sirve para copiar todas las propiedades del objeto

// ! ----------------------------------- DOM -----------------------------------

// document.querySelector = Lo que hace es sacar el valor de h1 del html
// h1?.textContent = lo que hace es: primero decirle que puede que puede que este vacio, segundo que solo me traiga el contenido de la etiqueta
// HTMLHeadingElement = representa los elementos de tipo titulo, osea buscara un h1
// ----------------------------------------------------------
// NOTA: Recordar los identificadores de los CSS:
// Clase: Es con un '.'
// ID: Es con un '#'
// ----------------------------------------------------------
// HTMLInputElement = Representa los inputs, estoy diciendo que la variable es de tipo input
// ----------------------------------------------------------
// Para compilar continuamente se utiliza 'tsc /el nombre del archivo main/ --watch'
// ! ------------------------------TYPES------------------------------
// Type = Es lo mismo que una interfaz solo que este no puede contener metodos
// -------------------------------
// type Parcial<T> = {
//   [K in keyof T]?: T[K];
// };
// -------------------------------
// keyof T = obtiene todas las propiedades del parametro que le pasaron
// [K in keyof T] = recorre cada propiedad una por una de la variable T
// T[K] = mantiene el tipo original de cada propiedad
// Resultado: un tipo igual al original pero con todas las propiedades opcionales
// -------------------------------
// Mapped type = es un tipo que recorre las propiedades de otro tipo
