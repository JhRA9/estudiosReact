// !-------------------------------- REPASAR --------------------------------

// ? POLLING
// * Polling es una técnica para consultar una API repetidamente cada cierto tiempo.
// * Permite obtener datos actualizados de un servidor de forma periódica.
// * Se usa cuando el servidor no puede enviar actualizaciones automáticamente (no hay websockets ni eventos push).
// * Ejemplo típico: consultar cada 5 segundos si hay nuevos mensajes, notificaciones, etc.

// ? CONCEPTO CLAVE
// * Intervalo: Periodo de tiempo entre cada consulta (por ejemplo, 5000 ms = 5 segundos).
// * setInterval: Función de JS que ejecuta código cada X milisegundos.
// * Limpieza: Es importante limpiar el intervalo con clearInterval para evitar fugas de memoria.

// ? IMPLEMENTACIÓN EN REACT
// - Se implementa usando setInterval dentro de useEffect.
// - El intervalo se crea al montar el componente y se limpia al desmontar.
// - El estado se actualiza con los datos nuevos cada vez que se consulta la API.
// * Ejemplo:
// * import { useEffect, useState } from "react";
// * const [datos, setDatos] = useState([]);
// * useEffect(() => {
// *   const id = setInterval(() => {
// *     fetch(url)
// *       .then((res) => res.json())
// *       .then((data) => setDatos(data));
// *   }, 5000); // cada 5 segundos
// *   return () => clearInterval(id);
// * }, []);

// ? USOS COMUNES
// * Actualizar listas, notificaciones, estados de pedidos, mensajes, etc.
// * Útil cuando no se dispone de websockets o eventos push.

// ? DESVENTAJAS
// * Puede generar muchas peticiones y cargar el servidor si el intervalo es muy corto.
// * No es instantáneo: hay un pequeño retraso entre cada consulta.
// * No es eficiente para datos que cambian poco o muy rápido.

// -------------------------------------------------------------------------------------
