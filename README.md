# Pomodoro Timer (uso personal)

Temporizador de 50 min de concentración y 10 de descanso.

- Abre `index.html` en el navegador.
- **Barra espaciadora**: iniciar / pausar.
- Ruido marrón: suena `audio/ruido_marron.mp3` en bucle durante la concentración. Si el archivo no está, la página genera ruido marrón por sí misma.
- Racha y estadísticas: icono de la llama, abajo al centro (acerca el ratón).
- Duraciones: línea `MINUTES` al inicio del script.

El audio es de otra persona: este repositorio es privado y solo para uso personal.

## Créditos
- Descanso: "Journey" — luvis (usada con permiso del autor). El audio vive en `audio/descanso.mp3`.
- Descanso: "夜明けのうた" — Sugar Me (usada con permiso). El audio vive en `audio/descanso2.mp3`.

## Sincronización entre dispositivos (opcional)
Usa Firebase Firestore (plan gratuito). Pasos:
1. console.firebase.google.com → Añadir proyecto (sin Analytics).
2. Build → Firestore Database → Crear base de datos (modo producción).
3. Pestaña Reglas, pegar y publicar:
```
rules_version = '2';
service cloud.firestore { match /databases/{db}/documents {
  match /sync/{id} { allow get, create, update: if true; allow list, delete: if false; }
} }
```
4. Configuración del proyecto → Tus apps → app web (`</>`) → copiar `projectId` y `apiKey` a `SYNC` en `index.html`.
5. En la página, panel de racha → "Sincronizar con otro dispositivo" → Crear código, y usar el MISMO código en el otro dispositivo.

El código hace de contraseña: quien lo conozca puede ver y escribir esa racha. Se sincronizan racha, estadísticas y ciclo de barritas (no el temporizador en marcha).
