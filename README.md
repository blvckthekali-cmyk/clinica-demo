# Demo de clínica — personalizable por URL

Web de una sola página (React + Vite + Tailwind) que se personaliza por cada
clínica **desde la URL, sin tocar código**. Un solo despliegue = un link distinto
por prospecto. Incluye un chat funcional que agenda citas (aislado, listo para
sustituir por Typebot).

## Personalización por URL

| Parámetro  | Qué hace                                   | Ejemplo                     |
| ---------- | ------------------------------------------ | --------------------------- |
| `clinica`  | Nombre (logo, hero, chat, footer)          | `?clinica=Sonrisa%20Dental` |
| `tipo`     | `estetica` (def.) · `dental` · `fisio`     | `?tipo=dental`              |
| `color`    | Color de marca en hex (recolorea todo)     | `?color=%231E6BE6`          |
| `ciudad`   | Ciudad (kicker, features, footer, chat)    | `?ciudad=Madrid`            |

**Ejemplo completo:**

```
/?clinica=Sonrisa%20Dental&tipo=dental&color=%231E6BE6&ciudad=Madrid
```

- Espacios → `%20` · almohadilla del color → `%23`.
- Sin parámetros: clínica genérica con valores por defecto (verde-teal `#1F6F5C`, estética).
- Las variantes de color (tintes claros y oscuro) se derivan del primario con
  funciones de mezcla en [`src/lib/color.js`](src/lib/color.js) — no se piden por URL.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:5174
npm run build    # genera dist/  (lo que despliega Vercel)
```

## Despliegue en Vercel

Desde esta carpeta (`clinica-demo/`):

```bash
vercel --prod
```

La primera vez pedirá login y vincular/crear el proyecto (paso interactivo).
Config lista en [`vercel.json`](vercel.json) (framework Vite, build, SPA rewrite).

**Redeploy** tras cualquier cambio: `vercel --prod` de nuevo (o push a la rama
conectada si vinculas el repo en el panel de Vercel).

## El chat (cambio a Typebot más adelante)

Todo el chat vive aislado en [`src/components/DemoChat.jsx`](src/components/DemoChat.jsx).
Al principio del archivo está el bloque comentado con los pasos exactos para
sustituir el chat propio por el embed de Typebot cuando quieras.
