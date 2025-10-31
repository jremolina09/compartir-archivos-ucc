# 🔥 Cómo Acceder a Firebase Console y Encontrar Tu Proyecto

## Paso 1: Acceder a Firebase Console

1. Abre tu navegador web (Chrome, Firefox, Edge, etc.)
2. Ve a: **https://console.firebase.google.com**
3. Si te pide iniciar sesión, usa tu cuenta de **Google** (la misma con la que creaste el proyecto Firebase)

## Paso 2: Ver Tus Proyectos

Una vez que inicies sesión, verás:

### Opción A: Si tienes proyectos
- Verás una lista de todos tus proyectos de Firebase
- Busca el proyecto llamado: **`compartir-archivos-ucc`**
- Haz clic en el proyecto para abrirlo

### Opción B: Si no ves proyectos o la lista está vacía
- Significa que no has creado el proyecto aún
- Ve al **Paso 3** para crear el proyecto

### Opción C: Si no recuerdas el nombre exacto
- Los proyectos se muestran en tarjetas
- Revisa todos los proyectos de la lista
- El nombre debería ser similar a "compartir-archivos-ucc" o "compartir archivos ucc"

## Paso 3: Crear el Proyecto (Si No Existe)

Si NO encuentras el proyecto **`compartir-archivos-ucc`**:

1. Haz clic en el botón **"Agregar proyecto"** o **"Add project"**
2. Ingresa el nombre: **`compartir-archivos-ucc`**
3. Sigue las instrucciones:
   - Opcionalmente puedes desactivar Google Analytics
   - Haz clic en **"Crear proyecto"** o **"Create project"**
4. Espera a que se cree el proyecto (puede tardar unos segundos)

## Paso 4: Obtener las Credenciales (Después de Encontrar/Crear el Proyecto)

Una vez que estés DENTRO del proyecto:

1. Haz clic en el **ícono de engranaje ⚙️** en la parte superior izquierda
2. Selecciona **"Project settings"** o **"Configuración del proyecto"**
3. Desplázate hacia abajo hasta la sección **"Your apps"** o **"Tus apps"**
4. Si NO hay una app web registrada:
   - Haz clic en el ícono **`</>`** (para Web)
   - Ingresa un nombre para la app (ej: "Universidad Cloud")
   - Haz clic en **"Registrar app"** o **"Register app"**
5. Se mostrarán las credenciales (configuración de Firebase)
6. Copia estas credenciales y compáralas con las que están en `src/firebase/config.ts`

## Paso 5: Verificar las Credenciales Actuales

Las credenciales que tienes en el código son:

```typescript
projectId: "compartir-archivos-ucc"
apiKey: "AIzaSyAXGU9UWeoUdA0HhP7ng2iAXcMnbDOK8qU"
authDomain: "compartir-archivos-ucc.firebaseapp.com"
```

**En Firebase Console, verifica que:**
- El **projectId** en Firebase Console coincida con el del código
- Si no coincide, necesitas actualizar las credenciales en `src/firebase/config.ts`

## 📍 Ubicación de las Opciones en Firebase Console

Cuando estés DENTRO de tu proyecto, verás un menú lateral con estas opciones:

```
🏠 Overview (Resumen)
📊 Analytics (si está habilitado)
🔐 Authentication ← AQUÍ configuras Google Sign-in
🗄️ Firestore Database ← Para la base de datos
📦 Storage ← Para archivos
⚙️ Project Settings ← Aquí están las credenciales
```

## 🆘 Si No Puedes Acceder

### Problema: "No recuerdo con qué cuenta de Google creé el proyecto"
**Solución:** 
- Intenta con todas tus cuentas de Google
- O crea un nuevo proyecto con la cuenta actual

### Problema: "El proyecto no existe o fue eliminado"
**Solución:**
- Crea un nuevo proyecto con el nombre `compartir-archivos-ucc`
- Obtén las nuevas credenciales
- Actualiza `src/firebase/config.ts` con las nuevas credenciales

### Problema: "No sé qué proyecto es el correcto"
**Solución:**
- Revisa todos tus proyectos
- El proyecto correcto debería tener el nombre `compartir-archivos-ucc`
- Si no lo encuentras, es mejor crear uno nuevo

## ✅ Checklist

- [ ] Accedí a https://console.firebase.google.com
- [ ] Inicié sesión con mi cuenta de Google
- [ ] Encontré el proyecto `compartir-archivos-ucc` (o lo creé)
- [ ] Estoy DENTRO del proyecto (veo el menú lateral)
- [ ] Puedo ver **Project Settings** (Configuración del proyecto)

