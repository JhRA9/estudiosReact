// !-------------------------------- REPASAR --------------------------------

// ? INTERVALOS EN REACT
// * Un intervalo permite ejecutar una función cada cierto tiempo (por ejemplo, cada segundo).
// * Se usa para tareas repetitivas como temporizadores, relojes, animaciones, etc.
// * En React, se suele usar dentro de useEffect para controlar su ciclo de vida.
// * setInterval: Función de JS que ejecuta código cada X milisegundos.
// * clearInterval: Detiene el intervalo para que no siga ejecutándose.
// - Es importante limpiar el intervalo para evitar problemas de rendimiento o errores.
// - Se recomienda guardar el id del intervalo en una variable y limpiarlo en el return de useEffect.
// * Ejemplo básico:
// * useEffect(() => {
// *   const id = setInterval(() => {
// *     // código a ejecutar
// *   }, 1000);
// *   return () => clearInterval(id);
// * }, [dependencia]);

// ? TEMPORIZADOR CON INTERVALO
// * Se puede crear un temporizador que aumente cada segundo usando setInterval y useState.
// * Ejemplo:
// * const [tiempo, setTiempo] = useState(0);
// * useEffect(() => {
// *   const id = setInterval(() => {
// *     setTiempo((t) => t + 1);
// *   }, 1000);
// *   return () => clearInterval(id);
// * }, []);

// ? CONTROLAR INICIO Y PARADA
// * Para iniciar o detener el intervalo, se puede usar un estado booleano.
// * Ejemplo:
// * const [activo, setActivo] = useState(false);
// * useEffect(() => {
// *   let id;
// *   if (activo) {
// *     id = setInterval(() => {
// *       setTiempo((t) => t + 1);
// *     }, 1000);
// *   }
// *   return () => clearInterval(id);
// * }, [activo]);
// * // Botón para activar/desactivar:
// * <button onClick={() => setActivo((a) => !a)}>
// *   {activo ? "Parar" : "Activar"}
// * </button>
