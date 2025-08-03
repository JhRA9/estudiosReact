// -------------------------------------------------------------------------------------
// !-------------------------------- HOOKS EN REACT --------------------------------

// ? DEFINICIÓN
// * Los hooks permiten usar funcionalidades especiales en los componentes, como manejar estado o efectos secundarios.
// * Hook: Función especial de React que permite usar estado y ciclo de vida en componentes funcionales.

// ? TIPOS DE HOOKS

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

// ? Otros conceptos
// * Statement: Instrucción para hacer algo, como crear variables o condicionales.
// * Expression: Algo que produce un valor, como ternarios o métodos de array.
