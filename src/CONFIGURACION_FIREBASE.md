# 🔥 Guía de Configuración de Firebase

## Pasos para Configurar Firebase Correctamente

### 1. ✅ Verificar Proyecto Firebase

1. Ve a [Firebase Console](https://console.firebase.google.com)
2. Busca o crea el proyecto: **compartir-archivos-ucc**
3. Si no existe, créalo siguiendo estos pasos:
   - Haz clic en "Agregar proyecto"
   - Nombre: `compartir-archivos-ucc`
   - Desactiva Google Analytics (opcional)
   - Crea el proyecto

### 2. 🔐 Habilitar Autenticación (Authentication)

1. En el menú lateral, ve a **Authentication**
2. Haz clic en **Get started** (si es la primera vez)
3. Ve a la pestaña **Sign-in method**
4. **Habilita Google:**
   - Haz clic en **Google**
   - Activa el toggle para habilitar
   - Agrega un correo de soporte del proyecto
   - Guarda los cambios

5. **Habilita Email/Password:**
   - Haz clic en **Email/Password**
   - Activa el toggle para habilitar
   - Guarda los cambios

### 3. 🗄️ Configurar Firestore Database

1. En el menú lateral, ve a **Firestore Database**
2. Haz clic en **Create database**
3. Elige modo de producción o modo de prueba (para desarrollo, puedes usar prueba)
4. Selecciona una ubicación (ej: `us-central`)
5. Crea la base de datos

**Configurar Reglas de Seguridad de Firestore:**

Ve a la pestaña **Rules** y pega estas reglas:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Usuarios pueden leer/escribir su propio perfil
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Carreras son públicas para lectura
    match /careers/{careerId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'profesor';
    }
    
    // Materias son públicas para lectura
    match /subjects/{subjectId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'profesor';
    }
    
    // Inscripciones
    match /enrollments/{enrollmentId} {
      allow read, write: if request.auth != null && 
        resource.data.userId == request.auth.uid;
    }
    
    // Archivos
    match /files/{fileId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
    }
    
    // Notificaciones
    match /notifications/{notificationId} {
      allow read, write: if request.auth != null && 
        resource.data.userId == request.auth.uid;
    }
  }
}
```

Haz clic en **Publish** para guardar las reglas.

### 4. 📦 Configurar Storage

1. En el menú lateral, ve a **Storage**
2. Haz clic en **Get started**
3. Lee y acepta los términos
4. Elige una ubicación para los archivos
5. Usa las reglas de seguridad por defecto o actualízalas

**Configurar Reglas de Seguridad de Storage:**

Ve a la pestaña **Rules** y pega estas reglas:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /files/{allPaths=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

Haz clic en **Publish** para guardar las reglas.

### 5. 🌐 Configurar Dominios Autorizados (Importante)

1. En el menú lateral, ve a **Authentication**
2. Ve a la pestaña **Settings**
3. Desplázate hasta **Authorized domains**
4. Verifica que estos dominios estén agregados:
   - `localhost` (debe estar por defecto)
   - `compartir-archivos-ucc.firebaseapp.com`
   - `compartir-archivos-ucc.web.app`

### 6. 🔑 Verificar Credenciales

Las credenciales ya están configuradas en `src/firebase/config.ts`:

```typescript
const firebaseConfig = {
  apiKey: "AIzaSyAXGU9UWeoUdA0HhP7ng2iAXcMnbDOK8qU",
  authDomain: "compartir-archivos-ucc.firebaseapp.com",
  projectId: "compartir-archivos-ucc",
  storageBucket: "compartir-archivos-ucc.firebasestorage.app",
  messagingSenderId: "207605063885",
  appId: "1:207605063885:web:f5b13ebc7144c8520fc984",
  measurementId: "G-TZFD7JDY6Q"
};
```

Si necesitas nuevas credenciales:

1. Ve a **Project Settings** (ícono de engranaje)
2. Desplázate hasta **Your apps**
3. Si no hay una app web, haz clic en el ícono **</>** (Web)
4. Registra la app con el nombre que quieras
5. Copia las credenciales y actualiza `src/firebase/config.ts`

### 7. ✅ Verificar Configuración

Después de configurar todo:

1. Recarga la aplicación en `http://localhost:3002`
2. Intenta hacer login con Google o email/contraseña
3. Si hay errores, revisa la consola del navegador (F12)

## 🐛 Solución de Errores Comunes

### Error: "Firebase: Error (auth/configuration-not-found)"
- **Solución**: Verifica que Authentication esté habilitado en Firebase Console

### Error: "Firebase: Error (auth/unauthorized-domain)"
- **Solución**: Asegúrate de que `localhost` esté en los dominios autorizados

### Error: "Permission denied" en Firestore
- **Solución**: Verifica que las reglas de Firestore estén publicadas correctamente

### Error: "Storage permission denied"
- **Solución**: Verifica que las reglas de Storage estén publicadas correctamente

## 📝 Resumen de Servicios Necesarios

✅ **Authentication** - Para login
✅ **Firestore Database** - Para datos
✅ **Storage** - Para archivos
✅ **Dominios autorizados** - Para localhost

¡Listo! Después de seguir estos pasos, tu aplicación debería funcionar correctamente.

