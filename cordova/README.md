# Empaquetado Android con Cordova

Esta carpeta contiene el proyecto Cordova que envolverá los archivos generados por React. No contiene las carpetas `platforms`, `plugins` ni `www` porque se generan localmente.

Desde la raíz del proyecto ejecuta `npm run build:mobile`. Luego entra en esta carpeta y ejecuta:

```powershell
npm install
npx cordova requirements android
npx cordova platform add android@15.0.0
npx cordova build android
```

La plataforma Cordova Android 15 requiere JDK 17 y el SDK/Build Tools de Android compatibles. Consulta la guía oficial de Cordova antes de instalar las herramientas. Abre `platforms/android` en Android Studio para revisar el proyecto Gradle y generar un APK firmado.
