import { initBotId } from "botid/client/core";

// La Server Action del formulario se envía como POST a la página de cada idioma.
// Una ruta que no figure acá se trata como bot en el servidor.
initBotId({
  protect: [
    { path: "/es", method: "POST" },
    { path: "/en", method: "POST" },
  ],
});
