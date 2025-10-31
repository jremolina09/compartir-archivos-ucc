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
   - Las credenciales ya están configuradas en `src/firebase/config.ts`
   - Proyecto: `compartir-archivos-ucc`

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

### Error de Permisos Firebase
- Verifica que las reglas de Firestore estén configuradas
- Asegúrate de que el usuario esté autenticado

### Archivos No Se Suben
- Verifica las reglas de Storage
- Revisa la consola del navegador para errores

### Datos No Aparecen
- Ejecuta el "Crear Datos de Prueba" desde la interfaz
- Verifica la conexión a Firebase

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