# 🎓 Universidad Cloud - Prototipo de Aplicación en Nube

Una aplicación web moderna para compartir archivos entre estudiantes y profesores en un entorno universitario.

## 🚀 Características

- **Autenticación**: Login con Google y email/contraseña
- **Gestión de Usuarios**: Perfiles de estudiantes y profesores
- **Carreras y Materias**: Organización académica estructurada
- **Compartir Archivos**: Subida y descarga de materiales
- **Notificaciones**: Sistema de notificaciones en tiempo real
- **Inscripciones**: Los estudiantes pueden inscribirse a materias
- **Dashboard Moderno**: Interfaz intuitiva con componentes UI modernos

## 🛠️ Tecnologías

- **Frontend**: React + TypeScript + Vite
- **UI**: Radix UI + Tailwind CSS
- **Backend**: Firebase (Auth, Firestore, Storage)
- **Autenticación**: Firebase Auth con Google OAuth
- **Base de Datos**: Firestore (NoSQL)
- **Almacenamiento**: Firebase Storage

## 📦 Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <tu-repositorio>
   cd "Prototipo de Aplicación en Nube"
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar Firebase**

   **Opción A: Usar el proyecto existente (solo para pruebas)**
   - El proyecto ya tiene credenciales por defecto en `src/firebase/config.ts`
   - Puedes ejecutar directamente sin configuración adicional
   - ⚠️ **Nota**: Estas credenciales son del proyecto de demostración

   **Opción B: Usar tu propio proyecto Firebase (recomendado)**
   
   1. **Crear proyecto en Firebase Console**
      - Ve a [Firebase Console](https://console.firebase.google.com/)
      - Haz clic en "Agregar proyecto" o selecciona un proyecto existente
      - Sigue los pasos para crear el proyecto
   
   2. **Obtener las credenciales**
      - En Firebase Console, ve a **Configuración del proyecto** (⚙️)
      - Baja hasta "Tus aplicaciones" y haz clic en el ícono `</>` (Web)
      - Si no tienes una app web, crea una
      - Copia el objeto de configuración que aparece (similar a esto):
        ```javascript
        const firebaseConfig = {
          apiKey: "AIza...",
          authDomain: "tu-proyecto.firebaseapp.com",
          projectId: "tu-proyecto-id",
          storageBucket: "tu-proyecto.firebasestorage.app",
          messagingSenderId: "123456789",
          appId: "1:123456789:web:abc123",
          measurementId: "G-XXXXXXXXXX"
        };
        ```
   
   3. **Configurar variables de entorno**
      - Copia el archivo `.env.example` a `.env`:
        ```bash
        # Windows (PowerShell)
        Copy-Item .env.example .env
        # O en Git Bash / Linux / Mac
        cp .env.example .env
        ```
      - Abre el archivo `.env` y reemplaza los valores con tus credenciales:
        ```env
        VITE_FIREBASE_API_KEY=tu_api_key_aqui
        VITE_FIREBASE_AUTH_DOMAIN=tu-proyecto.firebaseapp.com
        VITE_FIREBASE_PROJECT_ID=tu-proyecto-id
        VITE_FIREBASE_STORAGE_BUCKET=tu-proyecto.firebasestorage.app
        VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
        VITE_FIREBASE_APP_ID=1:123456789:web:abc123
        VITE_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX
        ```
      - ⚠️ **Importante**: El archivo `.env` NO se sube a GitHub (está en `.gitignore`)
   
   4. **Configurar Firebase Authentication**
      - En Firebase Console, ve a **Authentication** → **Sign-in method**
      - Habilita **Email/Password** y **Google** (si quieres usar Google OAuth)
   
   5. **Configurar Firestore Database**
      - Ve a **Firestore Database** → **Crear base de datos**
      - Elige modo de prueba (para desarrollo) o modo de producción
      - Selecciona una ubicación para tu base de datos
   
   6. **Configurar Storage**
      - Ve a **Storage** → **Empezar**
      - Acepta las reglas por defecto (puedes ajustarlas después)

4. **Ejecutar la aplicación**
   ```bash
   npm run dev
   ```

5. **Abrir en el navegador**
   - URL: `http://localhost:5173`

## 🎯 Primeros Pasos

### 1. Crear Datos de Prueba

Al iniciar la aplicación por primera vez, verás un botón "Crear Datos de Prueba" en el sidebar. Haz clic en él para crear:

- 3 carreras (Ingeniería de Sistemas, Industrial, Administración)
- 7 materias distribuidas entre las carreras
- Notificaciones de ejemplo

### 2. Registrarse/Iniciar Sesión

Puedes usar dos métodos:

**Opción A: Google OAuth**
- Haz clic en "Continuar con Google"
- Selecciona tu cuenta de Google

**Opción B: Email y Contraseña**
- Completa el formulario de registro
- Selecciona tu rol (Estudiante/Profesor)
- Elige una carrera

### 3. Explorar la Aplicación

Una vez autenticado:

1. **Ver Materias**: En el sidebar verás las materias disponibles
2. **Inscribirse**: Haz clic en "Inscribirse" en materias disponibles
3. **Subir Archivos**: Ve a la pestaña "Subir Archivo"
4. **Ver Archivos**: Selecciona una materia para ver archivos compartidos
5. **Notificaciones**: El ícono de campana muestra notificaciones

## 📁 Estructura del Proyecto

```
src/
├── components/           # Componentes React
│   ├── ui/              # Componentes UI reutilizables
│   ├── Dashboard.tsx    # Panel principal
│   ├── LoginPage.tsx    # Página de login
│   ├── FileUpload.tsx   # Subida de archivos
│   ├── FileList.tsx     # Lista de archivos
│   └── ...
├── firebase/            # Configuración Firebase
│   ├── config.ts        # Configuración principal
│   ├── auth.ts          # Autenticación
│   ├── firestore.ts     # Base de datos
│   └── storage.ts       # Almacenamiento
├── utils/               # Utilidades
└── styles/              # Estilos globales
```

## 🔧 Configuración Firebase

### 📍 Dónde encontrar tus credenciales

Si estás configurando tu propio proyecto Firebase, las credenciales las encuentras en:

1. **Firebase Console**: https://console.firebase.google.com/
2. Selecciona tu proyecto
3. Ve a **⚙️ Configuración del proyecto** (ícono de engranaje)
4. Baja hasta **"Tus aplicaciones"**
5. Si no tienes una app web, haz clic en `</>` (ícono de Web) para crear una
6. Copia los valores del objeto `firebaseConfig` que aparece

### 🔐 Variables de Entorno

El proyecto usa variables de entorno para las credenciales. Esto es más seguro porque:
- Las credenciales no quedan expuestas en el código
- Cada desarrollador puede usar su propio proyecto Firebase
- El archivo `.env` no se sube a GitHub

**Archivos importantes:**
- `.env.example` → Plantilla con los nombres de las variables (SÍ está en GitHub)
- `.env` → Tus credenciales reales (NO está en GitHub, está en `.gitignore`)

### Firestore Rules (Recomendadas)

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

### Storage Rules (Recomendadas)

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

## 🎨 Personalización

### Cambiar Colores/Tema

Los colores principales están definidos en `src/index.css`:

```css
:root {
  --primary: 220 14% 96%;
  --primary-foreground: 220.9 39.3% 11%;
  /* ... más variables */
}
```

### Agregar Nuevas Carreras/Materias

Puedes agregar datos directamente desde la consola del navegador:

```javascript
// Ejemplo: Crear nueva carrera
import { createCareer } from './src/firebase/firestore';

createCareer({
  name: 'Nueva Carrera',
  description: 'Descripción de la carrera'
});
```

## 🐛 Solución de Problemas

### Error: "Firebase: Error (auth/api-key-not-valid)"
- **Causa**: Las credenciales de Firebase no están configuradas correctamente
- **Solución**: 
  1. Verifica que el archivo `.env` existe en la raíz del proyecto
  2. Asegúrate de que todas las variables comienzan con `VITE_`
  3. Reinicia el servidor de desarrollo (`npm run dev`)
  4. Verifica que las credenciales en `.env` coinciden con las de Firebase Console

### Error de Permisos Firebase
- Verifica que las reglas de Firestore estén configuradas
- Asegúrate de que el usuario esté autenticado
- Revisa que Authentication esté habilitado en Firebase Console

### Archivos No Se Suben
- Verifica las reglas de Storage en Firebase Console
- Asegúrate de que Storage esté habilitado
- Revisa la consola del navegador para errores

### Datos No Aparecen
- Ejecuta el "Crear Datos de Prueba" desde la interfaz
- Verifica la conexión a Firebase
- Revisa que Firestore Database esté creada y activa

### La aplicación no inicia después de configurar `.env`
- Verifica que no hay espacios alrededor del `=` en el archivo `.env`
- Asegúrate de que todas las variables están en una sola línea
- Reinicia el servidor de desarrollo completamente

## 📱 Responsive Design

La aplicación está optimizada para:
- 📱 Móviles (320px+)
- 📱 Tablets (768px+)
- 💻 Desktop (1024px+)

## 🚀 Despliegue

### Firebase Hosting

```bash
# Instalar Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Inicializar hosting
firebase init hosting

# Build y deploy
npm run build
firebase deploy
```

## 📄 Licencia

Este proyecto es un prototipo educativo.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

---

**¡Disfruta explorando Universidad Cloud! 🎓✨**