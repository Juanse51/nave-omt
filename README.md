# Nave OMT

Oficina virtual para el equipo de desarrollo de OMT con forma de nave espacial. Cada integrante entra por la esclusa, reserva su escritorio, ve a sus compañeros en tiempo real, conversa al acercarse a alguien y se reúne en la Sala de juntas o en la Sala Nebulosa.

## Dónde funciona cada cosa

| Función | Enlace de Claude (artifact) | Vercel |
| --- | --- | --- |
| Recorrer la nave, salas y mobiliario | Sí | Sí |
| Ver a los compañeros moverse en tiempo real | Sí | No, por ahora |
| Chat por cercanía, por sala y general | Sí | No, por ahora |
| Reservar escritorio y pizarras compartidas | Sí | No, por ahora |

La versión de Vercel es una demostración visual para mostrar avances. Las funciones compartidas usan las capacidades de los artifacts de Claude (`room`, `db`, `user`). Para tenerlas en Vercel hace falta un servicio de tiempo real, como Supabase, Liveblocks o PartyKit.

## Estructura

- `src/nave-omt.html`: la página completa (HTML, CSS y JS en un solo archivo).
- `build.js`: genera `dist/index.html` con el documento completo para Vercel.
- `vercel.json`: le indica a Vercel que ejecute `node build.js` y publique `dist/`.

## Probar en local

```bash
node build.js
open dist/index.html
```

## Controles

- Moverse: `W A S D`, flechas, o clic en el suelo.
- Clic en un escritorio: reservarlo o ir a él.
- `Enter`: abrir el chat.
