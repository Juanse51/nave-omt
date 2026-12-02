// Genera dist/index.html a partir de src/nave-omt.html.
// La página fuente se escribe sin <html>/<head> (así la publica Claude);
// aquí se envuelve en un documento completo para servirla en Vercel.
//
// Tiempo real en Vercel: si existen las variables de entorno SUPABASE_URL y
// SUPABASE_ANON_KEY, se inyectan en la página y la tripulación se ve en vivo.
const fs = require("fs");
const path = require("path");

const src = fs.readFileSync(path.join(__dirname, "src", "nave-omt.html"), "utf8");
const cfg = {
  supabaseUrl: process.env.SUPABASE_URL || "",
  supabaseKey: process.env.SUPABASE_ANON_KEY || "",
};
const cfgScript = `<script>window.OMT_CONFIG=${JSON.stringify(cfg).replace(/</g, "\\u003c")};</script>`;

const html = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<style>:root{color-scheme:dark;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0;font:14px system-ui,sans-serif}img{max-width:100%}[hidden]{display:none!important}</style>
${cfgScript}
</head>
<body>
${src}
</body>
</html>
`;
fs.mkdirSync(path.join(__dirname, "dist"), { recursive: true });
fs.writeFileSync(path.join(__dirname, "dist", "index.html"), html);
console.log(
  "dist/index.html listo (" + html.length + " bytes) · tiempo real: " +
  (cfg.supabaseUrl && cfg.supabaseKey ? "Supabase" : "no configurado (modo demostración)")
);
