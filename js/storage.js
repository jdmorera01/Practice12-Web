// Historial de visitas: lectura y escritura en el navegador.
const CLAVE_VISITAS = 'trueno.visitas.v1';

// Si el historial no existe o no se puede leer, el pasaporte empieza vacío.
function leerVisitas() {
    try {
        const datos = JSON.parse(localStorage.getItem(CLAVE_VISITAS));
        return Array.isArray(datos)
            ? datos.filter((v) => v && typeof v.id === 'string' && Number.isInteger(v.nota))
            : [];
    } catch {
        return [];
    }
}

function guardarVisitas(visitas) {
    try {
        localStorage.setItem(CLAVE_VISITAS, JSON.stringify(visitas));
        return true;
    } catch {
        return false;
    }
}
