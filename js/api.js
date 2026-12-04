// Devuelve los nombres de los compas. La aplicación gestiona el aviso si falla la petición.
async function obtenerCompas() {
    const respuesta = await fetch('https://jsonplaceholder.typicode.com/users', {
        signal: AbortSignal.timeout(10000)
    });
    if (!respuesta.ok) throw new Error('No se pudieron cargar los compas');
    const usuarios = await respuesta.json();
    return usuarios.map((usuario) => usuario.name);
}
