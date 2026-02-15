// CONFIGURACIÓN DE LA TIENDA - MODIFICABLE
const configTienda = {
    nombre: "HERBOLARIA LA BENDICIÓN NATURAL",
    direccion: "Av. Siempre Viva 123, Centro",
    telefono: "(55) 1234-5678",
    horario: "Lunes a Viernes 9:00-19:00, Sábados 9:00-14:00",
    mensajePersonalizado: "Su salud es nuestra prioridad"
};

// Función para actualizar configuración
function actualizarConfiguracion(nuevaConfig) {
    Object.assign(configTienda, nuevaConfig);
}