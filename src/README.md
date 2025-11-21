# 📁 Universidad Cloud - Plataforma de Gestión Académica

Plataforma web para la gestión de materias académicas, permitiendo la interacción entre profesores y estudiantes en un entorno virtual.

## 🚀 Tecnologías

### Frontend
- **React 18.3.1** - Librería principal para la interfaz de usuario
- **TypeScript** - Lenguaje de programación para tipado estático
- **Vite 6.3.5** - Herramienta de construcción y desarrollo (bundler)
- **Tailwind CSS** - Framework CSS utilitario para estilos
- **Radix UI** - Componentes de UI accesibles y modulares
- **Lucide React** - Iconos modernos para la interfaz

### Backend y Servicios en la Nube
- **Firebase Authentication** - Sistema de autenticación (Google OAuth + Email/Password)
- **Cloud Firestore** - Base de datos NoSQL en tiempo real
- **Firebase Storage** - Almacenamiento de archivos en la nube
- **Firebase Messaging** - Notificaciones push (configurado)

## ✨ Funcionalidades

### Para Estudiantes
- Login con Google o Email/Contraseña
- Inscribirse en materias disponibles
- Ver actividades asignadas por profesores
- Descargar documentos de actividades
- Subir trabajos/entregas
- Ver comentarios del profesor

### Para Profesores
- Login con Google o Email/Contraseña
- Crear nuevas materias
- Ver estudiantes inscritos en cada materia
- Crear actividades/tareas con documentos
- Revisar trabajos entregados por estudiantes
- Descargar archivos de estudiantes
- Dejar comentarios en trabajos
- Gestionar archivos de materias

## 📦 Instalación

### 1. Clonar repositorio
```bash
git clone https://github.com/tu-usuario/universidad-cloud.git
cd universidad-cloud
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar Firebase

1. Crea un proyecto en [Firebase Console](https://console.firebase.google.com)
2. Habilita Authentication (Email/Password y Google)
3. Crea Firestore Database
4. Configura Storage con reglas de acceso
5. Copia las credenciales al archivo `src/firebase/config.ts` o usa variables de entorno

### 4. Ejecutar en desarrollo
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

### 5. Build de producción
```bash
npm run build
```

Los archivos compilados estarán en la carpeta `build/`

## 🔧 Configuración de Firebase

### Variables de Entorno (Recomendado para producción)

1. Crea un archivo `.env` en la raíz del proyecto:
```env
VITE_FIREBASE_API_KEY=tu_api_key
VITE_FIREBASE_AUTH_DOMAIN=tu-proyecto.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=tu-proyecto-id
VITE_FIREBASE_STORAGE_BUCKET=tu-proyecto.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
```

2. Modifica `src/firebase/config.ts` para usar variables de entorno (ver `.env.example`)

## 📁 Estructura del Proyecto

```
src/
├── components/          # Componentes React
│   ├── ui/             # Componentes UI reutilizables (Radix UI)
│   ├── Dashboard.tsx   # Panel principal con vistas por rol
│   ├── LoginPage.tsx   # Página de autenticación
│   ├── CreateSubject.tsx # Crear materias (profesores)
│   ├── AssignmentManager.tsx # Gestión de actividades
│   └── ...
├── firebase/           # Servicios Firebase
│   ├── config.ts       # Configuración de Firebase
│   ├── auth.ts         # Lógica de autenticación
│   ├── firestore.ts    # Operaciones de base de datos
│   └── storage.ts       # Operaciones de almacenamiento
└── App.tsx             # Componente raíz de la aplicación
```

## 🎯 Uso

### Primeros Pasos

1. **Crear datos iniciales**: Usa el componente "Crear Datos Iniciales" en el sidebar para crear carreras y materias de prueba
2. **Login como profesor**: Crea una cuenta y selecciona el rol de profesor
3. **Crear materias**: Desde la pestaña "Crear Materia"
4. **Login como estudiante**: Crea otra cuenta con rol estudiante
5. **Inscribirse**: Los estudiantes pueden inscribirse en materias creadas por profesores

## 📝 Scripts Disponibles

```bash
npm run dev    # Iniciar servidor de desarrollo
npm run build  # Compilar para producción
```

## 🔐 Seguridad

⚠️ **IMPORTANTE**: Si el repositorio es público, NO subas las credenciales de Firebase directamente en el código. Usa variables de entorno.

## 📄 Licencia

MIT

## 👨‍💻 Autor

Jhon Patiño - jhonptt9@gmail.com

## 📚 Documentación Adicional

- `src/DESCRIPCION_PROYECTO.md` - Descripción completa del proyecto y pasos de desarrollo
- `src/CONFIGURACION_FIREBASE.md` - Guía de configuración de Firebase
- `src/SOLUCION_ERROR_AUTH.md` - Solución de problemas de autenticación





