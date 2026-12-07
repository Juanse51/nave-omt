# Nave OMT People

Oficina virtual del equipo **OMT People**, en la **Galaxia OMT**. Cada integrante entra por la esclusa, reserva su escritorio, ve en tiempo real a los compañeros que están a bordo, conversa al acercarse a alguien y se reúne en la Sala de juntas o en la Sala Nebulosa.

Incluye decoración de Navidad (árboles, guirnaldas, regalos y gorros) y carteles de anuncios, como "Hoy cumple años Mauricio", que se ven en la franja superior y colgados en la nave.

## Dónde funciona cada cosa

| Función | Enlace de Claude | Vercel sin Supabase | Vercel con Supabase |
| --- | --- | --- | --- |
| Recorrer la nave, salas, decoración y carteles | Sí | Sí | Sí |
| Ver a los compañeros a bordo y moverse en tiempo real | Sí | No | Sí |
| Chat por cercanía, por sala y general | Sí | No | Sí |
| Reservar escritorio, pizarras, editar carteles | Sí | No | Sí |

## Activar el tiempo real en Vercel (una vez)

1. Crea un proyecto gratis en https://supabase.com.
2. En el proyecto, abre **SQL Editor > New query**, pega el contenido de [`supabase.sql`](supabase.sql) y pulsa **Run**.
3. En **Project Settings > API** copia la **Project URL** y la clave **anon public**.
4. En Vercel, abre el proyecto **nave-omt**, ve a **Settings > Environment Variables** y agrega:
   - `SUPABASE_URL` = la Project URL
   - `SUPABASE_ANON_KEY` = la clave anon public
5. En **Deployments**, vuelve a desplegar el último despliegue (**Redeploy**).

La clave `anon` es pública por diseño. Con estas reglas, cualquiera que tenga el enlace de Vercel puede entrar a la nave, reservar escritorios y editar carteles. No hay inicio de sesión: cada navegador recibe su propio identificador.

## Juegos

- **Noche de Velitas** (`/juegos/velitas`): para el 7 de diciembre. Mantén prendidas las velitas de la ventana de observación durante 60 segundos mientras el viento solar sopla ráfagas. Tocas una velita apagada para prenderla y una prendida para cubrirla con un farolito (tienes 3, duran 8 segundos). Con Supabase configurado tiene ranking compartido; sin él, guarda la mejor marca en el navegador.

## Estructura

- `src/nave-omt.html`: la nave (HTML, CSS y JS en un solo archivo).
- `src/juegos/velitas.html`: el juego Noche de Velitas.
- `build.js`: genera las páginas de `dist/` y les pasa las claves de Supabase si existen.
- `vercel.json`: le indica a Vercel que ejecute `node build.js` y publique `dist/`.
- `supabase.sql`: crea la tabla y los permisos para el tiempo real.

## Probar en local

```bash
node build.js
open dist/index.html
```

## Controles

- Moverse: `W A S D`, flechas, o clic en el suelo.
- `⤢`: ver toda la nave.
- Clic en un escritorio: reservarlo o ir a él.
- Clic en un compañero: saludar, acercarse o unirse a su llamada.
- `Enter`: abrir el chat.
- Carteles: pestaña **Salas > Carteles de la nave** (solo editores).
