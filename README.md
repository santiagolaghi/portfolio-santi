# Portfolio de Santi

Portfolio publicado en https://portfolio-santi-nine.vercel.app.

El catálogo muestra TNT y Finanzas Pro en **Apps para el día a día**, y Historias Bíblicas, Trazo, Raíz y Biblia en **Apps bíblicas**. Cada tarjeta abre la versión web publicada de la app; el portfolio no carga copias ni demos. Las versiones Android se solicitan por WhatsApp al 11 2503-3014.

## Contenido y publicación

La API de solo lectura conserva la foto y los medios del contenido publicado existente. `lib/catalog.ts` aplica la actualización de catálogo v3 al contenido antiguo: elimina Día a Día, Alacena y Planificación CCH, reemplaza Semilla por Trazo y actualiza textos, categorías, enlaces y contacto. La presentación muestra el contexto de TNT y Trazo y el trabajo de Santiago con asistencia de IA. Los iconos de las seis apps están guardados localmente en public/app-icons; SOURCES.md identifica su origen. Los campos de contenido no relacionados con el pedido se conservan. No se reenvían cookies ni credenciales de los visitantes al servicio de contenido.

Las próximas modificaciones se realizan en este repositorio y se publican en el mismo proyecto Vercel. Los enlaces canónicos llevan a las webs de cada app, de modo que las mejoras se ven al abrirlas sin actualizar demos en el portfolio.

## Desarrollo

`pnpm install --frozen-lockfile`, `pnpm build` y `pnpm check`.

`pnpm dev` sirve la misma API pública y los medios remotos para comprobar el resultado local. La compilación genera el frontend Vite; Vercel ejecuta `api/portfolio.ts`. Los controles verifican apariencia, migración del catálogo y aislamiento de la API pública.

