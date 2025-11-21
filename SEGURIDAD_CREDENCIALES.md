# 🔒 Seguridad de Credenciales - Variables de Entorno

## ⚠️ PROBLEMA DETECTADO

Las credenciales de Firebase estaban **hardcodeadas** (escritas directamente) en el archivo `src/firebase/config.ts` y **ya están expuestas en GitHub**.

## ✅ SOLUCIÓN IMPLEMENTADA

### 1. **Modificación de `config.ts`**
- Ahora usa variables de entorno con `import.meta.env`
- Mantiene valores por defecto para compatibilidad (pero se recomienda usar .env)

### 2. **Archivo `.env.example`**
- Plantilla creada para que otros desarrolladores sepan qué variables necesitan
- Este archivo SÍ se sube a GitHub (no contiene credenciales reales)

### 3. **Archivo `.env` (local)**
- Debes crear este archivo localmente con tus credenciales reales
- Este archivo NO se sube a GitHub (está en `.gitignore`)

## 📋 PASOS PARA CONFIGURAR

### Paso 1: Crear archivo `.env`
Copia el archivo `.env.example` y renómbralo a `.env`:

```bash
cp .env.example .env
```

### Paso 2: Completar con tus credenciales
Abre `.env` y reemplaza los valores con tus credenciales reales de Firebase:

```env
VITE_FIREBASE_API_KEY=AIzaSyAXGU9UWeoUdA0HhP7ng2iAXcMnbDOK8qU
VITE_FIREBASE_AUTH_DOMAIN=compartir-archivos-ucc.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=compartir-archivos-ucc
VITE_FIREBASE_STORAGE_BUCKET=compartir-archivos-ucc.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=207605063885
VITE_FIREBASE_APP_ID=1:207605063885:web:f5b13ebc7144c8520fc984
VITE_FIREBASE_MEASUREMENT_ID=G-TZFD7JDY6Q
```

### Paso 3: Verificar que funciona
1. Reinicia el servidor de desarrollo (`npm run dev`)
2. La aplicación debe funcionar normalmente
3. Las credenciales ahora se cargan desde `.env` en lugar del código

## 🔍 VERIFICACIÓN

### ✅ Lo que está bien:
- [x] `.gitignore` incluye `.env` (líneas 20-23)
- [x] `.env.example` existe como plantilla
- [x] `config.ts` ahora usa variables de entorno

### ⚠️ Lo que debes hacer:
- [ ] Crear archivo `.env` local con tus credenciales
- [ ] **IMPORTANTE**: Las credenciales ya están en GitHub desde el commit inicial
- [ ] Considera rotar las credenciales en Firebase Console si es un proyecto sensible

## 🚨 IMPORTANTE: Credenciales ya expuestas

**Las credenciales actuales ya están en el historial de Git/GitHub** desde el commit inicial. 

### Opciones:
1. **Si es un proyecto de prueba/desarrollo**: Puedes dejarlo así, pero usa `.env` para futuros cambios
2. **Si es un proyecto de producción**: 
   - Ve a Firebase Console
   - Genera nuevas credenciales
   - Actualiza el archivo `.env` con las nuevas
   - Las credenciales antiguas seguirán en el historial de Git (pero estarán obsoletas)

## 📝 Notas sobre Vite

En Vite, las variables de entorno:
- Deben comenzar con `VITE_` para ser accesibles en el cliente
- Se acceden con `import.meta.env.VITE_NOMBRE_VARIABLE`
- Se cargan automáticamente desde `.env` al iniciar el servidor

## 🔐 Buenas Prácticas

1. ✅ **NUNCA** subas archivos `.env` a GitHub
2. ✅ **SIEMPRE** usa `.env.example` como plantilla
3. ✅ **ROTA** las credenciales si se exponen accidentalmente
4. ✅ **REVISA** el historial de Git antes de hacer push
5. ✅ **USA** variables de entorno para todas las credenciales

## 📚 Referencias

- [Vite - Variables de Entorno](https://vitejs.dev/guide/env-and-mode.html)
- [Firebase - Configuración](https://firebase.google.com/docs/web/setup)
- [GitHub - Seguridad de Secrets](https://docs.github.com/en/code-security/secret-scanning)

