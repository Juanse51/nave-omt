// Genera las páginas de dist/ a partir de src/.
// Las páginas fuente se escriben sin <html>/<head> (así las publica Claude);
// aquí se envuelven en un documento completo para servirlas en Vercel.
//
// Tiempo real en Vercel: si existen las variables de entorno SUPABASE_URL y
// SUPABASE_ANON_KEY, se inyectan en las páginas (tripulación en vivo y rankings).
const fs = require("fs");
const path = require("path");

// fuente -> ruta servida (con cleanUrls, "juegos/velitas.html" se sirve en /juegos/velitas)
const PAGES = [
  ["nave-omt.html", "index.html"],
  ["juegos/velitas.html", "juegos/velitas.html"],
];

const cfg = {
  supabaseUrl: process.env.SUPABASE_URL || "",
  supabaseKey: process.env.SUPABASE_ANON_KEY || "",
};
const cfgScript = `<script>window.OMT_CONFIG=${JSON.stringify(cfg).replace(/</g, "\\u003c")};</script>`;

const wrap = src => `<!doctype html>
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

for (const [from, to] of PAGES) {
  const html = wrap(fs.readFileSync(path.join(__dirname, "src", from), "utf8"));
  const out = path.join(__dirname, "dist", to);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log(`dist/${to} (${html.length} bytes)`);
}
console.log("Tiempo real: " + (cfg.supabaseUrl && cfg.supabaseKey ? "Supabase" : "no configurado (modo demostración)"));
