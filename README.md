# Portfolio · Joel Chubrega

Portfolio personal bilingüe (español / inglés) con tema claro y oscuro y formulario de contacto.

## Stack

Next.js (App Router) · React · TypeScript · Tailwind CSS · next-intl · Motion · React Hook Form + Zod · Resend · Vercel BotID

## Desarrollo

```bash
pnpm install
cp .env.example .env.local   # completar las variables
pnpm dev                     # http://localhost:3000
```

| Script | Qué hace |
| --- | --- |
| `pnpm dev` | Servidor de desarrollo |
| `pnpm build` | Build de producción |
| `pnpm start` | Sirve el build |
| `pnpm lint` | ESLint |
| `pnpm typecheck` | Chequeo de tipos |

## Variables de entorno

| Variable | Uso |
| --- | --- |
| `RESEND_API_KEY` | API key de Resend |
| `CONTACT_TO_EMAIL` | Correo que recibe los mensajes |
| `CONTACT_FROM_EMAIL` | Remitente (dominio verificado en Resend) |
| `NEXT_PUBLIC_SITE_URL` | Opcional. URL pública para metadata y sitemap; en Vercel se detecta sola |

## Estructura

- `messages/`: textos de la interfaz por idioma
- `src/content/`: datos del sitio (perfil, stack, proyectos)
- `src/components/`: `sections/` arma la página; el resto se agrupa por sección; `ui/` son primitivos
- `src/actions/`: envío del formulario

Para agregar un proyecto: datos en `src/content/projects/data.ts`, textos en `copy.ts` e imagen en `public/projects/` (proporción 2:1; si es AVIF, que sea AVIF estándar).
