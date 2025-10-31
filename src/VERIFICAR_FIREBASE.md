# 🔍 Verificar Configuración de Firebase

## ✅ Paso 1: Verificar que las credenciales del código coinciden con Firebase Console

### En el código tienes estas credenciales:
```typescript
apiKey: "AIzaSyAXGU9UWeoUdA0HhP7ng2iAXcMnbDOK8qU"
projectId: "compartir-archivos-ucc"
authDomain: "compartir-archivos-ucc.firebaseapp.com"
```

### Para verificar en Firebase Console:

1. Ve a: https://console.firebase.google.com
2. Selecciona el proyecto **compartir-archivos-ucc**
3. Ve a **Project Settings** (ícono de engranaje ⚙️)
4. Desplázate hasta **Your apps** o **SDK setup and configuration**
5. Verifica que las credenciales coincidan con las del código

**Si NO coinciden:**
- Actualiza las credenciales en `src/firebase/config.ts` con las correctas de Firebase Console

**Si SÍ coinciden:**
- Continúa con los siguientes pasos

## ✅ Paso 2: Verificar que Google Authentication está HABILITADO

1. En Firebase Console, ve a **Authentication**
2. Pestaña **Sign-in method**
3. Verifica que **Google** esté con estado **Enabled** (habilitado)
4. Si está **Disabled**, haz clic en **Google** → Activa el toggle → **Save**

## ✅ Paso 3: Verificar Dominios Autorizados

1. En Firebase Console, ve a **Authentication**
2. Pestaña **Settings**
3. Sección **Authorized domains**
4. Verifica que estos dominios estén:
   - ✅ `localhost`
   - ✅ `compartir-archivos-ucc.firebaseapp.com`
   - ✅ `compartir-archivos-ucc.web.app`

Si falta `localhost`, haz clic en **Add domain** y agrégalo.

## ✅ Paso 4: Verificar que la App Web está registrada

1. Ve a **Project Settings** → **Your apps**
2. Debe haber una app web registrada
3. Si no hay ninguna, haz clic en el ícono **</>** (Web)
4. Registra la app con un nombre (ej: "Universidad Cloud Web")
5. Copia las nuevas credenciales si se generan

## 🔄 Paso 5: Limpiar caché del navegador

Después de hacer cambios en Firebase:

1. **Cierra completamente el navegador** (no solo la pestaña)
2. **Abre el navegador nuevamente**
3. Ve a `http://localhost:3002`
4. Intenta iniciar sesión con Google

O puedes hacer:
- Presiona `Ctrl + Shift + Delete`
- Selecciona "Caché" o "Cookies"
- Limpia los datos
- Recarga la página

## ⚠️ Posibles Problemas Adicionales

### Si sigue fallando después de habilitar Google:

1. **Espera unos minutos** - A veces Firebase tarda en aplicar los cambios
2. **Verifica la consola del navegador** (F12) para ver errores adicionales
3. **Prueba en modo incógnito** - Para descartar problemas de caché

### Si el proyecto no existe:

1. Crea un nuevo proyecto en Firebase Console
2. Copia las nuevas credenciales
3. Actualiza `src/firebase/config.ts` con las nuevas credenciales

## 📝 Checklist Final

Antes de probar nuevamente, verifica:

- [ ] El proyecto `compartir-archivos-ucc` existe en Firebase Console
- [ ] Las credenciales en `src/firebase/config.ts` coinciden con Firebase Console
- [ ] Google Authentication está **Enabled** en Sign-in method
- [ ] `localhost` está en los dominios autorizados
- [ ] Has cerrado y vuelto a abrir el navegador
- [ ] Has recargado la página después de los cambios

