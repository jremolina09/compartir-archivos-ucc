# 🚀 Guía para Subir Proyecto a GitHub

## 📋 Requisitos Previos

### 1. Instalar Git

**Descargar Git para Windows:**
- Ve a: https://git-scm.com/download/win
- Descarga el instalador
- Ejecuta el instalador con todas las opciones por defecto
- Reinicia tu terminal después de instalar

### 2. Crear Cuenta en GitHub

- Ve a https://github.com
- Haz clic en "Sign up"
- Completa el registro con tu email: **jhonptt9@gmail.com**

## 📝 Paso 1: Crear Repositorio en GitHub

1. Inicia sesión en GitHub
2. Haz clic en el botón **"+"** (arriba derecha) → **"New repository"**
3. Configura el repositorio:
   - **Repository name**: `universidad-cloud` (o el nombre que prefieras)
   - **Description**: "Plataforma web para gestión académica - UCC"
   - **Visibilidad**: 
     - ✅ **Public** (si quieres que sea visible para tu presentación)
     - ⚠️ **Private** (si quieres mantenerlo privado)
   - ❌ **NO marcar** "Initialize this repository with a README" (ya tienes código)
4. Haz clic en **"Create repository"**

## 🔧 Paso 2: Configurar Git (Primera vez)

Abre una terminal (PowerShell o CMD) en la carpeta de tu proyecto y ejecuta:

```bash
git config --global user.name "Jhon Patiño"
git config --global user.email "jhonptt9@gmail.com"
```

## 📦 Paso 3: Inicializar y Subir el Proyecto

Abre la terminal en la carpeta del proyecto (`C:\Users\PC\Downloads\universidad-cloud`) y ejecuta estos comandos **uno por uno**:

```bash
# 1. Inicializar Git en tu proyecto
git init

# 2. Agregar todos los archivos al staging
git add .

# 3. Hacer el primer commit
git commit -m "Initial commit: proyecto Universidad Cloud"

# 4. Renombrar rama a 'main' (estándar moderno)
git branch -M main

# 5. Conectar con el repositorio de GitHub
# (Reemplaza 'tu-usuario' con tu nombre de usuario de GitHub)
git remote add origin https://github.com/tu-usuario/universidad-cloud.git

# 6. Subir el código a GitHub
git push -u origin main
```

**Nota**: En el paso 5, GitHub te pedirá autenticación. Puedes usar:
- Tu usuario y contraseña de GitHub
- O mejor aún, un **Personal Access Token** (más seguro)

## 🔐 Paso 4: Crear Personal Access Token (Recomendado)

Si Git te pide autenticación:

1. Ve a GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Haz clic en "Generate new token (classic)"
3. Dale un nombre (ej: "universidad-cloud")
4. Selecciona los permisos: **repo** (marcar todo)
5. Genera el token y **cópialo** (solo se muestra una vez)
6. Cuando Git te pida contraseña, pega el token en lugar de tu contraseña

## ✅ Paso 5: Verificar

Ve a tu repositorio en GitHub: `https://github.com/tu-usuario/universidad-cloud`

Deberías ver todos tus archivos subidos.

## 🔍 Verificar que NO se suban archivos sensibles

Asegúrate de que **NO** se haya subido:
- ❌ `node_modules/` (carpeta pesada)
- ❌ `.env` (si lo creaste con credenciales)
- ❌ Archivos de build temporales

El archivo `.gitignore` ya está creado para evitar esto.

## 📝 Comandos Útiles de Git

```bash
# Ver estado de cambios
git status

# Agregar cambios específicos
git add nombre-archivo.txt

# Agregar todos los cambios
git add .

# Hacer commit
git commit -m "Descripción de los cambios"

# Subir cambios a GitHub
git push

# Ver historial de commits
git log

# Descargar cambios de GitHub (si trabajas en equipo)
git pull
```

## ⚠️ IMPORTANTE: Credenciales de Firebase

Si tu repositorio es **PÚBLICO**, las credenciales de Firebase que están en `src/firebase/config.ts` serán visibles. 

**Opciones:**
1. **Hacer el repositorio PRIVADO** (recomendado si contiene credenciales reales)
2. **Usar variables de entorno** (mejor práctica para producción)

### Usar Variables de Entorno (Opcional)

Si quieres usar variables de entorno:

1. Crea un archivo `.env` en la raíz del proyecto:
```env
VITE_FIREBASE_API_KEY=AIzaSyAXGU9UWeoUdA0HhP7ng2iAXcMnbDOK8qU
VITE_FIREBASE_AUTH_DOMAIN=compartir-archivos-ucc.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=compartir-archivos-ucc
VITE_FIREBASE_STORAGE_BUCKET=compartir-archivos-ucc.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=207605063885
VITE_FIREBASE_APP_ID=1:207605063885:web:f5b13ebc7144c8520fc984
```

2. Modifica `src/firebase/config.ts` para usar:
```typescript
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  // ... etc
};
```

3. El archivo `.env` NO se subirá a GitHub (está en `.gitignore`)

## ✅ Checklist Final

- [ ] Git instalado
- [ ] Cuenta de GitHub creada
- [ ] Repositorio creado en GitHub
- [ ] Git configurado con tu nombre y email
- [ ] Repositorio local inicializado (`git init`)
- [ ] Archivos agregados (`git add .`)
- [ ] Primer commit hecho
- [ ] Repositorio conectado con GitHub
- [ ] Código subido (`git push`)
- [ ] Archivos visibles en GitHub
- [ ] `.gitignore` funcionando (no se subió `node_modules/`)

## 🎯 Para tu Presentación

Una vez subido, puedes:
- Mostrar el repositorio en GitHub
- Compartir el link: `https://github.com/tu-usuario/universidad-cloud`
- Demostrar el control de versiones profesional
- Facilitar que otros revisen tu código

---

**¿Problemas?** 
- Si Git no se reconoce después de instalar, cierra y abre la terminal de nuevo
- Si hay errores de autenticación, usa un Personal Access Token
- Si no puedes hacer push, verifica que el repositorio remoto esté bien configurado





