# Tienda Tech — Proyecto React

Tienda web de accesorios tecnológicos hecha con React, Vite, Bootstrap y Firebase.

- GitHub: https://github.com/freejoseloninja/tiendatech_examen
- Netlify: https://vocal-biscochitos-d4a7d4.netlify.app

## Ejecución

```powershell
npm install
Copy-Item .env.example .env   # completar con las credenciales de Firebase
npm run dev
```

## Contenido por ejercicio

- **Ejercicio 1:** `App.jsx` (padre) maneja el carrito con `state`; `Catalog.jsx` lista los productos con `map()`; `ProductCard.jsx` (hijo) recibe los datos y el callback `onAddToCart` por props.
- **Ejercicio 2:** formularios con `simple-react-validator` (el paquete `react-simple-validator` del enunciado no existe en npm). El formulario de contacto guarda en la colección `consultas` y el registro guarda `nombre`, `correo` y `fechaRegistro` en `usuarios` (Firestore).
- **Ejercicio 3:**
  - Bootstrap 5 para estilizar formularios y componentes.
  - Firebase Authentication (correo y contraseña) en `Login.jsx`.
  - Carga de archivos a Storage en `Dashboard.jsx`. Su activación en Firebase requiere el plan Blaze, por lo que no se activó.
  - Empaquetado Android con Cordova en la carpeta `cordova`.

## Firebase

Las credenciales van en `.env`, que no se sube al repositorio (el archivo `.env.example` muestra los nombres de las variables). Las reglas de seguridad están en `firestore.rules` y `storage.rules`.

## Generar el APK

Requiere Android Studio con el SDK de Android 36 y Gradle. Desde la raíz del proyecto:

```powershell
npm run build:mobile
cd cordova
npm install --ignore-scripts
npx cordova platform add android@15.0.0
npx cordova build android
```

El APK de prueba queda en `cordova/platforms/android/app/build/outputs/apk/debug/`.

Para el APK firmado se creó un keystore con `keytool` y un archivo `build.json` con sus datos (ambos fuera del repositorio por contener credenciales):

```powershell
npx cordova build android --release --buildConfig=build.json
```

El resultado queda en `cordova/platforms/android/app/build/outputs/apk/release/app-release.apk`.

## Despliegue

El sitio se despliega en Netlify desde la rama `main`, con `npm run build` y la carpeta `dist`. Las variables `VITE_FIREBASE_*` están configuradas en Netlify, y el dominio está autorizado en Firebase Authentication.