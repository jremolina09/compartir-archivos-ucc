# Universidad Cloud - Descripción del Proyecto

## 📋 Descripción General

**Universidad Cloud** es una plataforma web desarrollada para gestionar materias académicas, permitiendo la interacción entre profesores y estudiantes en un entorno virtual. El sistema implementa roles diferenciados (profesor/estudiante) con funcionalidades específicas para cada uno.

## 🚀 Tecnologías Utilizadas

### Frontend
- **React 18.3.1**: Librería principal para la interfaz de usuario
- **TypeScript**: Lenguaje de programación para tipado estático
- **Vite 6.3.5**: Herramienta de construcción y desarrollo (bundler)
- **Tailwind CSS**: Framework CSS utilitario para estilos
- **Radix UI**: Componentes de UI accesibles y modulares
- **Lucide React**: Iconos modernos para la interfaz

### Backend y Servicios en la Nube
- **Firebase Authentication**: Sistema de autenticación
  - Login con Google (OAuth)
  - Login con Email/Contraseña
- **Cloud Firestore**: Base de datos NoSQL en tiempo real
- **Firebase Storage**: Almacenamiento de archivos en la nube
- **Firebase Messaging**: Notificaciones push (configurado)

### Librerías Adicionales
- **Sonner**: Sistema de notificaciones toast
- **Recharts**: Visualización de gráficos y estadísticas
- **React Hook Form**: Gestión de formularios

## 🏗️ Arquitectura del Proyecto

### Estructura de Carpetas

```
src/
├── components/          # Componentes React
│   ├── ui/             # Componentes UI reutilizables (Radix UI)
│   ├── Dashboard.tsx   # Panel principal con vistas por rol
│   ├── LoginPage.tsx   # Página de autenticación
│   ├── ProfileSetup.tsx # Configuración inicial de perfil
│   ├── CreateSubject.tsx # Crear materias (profesores)
│   ├── AssignmentManager.tsx # Gestión de actividades
│   ├── StudentAssignments.tsx # Vista de estudiantes
│   ├── FileUpload.tsx & FileList.tsx # Gestión de archivos
│   └── ...
├── firebase/           # Servicios Firebase
│   ├── config.ts       # Configuración de Firebase
│   ├── auth.ts         # Lógica de autenticación
│   ├── firestore.ts    # Operaciones de base de datos
│   └── storage.ts      # Operaciones de almacenamiento
└── App.tsx             # Componente raíz de la aplicación
```

## 📊 Modelos de Datos (Firestore)

### Collections Principales

1. **users**: Perfiles de usuario
   - uid, email, name, role, careerId, createdAt

2. **careers**: Carreras académicas
   - name, description, createdAt

3. **subjects**: Materias/Asignaturas
   - name, careerId, professorId, description, createdAt

4. **enrollments**: Inscripciones
   - userId, subjectId, enrolledAt

5. **assignments**: Actividades/Tareas
   - subjectId, professorId, title, description, dueDate, files[]

6. **studentSubmissions**: Trabajos entregados
   - assignmentId, studentId, studentName, files[], submittedAt, status

7. **comments**: Comentarios en trabajos
   - submissionId, userId, userName, content, createdAt, isProfessor

8. **notifications**: Notificaciones del sistema
   - userId, title, message, type, read, createdAt

9. **files**: Metadatos de archivos
   - fileName, fileUrl, fileSize, uploadedBy, subjectId, uploadedAt

## ✨ Funcionalidades Implementadas

### Para Estudiantes
1. **Autenticación y Perfil**
   - Login con Google o Email/Contraseña
   - Configuración de perfil (nombre, carrera)

2. **Gestión de Materias**
   - Ver materias disponibles
   - Inscribirse en materias
   - Ver materias inscritas

3. **Actividades y Trabajos**
   - Ver actividades asignadas por profesores
   - Descargar documentos de actividades
   - Subir trabajos/entregas
   - Ver comentarios del profesor

4. **Archivos**
   - Descargar archivos de materias inscritas

### Para Profesores
1. **Autenticación y Perfil**
   - Login con Google o Email/Contraseña
   - Configuración de perfil (nombre, carrera)

2. **Gestión de Materias**
   - Crear nuevas materias
   - Ver materias creadas
   - Ver estudiantes inscritos en cada materia

3. **Gestión de Actividades**
   - Crear actividades/tareas
   - Subir documentos asociados
   - Actualizar documentos
   - Establecer fechas de entrega

4. **Revisión de Trabajos**
   - Ver trabajos entregados por estudiantes
   - Descargar archivos de estudiantes
   - Dejar comentarios en trabajos

5. **Gestión de Archivos**
   - Subir archivos a materias
   - Ver y descargar archivos
   - Eliminar archivos propios

### Funcionalidades Comunes
- **Notificaciones**: Sistema de notificaciones en tiempo real
- **Data Seeder**: Herramienta para crear datos iniciales (carreras, materias)
- **Búsqueda y Filtrado**: Por materias, carreras, fechas

## 🔧 Pasos de Desarrollo Realizados

### Fase 1: Configuración Inicial
1. ✅ Inicialización del proyecto con Vite + React + TypeScript
2. ✅ Configuración de Firebase (Auth, Firestore, Storage)
3. ✅ Instalación de dependencias (Radix UI, Tailwind, Firebase SDK)
4. ✅ Estructura base de carpetas y archivos

