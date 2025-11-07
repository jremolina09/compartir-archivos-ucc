# 🚀 Comandos Paso a Paso - Firebase Hosting

## 📋 Secuencia Completa de Comandos

### Paso 1: Login en Firebase (Si no lo has hecho)
```bash
firebase login
```
- Se abrirá tu navegador
- Inicia sesión con tu cuenta de Google
- Autoriza Firebase CLI

---

### Paso 2: Inicializar Firebase Hosting

```bash
firebase init hosting
```

**Preguntas que te hará y cómo responder:**

#### Pregunta 1: Seleccionar proyecto
```
? Please select an option: (Use arrow keys)
❯ Use an existing project
  Create a new project
  Add Firebase to an existing Google Cloud Platform project
  Don't set up a default project
```

**RESPUESTA:** 
- Presiona la flecha ⬇️ para seleccionar `Use an existing project`
- Presiona Enter

#### Pregunta 2: Elegir proyecto existente
```
? Select a default Firebase project for this directory:
❯ compartir-archivos-ucc
```

**RESPUESTA:**
- Si ves `compartir-archivos-ucc`, presiona Enter
- Si no lo ves, usa las flechas para buscarlo

#### Pregunta 3: Directorio público
```
? What do you want to use as your public directory? (public)
```

**RESPUESTA IMPORTANTE:**
```
build
```
- Escribe: `build` (sin comillas)
- Presiona Enter

#### Pregunta 4: Configurar como SPA
```
? Configure as a single-page app (rewrite all urls to /index.html)? (y/N)
```

**RESPUESTA:**
```
y
```
- Escribe: `y` (minúscula)
- Presiona Enter

#### Pregunta 5: GitHub (Opcional)
```
? Set up automatic builds and deploys with GitHub? (y/N)
```

**RESPUESTA:**
```
N
```
- Escribe: `N` (mayúscula) o simplemente presiona Enter
- Esto lo puedes configurar después

#### Pregunta 6: Sobrescribir index.html
```
? File public/index.html already exists. Overwrite? (y/N)
```

**RESPUESTA:**
```
N
```
- Escribe: `N` (mayúscula) o presiona Enter
- No queremos sobrescribir nuestro index.html

---

### Paso 3: Compilar el Proyecto

```bash
npm run build
```

**Espera a que termine.** Verás algo como:
```
✓ built in 15.23s
```

---

### Paso 4: Verificar que existe la carpeta build

```bash
# En Windows PowerShell:
dir build

# O en CMD:
dir build
```

**Debes ver:**
- `index.html`
- Carpeta `assets/`

---

### Paso 5: Desplegar a Firebase

```bash
firebase deploy --only hosting
```

**Verás algo como:**
```
✔ Deploy complete!

Hosting URL: https://compartir-archivos-ucc.web.app
```

---

## 🔍 Resumen de Respuestas Rápidas

Cuando Firebase CLI te pregunte:

| Pregunta | Respuesta |
|----------|-----------|
| Allow Firebase to collect...? | `Y` |
| Please select an option | `Use an existing project` (flecha ⬇️ + Enter) |
| Select a default Firebase project | `compartir-archivos-ucc` (Enter) |
| What do you want to use as your public directory? | `build` |
| Configure as a single-page app? | `y` |
| Set up automatic builds with GitHub? | `N` |
| Overwrite index.html? | `N` |

---

## ⚠️ Si Algo Sale Mal

### Error: "No se encuentra el proyecto"
```bash
# Lista tus proyectos
firebase projects:list

# Selecciona el proyecto manualmente
firebase use compartir-archivos-ucc
```

### Error: "No existe la carpeta build"
```bash
# Compila primero
npm run build

# Verifica
dir build
```

### Error: "Permission denied"
```bash
# Vuelve a hacer login
firebase login

# Verifica que estés autenticado
firebase projects:list
```

---

## ✅ Checklist Final

- [ ] `firebase login` - Completado
- [ ] `firebase init hosting` - Completado con respuestas correctas
- [ ] `npm run build` - Proyecto compilado
- [ ] `dir build` - Carpeta build existe
- [ ] `firebase deploy --only hosting` - Desplegado
- [ ] URL funcionando en el navegador

---

## 🎯 Comandos en Orden (Copia y Pega)

```bash
# 1. Login (si no lo has hecho)
firebase login

# 2. Inicializar hosting
firebase init hosting

# 3. Compilar
npm run build

# 4. Desplegar
firebase deploy --only hosting
```

---

**¡Listo! Sigue estos pasos y tu aplicación estará en línea 🚀**

