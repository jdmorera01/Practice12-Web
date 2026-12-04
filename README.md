# Pasaporte Gallo Pinto
Bitácora de Trueno para registrar sodas y completar una ruta gastronómica por las siete provincias de Costa Rica.

## Uso
Descomprima el ZIP y abra index.html en un navegador moderno. Indique el nombre de la soda, provincia, plato, nota y fecha. Elija un compa o «Fui solo», indique si volvería y pulse Registrar visita. Cada tarjeta permite marcar una favorita o borrar la visita con confirmación. El filtro cambia las tarjetas visibles, no el resumen global. Las visitas se conservan en el navegador y perfil usados; en modo privado se pierden al cerrar la sesión.

## Estructura
## Estructura

```text
Practice12-Web/
├── index.html
├── README.md
├── css/
│   └── estilos.css
└── js/
    ├── storage.js
    ├── api.js
    ├── ui.js
    └── app.js
```
    
- index.html: formulario, pasaporte y estructura semántica.
- css/estilos.css: paleta, tipografía y diseño adaptable.
- js/storage.js: lectura y escritura del historial local.
- js/api.js: obtiene los nombres desde [JSONPlaceholder](https://jsonplaceholder.typicode.com/users).
- js/ui.js: construye tarjetas, opciones y resumen.
- js/app.js: arranque, estado, validaciones y eventos.

Si no hay conexión con la API, puede registrar visitas como «Fui solo».

## Publicación
- [Repositorio público](https://github.com/jdmorera01/Practice12-Web)
- [Sitio en GitHub Pages](https://jdmorera01.github.io/Practice12-Web/)

## Uso de IA

Le pedí ayuda a GHCP con dos detalles: simplificar la validación para que cada aviso desaparezca al corregir su campo y separar el filtro por provincia del cálculo del resumen. Así, al elegir Limón, por ejemplo, solo cambian las tarjetas visibles; el pasaporte sigue contando todas las provincias visitadas.

En la interfaz también usé IA para ajustar cómo se acomodan las tarjetas: en celular quedan en una columna y en escritorio aprovechan el espacio para mostrar hasta tres por fila. Otro detalle fue la visita favorita: al marcarla, cambian el fondo y el borde de esa tarjeta, y el botón indica que quedó seleccionado.
