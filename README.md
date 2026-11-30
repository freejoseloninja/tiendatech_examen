# Tienda Tech — Proyecto React

## 1. Descripción

Aplicación web académica desarrollada con React, JSX, React Router, Bootstrap y Firebase. La aplicación simula una tienda de accesorios tecnológicos e integra catálogo, detalle de producto, carrito, formulario de contacto, autenticación y carga de archivos.

El proyecto separa componentes, páginas, datos, contexto, configuración cloud y utilidades. Los datos del catálogo son locales; las consultas del formulario se guardan en Cloud Firestore cuando se configura Firebase.

## 2. Requisitos

- Node.js 20.19 o superior dentro de la rama 20.x, o Node.js 22.12 o superior.
- npm incluido con Node.js.
- Cuenta de Firebase para habilitar Firestore, Authentication y Storage.
- Para APK: Android Studio, Android SDK, JDK 17 y Cordova Android 15.

## 3. Instalación y ejecución web

Abre PowerShell en la carpeta del proyecto:

```powershell
npm install
Copy-Item .env.example .env
npm run dev
```

Vite mostrará una dirección local, normalmente `http://localhost:5173`. Abre esa dirección en el navegador.

Para generar y revisar la versión de producción:

```powershell
npm run build
npm run preview
```

## 4. Configuración de Firebase

1. En Firebase Console crea un proyecto.
2. Registra una aplicación web y copia su configuración.
3. En Authentication habilita el proveedor **Correo electrónico/contraseña**.
4. Crea la base de datos **Cloud Firestore** en modo producción.
5. **Importante sobre Storage:** Firebase exige actualmente el plan Blaze (pago por uso) para crear y utilizar un bucket de Cloud Storage. Authentication y Firestore sí se pueden desarrollar con cuotas gratuitas. No actives facturación ni registres un medio de pago sin autorización del titular de la cuenta; revisa primero los precios y límites vigentes.
6. Copia `.env.example` como `.env` y reemplaza cada valor `REEMPLAZAR_...` por el valor real entregado por Firebase.
7. Detén y vuelve a iniciar Vite después de modificar `.env`.
8. En Firebase Console > Firestore > Rules pega el contenido de `firestore.rules` y publícalo.
9. En Firebase Console > Storage > Rules pega el contenido de `storage.rules` y publícalo.

Las variables `VITE_*` forman parte del bundle del navegador. No coloques contraseñas privadas, claves de cuentas de servicio ni secretos de administrador en este archivo. La configuración web pública de Firebase no reemplaza las reglas de seguridad.

### Funcionalidad Firebase incluida

- **Firestore:** el formulario de contacto valida nombre, correo y mensaje y crea documentos en `consultas` con marca de tiempo del servidor.
- **Authentication:** permite registrar usuarios e iniciar sesión con correo y contraseña.
- **Storage:** el panel privado permite cargar archivos de menos de 5 MB en `uploads/{uid}/...` y obtiene su URL de descarga.

El proyecto se puede ejecutar sin `.env` para revisar el catálogo y el carrito. Las funciones cloud mostrarán un aviso hasta que se configure Firebase.

## 5. Correspondencia con los ejercicios

### Ejercicio 1 — Componentes y carrito

- `src/App.jsx`: componente de clase padre que administra el carrito mediante `this.state` y `this.setState({ ... })`.
- `src/pages/Catalog.jsx`: componente de clase que filtra y lista el catálogo usando `map()`.
- `src/components/ProductCard.jsx`: componente funcional hijo que recibe el producto y la función `onAddToCart` mediante props.
- La función de agregar se origina en el componente padre, baja por props y se ejecuta desde el botón del hijo; así se demuestra comunicación padre-hijo e hijo-padre mediante callback.
- El carrito permite aumentar/disminuir cantidades, quitar productos, vaciar la selección y conserva los datos en `localStorage`.

### Ejercicio 2 — Formulario y Firestore

- `src/pages/ContactForm.jsx`: formulario React controlado por state.
- `simple-react-validator`: valida campos requeridos, formato de correo y longitud mínima.
- `src/firebase/config.js`: inicializa Firebase con variables de entorno.
- `addDoc()` y `serverTimestamp()` guardan la consulta en la colección `consultas` de Firestore.

**Nota sobre el nombre de la librería:** el enunciado escribe `react-simple-validator`; el paquete publicado y documentado en npm que corresponde a esta API se instala como `simple-react-validator`. El import y la dependencia de este proyecto usan ese nombre.

### Ejercicio 3 — Bootstrap, Auth, Storage y Android

- Bootstrap 5 se importa desde `src/main.jsx` y se utiliza en formularios, navegación, grillas y botones.
- Firebase Authentication está implementado en `src/pages/Login.jsx` y `src/context/AuthContext.jsx`.
- Firebase Storage está implementado en `src/pages/Dashboard.jsx`.
- `cordova/config.xml` y `cordova/package.json` preparan el contenedor Android.
- `scripts/copy-to-cordova.cjs` copia la compilación React a `cordova/www`.

