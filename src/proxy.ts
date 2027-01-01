import createMiddleware from "next-intl/middleware"
import { routing } from "@/i18n/routing"

export default createMiddleware(routing);

export const config = {
    // El prefijo 149e9513-... son las rutas de BotID: si el proxy las redirige
    // a /es, la verificación falla y el formulario rechaza a todo el mundo.
    matcher: "/((?!api|trpc|_next|_vercel|149e9513-01fa-4fb0-aad4-566afd725d1b|.*\\..*).*)",
};
