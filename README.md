# Antony Chaguamate — Portafolio

Sitio personal con mi experiencia, proyectos y formación.

## Stack

- [Next.js](https://nextjs.org) (App Router) y TypeScript
- CSS Modules con tokens de diseño en `src/app/globals.css`
- Fuentes Geist e Instrument Serif con `next/font`

## Estructura

```
src/
  app/          layout, página y estilos globales
  components/   una sección por componente, con su CSS Module
  content/      profile.ts: todo el texto del sitio, tipado
```

Para cambiar el contenido basta con editar `src/content/profile.ts`; los componentes solo lo muestran.

## Desarrollo

```bash
npm install
npm run dev
```

Abre http://localhost:3000.

## Despliegue

Importa el repositorio en [Vercel](https://vercel.com/new). Detecta Next.js solo y no necesita variables de entorno.