## 6. Rutas de la aplicación

| Ruta | Función |
|---|---|
| `/` | Catálogo de productos |
| `/productos/:productId` | Detalle por parámetro de ruta |
| `/carrito` | Carrito de compra |
| `/contacto` | Formulario validado y Firestore |
| `/login` | Registro e inicio de sesión |
| `/panel` | Panel privado y carga a Storage |

La aplicación usa `BrowserRouter` en web y `HashRouter` cuando se ejecuta desde el esquema `file:` de Cordova.

## 7. Publicar en GitHub

Desde la raíz del proyecto:

```powershell
git init
git add .
git commit -m "Entrega proyecto React Tienda Tech"
git branch -M main
git remote add origin https://github.com/USUARIO/REPOSITORIO.git
git push -u origin main
```

Crea previamente un repositorio vacío en GitHub y sustituye la URL de ejemplo por la dirección real. No subas `.env`, contraseñas ni archivos `.jks`/`.keystore`.

## 8. Desplegar en Netlify

1. Sube el repositorio a GitHub.
2. En Netlify selecciona **Add new site > Import an existing project**.
3. Conecta GitHub y selecciona el repositorio.
4. Configura Build command `npm run build` y Publish directory `dist` (también están declarados en `netlify.toml`).
5. En Site configuration > Environment variables agrega las mismas variables `VITE_FIREBASE_...` del archivo `.env`.
6. Ejecuta el despliegue y prueba catálogo, rutas, formulario y acceso.

No incluyas `.env` en GitHub. Las variables de entorno deben configurarse también en Netlify antes del despliegue si quieres utilizar Firebase en producción.

## 9. Generar APK con Cordova

### Preparar archivos web

Desde la raíz:

```powershell
npm run build:mobile
```

El comando compila React con rutas relativas y copia el resultado a `cordova/www`.

### Configurar Android

Instala JDK 17 y Android Studio. Desde Android Studio abre SDK Manager e instala los paquetes que correspondan a Cordova Android 15. Configura `JAVA_HOME` y las variables del Android SDK de acuerdo con la instalación local.

Desde PowerShell:

```powershell
cd cordova
npm install
npx cordova requirements android
npx cordova platform add android@15.0.0
npx cordova build android
```

Para compilar una versión de publicación:

```powershell
npx cordova build android --release
```

La salida sin firma suele quedar en `platforms/android/app/build/outputs/apk/release/`. La ruta exacta puede variar según la versión de las herramientas.

### Firmar el APK

1. Abre `cordova/platforms/android` desde Android Studio.
2. Selecciona **Build > Generate Signed Bundle / APK**.
3. Selecciona **APK** y continúa.
4. Crea un keystore propio o selecciona uno existente.
5. Guarda el keystore, alias y contraseñas en un lugar seguro fuera del repositorio.
6. Selecciona la variante `release`, finaliza el asistente y localiza el APK firmado.
7. Instala el APK en un dispositivo Android de prueba y verifica inicio, navegación, carrito y, con conexión Firebase configurada, autenticación/carga.

No compartas ni subas el keystore o sus contraseñas a GitHub. Para una entrega académica, conserva la APK y evidencia de instalación/prueba en el dispositivo.

## 10. Lista de verificación antes de entregar

- [ ] `npm install` termina sin errores.
- [ ] `npm run dev` abre la aplicación.
- [ ] Catálogo y filtros funcionan.
- [ ] Se puede abrir un producto mediante `/productos/:productId`.
- [ ] Agregar productos actualiza el contador y el carrito.
- [ ] Cambiar cantidades, eliminar y vaciar carrito funciona.
- [ ] Los errores de validación aparecen al enviar el formulario vacío o con correo inválido.
- [ ] Con Firebase configurado, el formulario crea un documento en `consultas`.
- [ ] Se puede crear usuario e iniciar sesión con Firebase Authentication.
- [ ] Un usuario autenticado puede cargar un archivo a Storage.
- [ ] `npm run build` finaliza correctamente.
- [ ] El despliegue Netlify responde y sus rutas funcionan al recargar.
- [ ] Cordova genera el proyecto Android y se prueba el APK firmado en dispositivo.
- [ ] El README, el enlace de GitHub y el enlace Netlify se entregan en la plataforma.

## 11. Fuentes técnicas oficiales

- Vite: https://vite.dev/guide/
- Firebase Web: https://firebase.google.com/docs/web/setup
- Firestore: https://firebase.google.com/docs/firestore/quickstart
- Simple React Validator: https://www.npmjs.com/package/simple-react-validator
- Cordova Android: https://cordova.apache.org/docs/en/latest/guide/platforms/android/
