/*
    Pasos de la lógica:
    1. Recuperar las visitas guardadas al abrir el pasaporte.
    2. Validar los campos antes de agregar una visita al arreglo.
    3. Guardar los cambios y volver a dibujar las tarjetas y el resumen.
    4. Al filtrar, cambiar solo la vista, sin modificar el historial.
*/

// ===== 1. Estado y referencias al formulario =====
const formulario = porId('registro');
// La primera opción es una instrucción vacía; las demás sirven para validar y contar los sellos.
const provincias = Array.from(porId('provincia').options)
    .slice(1)
    .map((opcion) => opcion.value);
let visitas = leerVisitas();

// ===== 2. Validación con la fecha local =====
// El campo de fecha usa AAAA-MM-DD. Con el mismo formato y la fecha local, podemos comparar sin convertir a UTC.
function hoy() {
    const fecha = new Date();
    return [
        fecha.getFullYear(),
        String(fecha.getMonth() + 1).padStart(2, '0'),
        String(fecha.getDate()).padStart(2, '0')
    ].join('-');
}

const camposValidados = ['soda', 'provincia', 'plato', 'nota', 'fecha'];

function validar(nombre) {
    const valor = porId(nombre).value.trim();
    let mensaje = '';

    if (nombre === 'soda' && (valor.length < 3 || valor.length > 40)) {
        mensaje = 'Escriba entre 3 y 40 caracteres.';
    }
    if (nombre === 'provincia' && !provincias.includes(valor)) {
        mensaje = 'Elija una provincia.';
    }
    if (nombre === 'plato' && valor.length < 3) {
        mensaje = 'Escriba al menos 3 caracteres.';
    }
    if (nombre === 'nota') {
        const nota = Number(valor);

        if (!Number.isInteger(nota) || nota < 1 || nota > 5) {
            mensaje = 'Elija un entero de 1 a 5.';
        }
    }
    if (nombre === 'fecha' && (!valor || valor > hoy())) {
        mensaje = 'Elija la fecha de hoy o una anterior.';
    }
    mostrarError(nombre, mensaje);
    return mensaje === '';
}

// ===== 3. Actualización del pasaporte =====
// Filtrar solo cambia lo que se ve. Guardamos el historial únicamente cuando una visita cambia.
function refrescar() {
    pintar(visitas, provincias, porId('filtro').value);
}

function actualizar() {
    porId('guardado').textContent = guardarVisitas(visitas)
        ? ''
        : 'El navegador no pudo guardar los cambios para la próxima sesión.';
    refrescar();
}

// ===== 4. Eventos del formulario y de las tarjetas =====
formulario.addEventListener('input', (evento) => {
    const nombre = evento.target.name;
    if (camposValidados.includes(nombre) && porId(nombre + '-error').textContent) {
        validar(nombre);
    }
});

formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    // Revisamos todos los campos antes de detener el envío: así se ven todos los mensajes y el foco va al primer error.
    const errores = [];

    for (const nombre of camposValidados) {
        if (!validar(nombre)) {
            errores.push(nombre);
        }
    }
    if (errores.length) {
        porId(errores[0]).focus();
        return;
    }

    const datos = new FormData(formulario);
    visitas.unshift({
        id: crypto.randomUUID(),
        soda: datos.get('soda').trim(),
        provincia: datos.get('provincia'),
        plato: datos.get('plato').trim(),
        nota: Number(datos.get('nota')),
        fecha: datos.get('fecha'),
        compa: datos.get('compa') || 'Fui solo',
        volver: datos.has('volver'),
        favorita: false
    });
    formulario.reset();
    actualizar();
});

porId('tarjetas').addEventListener('click', (evento) => {
    // Las tarjetas se reconstruyen al pintar. El contenedor permanece y reconoce el botón pulsado por su data-accion.
    const boton = evento.target.closest('button[data-accion]');
    if (!boton) {
        return;
    }
    const visita = visitas.find((v) => v.id === boton.closest('article').dataset.id);
    if (boton.dataset.accion === 'favorita') {
        visita.favorita = !visita.favorita;
    } else {
        const confirmarBorrado = confirm('¿Borrar la visita a ' + visita.soda + '?');
        if (!confirmarBorrado) {
            return;
        }
        visitas = visitas.filter((v) => v !== visita);
    }

    actualizar();
});


porId('filtro').addEventListener('change', refrescar);

refrescar();

obtenerCompas()
    .then((nombres) => listarCompas(nombres))
    .catch(() =>
        listarCompas([], "No se pudieron cargar los compas; puede registrar la visita como 'Fui solo'.")
    );
