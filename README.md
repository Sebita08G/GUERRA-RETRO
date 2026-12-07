# GUERRA-RETRO

**GUERRA-RETRO** es una colección de cuatro videojuegos web creados por **Sebita08G**. El repositorio funciona como lanzador: muestra las portadas, permite buscar juegos y abre cada proyecto en su propia página.

## Juegos

| Juego | Carpeta |
|---|---|
| Robert The Robot | `Jocs SMX 2627/RobertTheRobot` |
| NASCAR Infinite Runner | `Jocs SMX 2627/NascarCrash` |
| Super Carlos 32 | `Jocs SMX 2627/SuperCarlos32` |
| Football Pong | `Jocs SMX 2627/UEFAChampionsLeague-s-PONG` |

## Estructura

```text
GUERRA-RETRO/
├── index.html
├── style.css
├── script.js
├── README.md
└── Jocs SMX 2627/
    ├── RobertTheRobot/
    ├── NascarCrash/
    ├── SuperCarlos32/
    └── UEFAChampionsLeague-s-PONG/
```

Cada carpeta de juego conserva su propio HTML, CSS, JavaScript y recursos. Las portadas `frontpage.png` se sirven directamente desde sus respectivas carpetas.

## Lanzador

La página principal incluye:

- Diseño visual arcade retro.
- Cuatro tarjetas con portada, descripción y acceso directo.
- Buscador en tiempo real por nombre, género y descripción.
- Contador de resultados y mensaje cuando no hay coincidencias.
- Diseño adaptable a escritorio y móvil.

Los juegos se abren como páginas independientes. El lanzador no mezcla sus motores ni sus sistemas de control.

## Ejecutar localmente

Puedes abrir `index.html` desde un servidor estático local. Por ejemplo, con la extensión Live Server de Visual Studio Code.

Si utilizas GitHub Pages, configura la publicación desde la rama principal y la carpeta raíz del repositorio. Los enlaces del lanzador son rutas relativas y las portadas están almacenadas en el propio repositorio.

## Tecnologías

HTML, CSS y JavaScript vanilla. NASCAR utiliza además Three.js mediante import map y CDN, tal como está configurado en su propio proyecto.
