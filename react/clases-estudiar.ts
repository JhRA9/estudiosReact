// !-------------------------------- REPASAR --------------------------------

// ? COMPONENTES
// * Un componente es una función que retorna código JSX (HTML + JS) y se utiliza para crear partes reutilizables de la interfaz.
// * Pieza de código que representa una parte visual o funcional de la aplicación.
// * JSX: Permite escribir código similar a HTML dentro de JS.
// * Renderizar: Dibujar el componente en la página web.
// * Fragment: Agrupa elementos sin crear nodos extra en el DOM.
// - Los componentes empiezan con mayúscula y se escriben como funciones que retornan JSX.
// - Reglas: Toda etiqueta debe cerrarse, cada componente debe tener un return y solo se puede retornar un elemento (usar <>, Fragment o div).
// * Ejemplo:
// * function App() {
// *   return (
// *     <div>Hola Mundo</div>
// *   )
// * }

// ? HOOKS
// * Permiten usar funcionalidades especiales en los componentes, como manejar estado o efectos secundarios.
// * Hook: Función especial de React para usar estado y ciclo de vida en componentes funcionales.

// ? useState
// * Permite manejar el estado del componente.
// * Estado: Información actual que maneja un componente y puede cambiar con el tiempo.
// - Se define con array destructuring: const [estado, setEstado] = useState(valorInicial);
// - Guarda y maneja la información de un elemento o componente, permitiendo modificarlo después.
// * Ejemplo:
// * import { useState } from "react";
// * const [customer, setCustomer] = useState({});

// ? useEffect
// * Permite ejecutar código cuando el componente está listo o cuando cambian dependencias.
// * Callback: Función que se pasa como argumento a otra función.
// - Se usa para hacer consultas a APIs o escuchar cambios en variables.
// - Se define: useEffect(() => { /* código */ }, [dependencias]);
// - Si el arreglo de dependencias está vacío, se ejecuta solo una vez.
// * Ejemplo:
// * import { useEffect } from "react";
// * useEffect(() => {
// *   // código
// * }, []);

// ? PROPS
// * Permiten pasar información de un componente padre a uno hijo, como atributos.
// * Prop: Propiedad que se le asigna a un componente hijo desde el padre.
// * Componente padre: Componente que contiene a otro (hijo) y le pasa información.
// * Componente hijo: Componente que recibe información del padre.
// * Atributo: Característica o propiedad que se le asigna a un elemento o componente.
// - Se usan para compartir datos y funciones entre componentes.
// - Se pasan como atributos en el componente hijo.
// - Permiten reutilizar componentes con diferentes datos.
// * Ejemplo:
// * <Header nombreProp={datos} />

// ? BASE DE DATOS Y ITERACIÓN
// * Llamar la base de datos para obtener información y crear componentes por cada iteración.
// * Iteración: Repetir una acción varias veces, por ejemplo, recorrer un array.
// * Base de datos: Lugar donde se guarda información para consultar y mostrar en la app.
// - Se utiliza para mostrar listas de elementos dinámicamente.
// * Ejemplo:
// * datos.map(item => <Componente key={item.id} {...item} />)
// -------------------------------------------------------------------------------------