### Fase 2: Autenticación
1. ✅ Implementación de login con Google OAuth
2. ✅ Implementación de login con Email/Contraseña
3. ✅ Sistema de registro de usuarios
4. ✅ Gestión de perfiles de usuario en Firestore
5. ✅ Componente ProfileSetup para completar perfil
6. ✅ Solución de error `auth/operation-not-allowed` (habilitar Google Auth en Firebase Console)

### Fase 3: Sistema de Roles
1. ✅ Implementación de roles (profesor/estudiante)
2. ✅ Diferenciación de vistas según rol
3. ✅ Control de acceso basado en roles
4. ✅ UI adaptativa según rol del usuario

### Fase 4: Gestión de Materias
1. ✅ CRUD de carreras académicas
2. ✅ CRUD de materias
3. ✅ Relación materias-profesores (professorId)
4. ✅ Sistema de inscripciones (enrollments)
5. ✅ Componente CreateSubject para profesores
6. ✅ Visualización diferenciada por rol

### Fase 5: Sistema de Archivos
1. ✅ Upload de archivos a Firebase Storage
2. ✅ Descarga de archivos
3. ✅ Gestión de metadatos en Firestore
4. ✅ Listado de archivos por materia
5. ✅ Eliminación de archivos
6. ✅ Solución de error CORS en descargas (uso de `<a>` tag)

### Fase 6: Sistema de Actividades/Tareas
1. ✅ Creación de actividades por profesores
2. ✅ Asociación de archivos a actividades
3. ✅ Visualización de actividades para estudiantes
4. ✅ Sistema de entrega de trabajos
5. ✅ Visualización de entregas para profesores

### Fase 7: Sistema de Comentarios
1. ✅ Creación de comentarios en trabajos
2. ✅ Visualización de comentarios (profesor/estudiante)
3. ✅ Identificación de autor de comentario

### Fase 8: Notificaciones
1. ✅ Sistema de notificaciones en tiempo real
2. ✅ Panel de notificaciones
3. ✅ Contador de notificaciones no leídas
4. ✅ Diferentes tipos de notificaciones (file_upload, enrollment, assignment)

### Fase 9: Optimizaciones y Correcciones
1. ✅ Solución de índices compuestos en Firestore (ordenamiento local)
2. ✅ Mejora de consultas a Firestore (sin orderBy en queries)
3. ✅ Componente DataSeeder para datos iniciales
4. ✅ Manejo de errores y mensajes de feedback
5. ✅ UI/UX mejorada con Radix UI
6. ✅ Remoción de funcionalidad de calificación (según requerimiento)

### Fase 10: Mejoras Finales
1. ✅ Botón visible para crear materias (profesores)
2. ✅ Navegación mejorada entre tabs
3. ✅ Mejora de visibilidad de funcionalidades
4. ✅ Validaciones y mensajes de error

## 🎯 Características Técnicas Destacadas

### Optimizaciones Implementadas
- **Ordenamiento local**: Para evitar índices compuestos en Firestore, se implementó ordenamiento en el frontend
- **Consulta eficiente**: Filtrado por rol para reducir cargas de datos innecesarias
- **Actualización en tiempo real**: Uso de listeners de Firestore para datos en vivo
- **Manejo de CORS**: Solución para descargas directas de Firebase Storage

### Seguridad
- Autenticación requerida para todas las operaciones
- Validación de permisos por rol
- Reglas de seguridad en Firestore (documentadas en CONFIGURACION_FIREBASE.md)

### Experiencia de Usuario
- Interfaz responsive con Tailwind CSS
- Componentes accesibles (Radix UI)
- Feedback visual (notificaciones, alerts)
- Navegación intuitiva por tabs

## 📱 Flujo de Usuario

### Estudiante
1. Login → Configurar perfil → Ver materias → Inscribirse → Ver actividades → Entregar trabajos

### Profesor
1. Login → Configurar perfil → Crear materia → Ver estudiantes → Crear actividades → Revisar trabajos → Comentar

## 🔐 Configuración de Firebase

### Servicios Utilizados
- ✅ Authentication (Google + Email/Password)
- ✅ Firestore Database
- ✅ Storage
- ✅ Messaging (configurado)

### Pasos de Configuración Realizados
1. Creación de proyecto en Firebase Console
2. Habilitación de métodos de autenticación
3. Configuración de Firestore Database
4. Configuración de Storage con reglas de acceso
5. Agregado de dominios autorizados para OAuth

## 📦 Scripts Disponibles

```bash
npm run dev    # Iniciar servidor de desarrollo
npm run build  # Compilar para producción
```

## 🚧 Desafíos Resueltos

1. **Error de índices compuestos**: Resuelto con ordenamiento local
2. **Error CORS en descargas**: Resuelto con `<a>` tag en lugar de fetch
3. **Error auth/operation-not-allowed**: Resuelto habilitando Google Auth en Firebase Console
4. **Rendimiento de consultas**: Optimizado con filtros eficientes y ordenamiento local

## 📝 Archivos de Documentación Incluidos

- `CONFIGURACION_FIREBASE.md`: Guía de configuración de Firebase
- `SOLUCION_ERROR_AUTH.md`: Solución de problemas de autenticación
- `VERIFICAR_FIREBASE.md`: Verificación de configuración
- `COMO_ACCEDER_FIREBASE.md`: Acceso a Firebase Console

## 🎓 Conclusión

Este proyecto demuestra la implementación de una plataforma completa de gestión académica utilizando tecnologías modernas de frontend (React + TypeScript) y servicios en la nube de Firebase, con un sistema robusto de roles y funcionalidades específicas para cada tipo de usuario.

---

**Versión**: 0.1.0  
**Última actualización**: Diciembre 2024

