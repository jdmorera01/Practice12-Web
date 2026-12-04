// ===== 1. Referencias y creación de elementos =====
const porId = (id) => document.getElementById(id);

function elemento(tipo, texto) {
    const nodo = document.createElement(tipo);
    nodo.textContent = texto;
    return nodo;
}

// ===== 2. Mensajes y opciones del formulario =====
function mostrarError(campo, mensaje) {
    porId(campo + '-error').textContent = mensaje;
    porId(campo).setAttribute('aria-invalid', String(Boolean(mensaje)));
}

function listarCompas(nombres, aviso = '') {
    const selector = porId('compa');
    selector.replaceChildren(...['Fui solo', ...nombres].map((nombre) => new Option(nombre, nombre)));
    selector.disabled = false;
    porId('aviso').textContent = aviso;
}

// ===== 3. Tarjetas y resumen =====
function tarjeta(visita) {
    const ficha = document.createElement('article');
    ficha.dataset.id = visita.id;
    ficha.classList.toggle('favorita', visita.favorita);
    ficha.append(
        elemento('small', visita.provincia + ' · ' + visita.fecha),
        elemento('h3', visita.soda),
        elemento('p', visita.plato),
        elemento('strong', '★ ' + visita.nota + ' / 5'),
        elemento('p', 'Compa: ' + visita.compa),
        elemento('p', visita.volver ? 'Sí volvería' : 'No volvería')
    );
    const favorita = elemento('button', 'Favorita');
    favorita.dataset.accion = 'favorita';
    favorita.setAttribute('aria-pressed', String(visita.favorita));
    const borrar = elemento('button', 'Borrar');
    borrar.dataset.accion = 'borrar';
    ficha.append(favorita, borrar);
    return ficha;
}

// El resumen usa todas las visitas; el filtro solo cambia las tarjetas visibles.
function pintar(visitas, provincias, filtro) {
    const selladas = new Set(visitas.map((v) => v.provincia));
    porId('total').textContent = visitas.length;
    const promedio = visitas.reduce((suma, v) => suma + v.nota, 0) / (visitas.length || 1);
    porId('media').textContent = promedio.toFixed(1).replace('.', ',');
    porId('cantidad').textContent = selladas.size + ' de 7';
    const faltan = 7 - selladas.size;
    porId('avance').textContent =
        faltan === 0
            ? '¡Pasaporte completo, Trueno!'
            : faltan === 1
              ? 'Falta una provincia por sellar.'
              : 'Faltan ' + faltan + ' provincias por sellar.';
    porId('sellos').replaceChildren(
        ...provincias.map((nombre) => elemento('span', (selladas.has(nombre) ? '✓ ' : '○ ') + nombre))
    );
    const visibles = visitas.filter((v) => !filtro || v.provincia === filtro);
    const contenedor = porId('tarjetas');
    contenedor.replaceChildren();

    if (visibles.length === 0) {
        const mensaje = filtro
            ? 'No hay visitas en esta provincia.'
            : 'Su primera soda empieza aquí. Registre una visita para sellar su pasaporte.';
        contenedor.append(elemento('p', mensaje));
        return;
    }

    visibles.forEach((visita) => {
        contenedor.append(tarjeta(visita));
    });
}
