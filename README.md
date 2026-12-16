<p align="center">
  <img src="brand/logo-horizontal.svg" alt="Side Quest Supply" width="320" />
</p>

# Side Quest Supply — ng-ecommerce

Tienda online de demostración para gamers (hardware, periféricos, ropa y coleccionables) construida con **Angular 20**. Incluye catálogo por categorías, ficha de producto con reseñas, wishlist, carrito, checkout con validación y confirmación de pedido.

Demo: [ecommerce.davidbahillo.es](https://ecommerce.davidbahillo.es)

## Tecnologías

| Capa | Tecnología |
|------|-----------|
| Framework | Angular 20 (standalone, zoneless, signals) |
| Estado | NgRx Signals + `@angular-architects/ngrx-toolkit` (persistencia en `localStorage`) |
| UI | Angular Material 20 (tema oscuro propio) + Tailwind CSS 4 |
| Imágenes | `NgOptimizedImage` con loader propio para Unsplash |
| Notificaciones | @ngxpert/hot-toast |
| Tests | Jasmine + Karma |

## Características

- Home propia (`/`) con producto destacado, categorías, novedades, ofertas, reseñas destacadas y newsletter simulada.
- Catálogo de 24 productos en 4 categorías más las colecciones *New arrivals* y *On sale* (`/products/:category`), con precios rebajados y etiquetas.
- Buscador en la cabecera con página de resultados (`/search?q=`).
- Historial de pedidos por cuenta (`/account/orders`) con detalle de cada pedido.
- Páginas de ayuda (`/help`), sobre nosotros (`/about`), contacto con formulario validado (`/contact`), legales (`/legal/privacy`, `/legal/terms`, `/legal/cookies`) y 404 propio.
- **Políticas en un solo sitio** (`models/policies.ts`): envío, devoluciones, garantía, impuestos y soporte. La barra superior, la ficha, la ayuda, los textos legales y el footer leen de ahí.
- Ficha de producto con valoración, desglose por estrellas y reseñas (`/product/:productId`).
- **Valoraciones coherentes**: la media y el número de reseñas se calculan siempre a partir de las reseñas (`summarizeReviews`), así la tarjeta, la ficha y el desglose muestran lo mismo. Las reseñas nuevas actualizan todo al momento.
- Wishlist y carrito persistidos (sólo se guardan ids y cantidades, nunca copias del catálogo).
- Totales calculados en un único sitio (`calculateTotals`): subtotal, envío gratis desde $50, impuesto estimado del 8 % y total. El carrito, el checkout y la confirmación muestran las mismas cifras.
- Checkout con formulario de envío validado y pedido simulado.
- Acceso simulado en un único diálogo con pestañas "Sign in" / "Create account" (cargado bajo demanda), con cuenta demo.
- SEO dinámico (`SeoManager`): título, descripción, Open Graph y canonical por página.
- Accesible: navegación por teclado con foco visible, etiquetas en botones de icono, `prefers-reduced-motion`.

## Identidad visual

Logo, favicon y paleta en [`brand/`](brand/README.md) (SVG con el texto trazado y exportaciones PNG).

| Token | Hex |
|---|---|
| Night cabinet (fondo) | `#15112B` |
| Cabinet panel (superficies) | `#211A40` |
| Coin magenta (acciones) | `#FF4F9A` |
| CRT cyan (enlaces, foco) | `#4FE3E8` |
| Token yellow (valoraciones) | `#FFD23F` |

Tipografías: **Chakra Petch** (titulares, precios) y **Figtree** (texto).

## Estructura del proyecto

```
src/app/
├── components/        # Componentes reutilizables (tarjeta, rating, avatar, estados vacíos…)
├── data/              # Catálogo y reseñas (products.data.ts)
├── directives/        # ViewPanel
├── layout/            # Cabecera y acciones
├── models/            # Tipos y lógica pura (summarizeReviews, calculateTotals)
├── pages/             # Páginas lazy-loaded por ruta
├── services/          # SeoManager, Toaster
└── ecommerce-store.ts # Store global con NgRx Signals
```

## Inicio rápido

```bash
npm install
npm start
```

Abre `http://localhost:4200/`.

## Scripts

| Comando | Descripción |
|---------|-------------|
| `npm start` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm test` | Tests unitarios con Karma |
| `npm run deploy` | Publica en GitHub Pages |

El despliegue en GitHub Pages es una SPA (build de cliente) con el redireccionamiento de `public/404.html`. Los archivos `server.ts` y `app.routes.server.ts` están preparados para SSR, pero el SSR no está activado en `angular.json`.

Las fotos de producto son de [Unsplash](https://unsplash.com); productos, marcas y reseñas son ficticios.
