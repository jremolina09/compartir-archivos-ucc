# 🔧 Solución al Error: auth/operation-not-allowed

## ❌ Error que estás viendo:
```
Firebase: Error (auth/operation-not-allowed)
```

Este error significa que **Google Authentication NO está habilitado** en Firebase Console.

## ✅ Solución Paso a Paso:

### Paso 1: Acceder a Firebase Console
1. Ve a: **https://console.firebase.google.com**
2. Inicia sesión con tu cuenta de Google
3. Selecciona el proyecto: **`compartir-archivos-ucc`**

### Paso 2: Verificar Google Authentication
1. En el menú lateral, haz clic en **Authentication**
2. Haz clic en la pestaña **"Método de acceso"** (Sign-in method)
3. Busca **"Google"** en la lista de proveedores

### Paso 3: Habilitar Google (Si no está habilitado)

**IMPORTANTE:** Verifica el estado exacto de Google:

- Si **NO aparece** en la lista:
  - Haz clic en **"Agregar proveedor nuevo"** (Add new provider)
  - Selecciona **"Google"**
  - Activa el toggle **"Habilitado"** o **"Enable"**
  - Ingresa un **correo de soporte del proyecto**
  - Haz clic en **"Guardar"** o **"Save"**

- Si **SÍ aparece** pero dice **"Deshabilitado"**:
  - Haz clic en **"Google"**
  - Activa el toggle **"Habilitado"** o **"Enable"**
  - Verifica que el **correo de soporte** esté configurado
  - Haz clic en **"Guardar"** o **"Save"**

- Si aparece **"Habilitado"** pero sigue dando error:
  - Haz clic en **"Google"** para editarlo
  - Deshabilítalo (toggle OFF)
  - Guarda
  - Espera 10 segundos
  - Vuelve a habilitarlo (toggle ON)
  - Guarda de nuevo

### Paso 4: Verificar Dominios Autorizados

1. En **Authentication**, ve a la pestaña **"Configuración"** (Settings)
2. Busca la sección **"Dominios autorizados"** (Authorized domains)
3. Verifica que estos dominios estén en la lista:
   - ✅ `localhost` (debe estar)
   - ✅ `compartir-archivos-ucc.firebaseapp.com`
   - ✅ `compartir-archivos-ucc.web.app`

Si **NO está `localhost`**:
- Haz clic en **"Agregar dominio"** (Add domain)
- Ingresa: `localhost`
- Guarda

### Paso 5: Esperar y Limpiar Caché

Después de hacer los cambios:

1. **Espera 2-3 minutos** (los cambios en Firebase pueden tardar en aplicarse)
2. **Cierra completamente el navegador** (todas las ventanas)
3. **Abre el navegador de nuevo**
4. Ve a `http://localhost:3002`
5. **Recarga la página** (F5 o Ctrl+R)
6. **Intenta iniciar sesión con Google nuevamente**

### Paso 6: Verificar Credenciales del Proyecto

Asegúrate de que las credenciales en el código coincidan con Firebase Console:

1. En Firebase Console, ve a **Project Settings** (⚙️)
2. Desplázate hasta **"Your apps"** o **"Tus apps"**
3. Verifica que el **projectId** sea: `compartir-archivos-ucc`
4. Compara las credenciales con las que están en `src/firebase/config.ts`

Si las credenciales **NO coinciden**:
- Actualiza `src/firebase/config.ts` con las credenciales correctas de Firebase Console

## 🔍 Checklist de Verificación

Antes de probar nuevamente, verifica:

- [ ] Estoy en el proyecto correcto: `compartir-archivos-ucc`
- [ ] Google Authentication está **HABILITADO** en Sign-in method (estado: Habilitada/Enabled)
- [ ] `localhost` está en los dominios autorizados
- [ ] Las credenciales en el código coinciden con Firebase Console
- [ ] Esperé 2-3 minutos después de habilitar Google
- [ ] Cerré completamente el navegador
- [ ] Recargué la página después de abrir el navegador

## ⚠️ Problemas Comunes

### Problema 1: "Lo habilité pero sigue dando error"
**Solución:** 
- Verifica que guardaste los cambios (botón "Guardar" o "Save")
- Espera más tiempo (puede tardar hasta 5 minutos)
- Deshabilita y vuelve a habilitar Google
- Prueba en modo incógnito

### Problema 2: "No veo la opción de Google en Sign-in method"
**Solución:**
- Haz clic en **"Agregar proveedor nuevo"** (Add new provider)
- Selecciona **"Google"** de la lista
- Configúralo y guarda

### Problema 3: "Las credenciales no coinciden"
**Solución:**
- Verifica que estés en el proyecto correcto en Firebase Console
- Si no coinciden, actualiza `src/firebase/config.ts` con las credenciales correctas

## 🎯 Prueba Final

Después de seguir todos los pasos:

1. Recarga la página: `http://localhost:3002`
2. Abre la consola del navegador (F12)
3. Intenta iniciar sesión con Google
4. Si sigue fallando, revisa los errores en la consola

Si después de todo esto sigue fallando, es posible que:
- El proyecto Firebase no esté correctamente configurado
- Las credenciales estén incorrectas
- Haya un problema de permisos en Firebase

En ese caso, necesitaríamos crear un nuevo proyecto Firebase y actualizar las credenciales.

