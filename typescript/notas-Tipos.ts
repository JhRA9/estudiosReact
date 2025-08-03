// !-------------------------------- TYPES Y MAPPED TYPES EN TYPESCRIPT --------------------------------

// ? TYPE
// * Es igual a una interfaz pero no puede contener métodos.
// Ejemplo:
// * type Parcial<T> = { [K in keyof T]?: T[K]; };
// keyof T: Obtiene todas las propiedades del tipo T.
// * [K in keyof T]: Recorre cada propiedad una por una.
// T[K]: Mantiene el tipo original de cada propiedad.
// * Resultado: Un tipo igual al original pero con todas las propiedades opcionales.
// Mapped type: Es un tipo que recorre las propiedades de otro tipo.
// -------------------------------------------------------------------------------------
