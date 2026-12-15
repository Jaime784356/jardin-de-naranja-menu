# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS

## Alojar la carta en GitHub Pages

1. Conecta GitHub desde Ajustes del proyecto → Git → GitHub en Lovable. Se creará un repositorio nuevo.
2. En el repositorio de GitHub, abre Settings → Pages y selecciona **GitHub Actions** como Source.
3. Abre Actions → Publicar carta en GitHub Pages → Run workflow y elige la rama sincronizada con Lovable.
4. Cuando termine, el enlace aparecerá en el despliegue y en Settings → Pages.

El proceso publica en cada actualización de la rama predeterminada; también se puede ejecutar manualmente en la rama sincronizada. GitHub Pages requiere un repositorio público con GitHub Free, o un plan compatible para repositorios privados. Si tu repositorio es privado, no cambies su visibilidad sin valorar que todo su código quedaría público.

`bun run build:github` crea una versión estática en `/tmp/github-pages-site`: conserva la carta, estilos, fotos y enlaces a secciones, sin necesitar un servidor de aplicaciones. Las fotos se copian desde la página publicada en Lovable durante la exportación. No borres esa publicación hasta completar la primera exportación. La versión normal de Lovable no cambia.
