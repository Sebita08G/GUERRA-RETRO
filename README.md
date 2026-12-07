# GUERRA-RETRO

Colección de cuatro juegos web creados por **Sebita08G**.

## Proyectos

| Juego | Carpeta | Repositorio original |
|---|---|---|
| Robert The Robot | `games/robert-the-robot` | [Robert-The-Robot](https://github.com/Sebita08G/Robert-The-Robot) |
| Nascar Crash | `games/nascar-crash` | [NascarCrash](https://github.com/Sebita08G/NascarCrash) |
| Super Carlos 32 | `games/super-carlos-32` | [SuperCarlos32](https://github.com/Sebita08G/SuperCarlos32) |
| Champions Pong | `games/champions-pong` | [UEFAChampionsLeague-s-PONG](https://github.com/Sebita08G/UEFAChampionsLeague-s-PONG) |

## Estructura

La página principal está en la raíz (`index.html`). Cada juego conserva su propio `index.html`, código y recursos dentro de su submódulo. Esto evita mezclar dependencias, nombres de archivos y assets entre proyectos.

## Clonar correctamente

Los juegos se mantienen como **Git submodules** para conservar sus repositorios originales y poder actualizarlos por separado. Es importante clonar con:

```bash
git clone --recurse-submodules https://github.com/Sebita08G/GUERRA-RETRO.git
```

Si ya clonaste el repositorio sin los juegos:

```bash
git submodule update --init --recursive
```

Para actualizar los cuatro juegos a los commits registrados en este repositorio:

```bash
git submodule update --init --recursive
```

## Ejecutar localmente

Abre `index.html` con un servidor estático local. Para que los enlaces de cada juego funcionen, clona siempre con `--recurse-submodules`.

## Publicación

La portada utiliza rutas relativas a los submódulos. Para publicar toda la colección como un único sitio estático, el proceso de despliegue debe inicializar los submódulos antes de publicar los archivos.
