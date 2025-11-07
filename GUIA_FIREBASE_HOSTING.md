# 🚀 Guía de Despliegue con Firebase Hosting

## ✅ Paso 1: Responder la Pregunta de Firebase CLI

Cuando Firebase CLI te pregunta:

```
? Allow Firebase to collect CLI and Emulator Suite usage and error reporting information? (Y/n)
```

**Responde:** `Y` (presiona Enter)

Esto es opcional y ayuda a mejorar Firebase. No afecta la funcionalidad de tu aplicación.

---

## 📋 Paso 2: Inicializar Firebase Hosting

Después de responder la pregunta anterior, Firebase te preguntará varias cosas:

### 1. Seleccionar el Proyecto

```
? Please select an option: (Use arrow keys)
❯ Use an existing project
  Create a new project
  Add Firebase to an existing Google Cloud Platform project
  Don't set up a default project
```

**Selecciona:** `Use an existing project` y luego elige `compartir-archivos-ucc`

### 2. Seleccionar Hosting

```
? What do you want to use as your public directory? (public)
```

**IMPORTANTE:** Cambia `public` por `build` y presiona Enter

```
? What do you want to use as your public directory? (build)
```

### 3. Configurar como SPA (Single Page Application)

```
? Configure as a single-page app (rewrite all urls to /index.html)? (y/N)
```

**Responde:** `y` (sí)

Esto es necesario para que React Router funcione correctamente.

### 4. Configurar GitHub (Opcional)

```
? Set up automatic builds and deploys with GitHub? (y/N)
```

**Responde:** `N` (por ahora, puedes configurarlo después)

---

## 🔧 Paso 3: Verificar Configuración

Después de la inicialización, verifica que el archivo `firebase.json` esté correcto:

```json
{
  "hosting": {
    "public": "build",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  }
}
```

✅ **Ya está configurado correctamente** - El archivo ya fue actualizado.

---

## 🏗️ Paso 4: Compilar el Proyecto

Antes de desplegar, necesitas compilar el proyecto para producción:

```bash
npm run build
```

Esto creará la carpeta `build/` con todos los archivos optimizados.

**Verifica que se haya creado:**
- `build/index.html`
- `build/assets/` (con archivos JS y CSS)

---

## 🚀 Paso 5: Desplegar a Firebase Hosting

Una vez compilado, despliega con:

```bash
firebase deploy --only hosting
```

O si quieres desplegar todo (hosting, firestore rules, etc.):

```bash
firebase deploy
```

---

## 📍 Paso 6: Verificar el Despliegue

Después del despliegue, Firebase te dará una URL como:

```
✔ Deploy complete!

Hosting URL: https://compartir-archivos-ucc.web.app
              https://compartir-archivos-ucc.firebaseapp.com
```

**Abre la URL en tu navegador** para verificar que todo funcione correctamente.

---

## 🔄 Comandos Útiles

### Ver el estado del proyecto
```bash
firebase projects:list
```

### Ver información del proyecto actual
```bash
firebase use
```

### Previsualizar localmente (antes de desplegar)
```bash
firebase serve
```
Luego abre: `http://localhost:5000`

### Ver logs de hosting
```bash
firebase hosting:channel:list
```

### Desplegar a un canal de preview
```bash
firebase hosting:channel:deploy preview-nombre
```

---

## ⚠️ Problemas Comunes y Soluciones

### Error: "No se encuentra la carpeta build"

**Solución:**
```bash
# Asegúrate de haber compilado primero
npm run build

# Verifica que existe la carpeta
ls build  # En Linux/Mac
dir build # En Windows
```

### Error: "Firebase project not found"

**Solución:**
```bash
# Verifica que estés usando el proyecto correcto
firebase use compartir-archivos-ucc

# O lista los proyectos disponibles
firebase projects:list
```

### Error: "Permission denied"

**Solución:**
```bash
# Asegúrate de estar autenticado
firebase login

# Verifica tus permisos en Firebase Console
# https://console.firebase.google.com
```

### La aplicación no carga correctamente

**Verifica:**
1. ✅ Que hayas compilado: `npm run build`
2. ✅ Que `firebase.json` apunte a `build` (no `public`)
3. ✅ Que el rewrite esté configurado para SPA
4. ✅ Que las credenciales de Firebase estén correctas en `src/firebase/config.ts`

---

## 🔐 Configuración de Dominio Personalizado (Opcional)

Si quieres usar tu propio dominio:

1. Ve a Firebase Console → Hosting
2. Haz clic en "Agregar dominio personalizado"
3. Sigue las instrucciones para verificar el dominio
4. Configura los registros DNS según las instrucciones

---

## 📊 Monitoreo y Analytics

Firebase Hosting incluye:

- **Analytics de uso**: Ve cuántas personas visitan tu sitio
- **Rendimiento**: Monitorea la velocidad de carga
- **Errores**: Revisa errores en tiempo real

Accede desde: Firebase Console → Hosting → Analytics

---

## 🔄 Actualizar el Despliegue

Cada vez que hagas cambios:

```bash
# 1. Compilar
npm run build

# 2. Desplegar
firebase deploy --only hosting
```

O crea un script en `package.json`:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "deploy": "npm run build && firebase deploy --only hosting"
  }
}
```

Luego simplemente ejecuta:
```bash
npm run deploy
```

---

## ✅ Checklist Final

Antes de desplegar, verifica:

- [ ] ✅ Respondiste `Y` a la pregunta de telemetría
- [ ] ✅ Seleccionaste el proyecto `compartir-archivos-ucc`
- [ ] ✅ Configuraste `build` como directorio público
- [ ] ✅ Configuraste como SPA (Single Page App)
- [ ] ✅ El archivo `firebase.json` está correcto
- [ ] ✅ Compilaste el proyecto: `npm run build`
- [ ] ✅ La carpeta `build/` existe y tiene archivos
- [ ] ✅ Desplegaste: `firebase deploy --only hosting`
- [ ] ✅ Verificaste la URL en el navegador
- [ ] ✅ La aplicación carga correctamente

---

## 🎯 Próximos Pasos

Después de desplegar:

1. **Comparte la URL** con tus usuarios
2. **Configura un dominio personalizado** (opcional)
3. **Monitorea el uso** en Firebase Console
4. **Configura CI/CD** con GitHub Actions (opcional)

---

## 📚 Recursos Adicionales

- [Documentación de Firebase Hosting](https://firebase.google.com/docs/hosting)
- [Firebase Console](https://console.firebase.google.com)
- [Guía de Despliegue](https://firebase.google.com/docs/hosting/quickstart)

---

**¡Tu aplicación ya está en producción! 🎉**

