# 🌿 Guía de Ramas en Git y Despliegue a Producción

## 📋 Conceptos Básicos

### ¿Qué es una rama en Git?

Una **rama (branch)** es una línea independiente de desarrollo. Te permite:
- Trabajar en nuevas funcionalidades sin afectar el código principal
- Experimentar sin riesgo
- Mantener el código de producción estable

### Estructura Típica

```
main (rama principal - producción)
  │
  ├── develop (rama de desarrollo)
  │
  └── feature/nueva-funcionalidad (rama de trabajo)
```

---

## 🔍 Verificar Estado Actual

### 1. Ver en qué rama estás

```bash
git branch
```

El asterisco (*) indica la rama actual:
```
* main
```

### 2. Ver todas las ramas (incluyendo remotas)

```bash
git branch -a
```

### 3. Ver el estado de tu repositorio

```bash
git status
```

---

## 🌿 Crear y Trabajar con Ramas

### Opción 1: Crear una Nueva Rama para Desarrollo

#### Paso 1: Crear y cambiar a la nueva rama

```bash
# Crear y cambiar a la nueva rama en un solo comando
git checkout -b develop
```

O con el comando moderno:
```bash
git switch -c develop
```

#### Paso 2: Verificar que estás en la nueva rama

```bash
git branch
```

Deberías ver:
```
  main
* develop
```

#### Paso 3: Hacer cambios y commit

```bash
# Hacer tus cambios en el código...

# Agregar cambios
git add .

# Hacer commit
git commit -m "Descripción de los cambios"
```

#### Paso 4: Subir la rama a GitHub

```bash
# Primera vez (establecer upstream)
git push -u origin develop

# Siguientes veces
git push
```

---

### Opción 2: Crear una Rama para una Funcionalidad Específica

```bash
# Crear rama para una nueva funcionalidad
git checkout -b feature/mejorar-dashboard

# O para corregir un bug
git checkout -b fix/error-autenticacion
```

**Convención de nombres:**
- `feature/` - Para nuevas funcionalidades
- `fix/` - Para correcciones de bugs
- `hotfix/` - Para correcciones urgentes en producción
- `refactor/` - Para refactorización de código

---

## 🔄 Trabajar con Ramas

### Cambiar entre Ramas

```bash
# Cambiar a la rama main
git checkout main

# O con el comando moderno
git switch main

# Cambiar a otra rama
git switch develop
```

### Ver Diferencias entre Ramas

```bash
# Ver qué hay en develop que no está en main
git diff main..develop

# Ver commits en develop que no están en main
git log main..develop
```

---

## 🔀 Fusionar Cambios (Merge)

### Escenario: Fusionar `develop` a `main`

#### Paso 1: Cambiar a la rama principal

```bash
git checkout main
```

#### Paso 2: Asegurarte de tener la última versión

```bash
git pull origin main
```

#### Paso 3: Fusionar la rama de desarrollo

```bash
git merge develop
```

#### Paso 4: Resolver conflictos (si los hay)

Si hay conflictos, Git te indicará. Edita los archivos y luego:

```bash
git add .
git commit -m "Merge develop into main"
```

#### Paso 5: Subir los cambios a GitHub

```bash
git push origin main
```

---

## 🚀 Desplegar a Producción

### Proceso Completo

#### 1. Asegúrate de estar en la rama correcta

```bash
git checkout main
git pull origin main
```

#### 2. Compilar el proyecto

```bash
npm run build
```

#### 3. Desplegar a Firebase

```bash
firebase deploy --only hosting
```

---

## 📝 Flujo de Trabajo Recomendado

### Para Desarrollo Normal

```bash
# 1. Crear rama de desarrollo
git checkout -b develop

# 2. Hacer cambios
# ... editar archivos ...

# 3. Agregar y commitear
git add .
git commit -m "Agregar nueva funcionalidad X"

# 4. Subir a GitHub
git push -u origin develop

# 5. Cuando esté listo, fusionar a main
git checkout main
git merge develop
git push origin main

# 6. Desplegar a producción
npm run build
firebase deploy --only hosting
```

### Para una Funcionalidad Específica

```bash
# 1. Crear rama de feature
git checkout -b feature/nueva-funcionalidad

# 2. Desarrollar
# ... hacer cambios ...

# 3. Commit y push
git add .
git commit -m "Implementar nueva funcionalidad"
git push -u origin feature/nueva-funcionalidad

# 4. Cuando esté listo, fusionar a develop o main
git checkout main
git merge feature/nueva-funcionalidad
git push origin main

# 5. Desplegar
npm run build
firebase deploy --only hosting

# 6. (Opcional) Eliminar la rama después de fusionar
git branch -d feature/nueva-funcionalidad
git push origin --delete feature/nueva-funcionalidad
```

---

## 🔧 Comandos Útiles

### Ver Historial de Commits

```bash
# Ver commits de la rama actual
git log

# Ver commits de forma compacta
git log --oneline

# Ver commits con gráfico de ramas
git log --oneline --graph --all
```

### Deshacer Cambios

```bash
# Descartar cambios no guardados
git checkout -- archivo.txt

# Descartar todos los cambios
git reset --hard

# Deshacer último commit (mantener cambios)
git reset --soft HEAD~1
```

### Ver Diferencias

```bash
# Ver cambios no guardados
git diff

# Ver cambios en staging
git diff --staged

# Ver diferencias entre ramas
git diff main..develop
```

---

## ⚠️ Buenas Prácticas

### 1. **Nunca trabajes directamente en `main`**

Siempre crea una rama para hacer cambios:
```bash
git checkout -b mi-rama
```

### 2. **Haz commits frecuentes y descriptivos**

```bash
git commit -m "Agregar validación de formulario de login"
# ✅ Bueno

git commit -m "cambios"
# ❌ Malo
```

### 3. **Sincroniza antes de fusionar**

```bash
git checkout main
git pull origin main
git merge develop
```

### 4. **Prueba antes de desplegar**

```bash
# Probar localmente
npm run dev

# Compilar y verificar
npm run build

# Solo entonces desplegar
firebase deploy --only hosting
```

---

## 🎯 Script de Despliegue Automático

Puedes crear un script para automatizar el proceso. Agrega esto a `package.json`:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "deploy": "npm run build && firebase deploy --only hosting",
    "deploy:prod": "git checkout main && git pull origin main && npm run build && firebase deploy --only hosting"
  }
}
```

Luego simplemente ejecuta:
```bash
npm run deploy:prod
```

---

## 📊 Resumen de Comandos Esenciales

| Acción | Comando |
|--------|---------|
| Ver ramas | `git branch` |
| Crear rama | `git checkout -b nombre-rama` |
| Cambiar rama | `git checkout nombre-rama` |
| Ver estado | `git status` |
| Agregar cambios | `git add .` |
| Hacer commit | `git commit -m "mensaje"` |
| Subir rama | `git push -u origin nombre-rama` |
| Fusionar ramas | `git merge nombre-rama` |
| Compilar | `npm run build` |
| Desplegar | `firebase deploy --only hosting` |

---

## 🔐 Proteger la Rama Main (Opcional)

Si quieres proteger `main` en GitHub:

1. Ve a tu repositorio en GitHub
2. Settings → Branches
3. Add rule para `main`
4. Marca "Require pull request before merging"
5. Marca "Require status checks to pass"

Esto obligará a usar Pull Requests antes de fusionar a `main`.

---

## ✅ Checklist para Desplegar

Antes de desplegar a producción:

- [ ] Estoy en la rama `main`
- [ ] He hecho `git pull` para tener la última versión
- [ ] He probado los cambios localmente (`npm run dev`)
- [ ] He compilado sin errores (`npm run build`)
- [ ] He revisado los cambios (`git log`)
- [ ] Estoy listo para desplegar (`firebase deploy --only hosting`)

---

## 🆘 Solución de Problemas

### Error: "Your branch is ahead of origin/main"

```bash
# Subir tus cambios
git push origin main
```

### Error: "Your branch is behind origin/main"

```bash
# Actualizar tu rama local
git pull origin main
```

### Error: "Merge conflict"

1. Abre los archivos con conflictos
2. Busca las marcas `<<<<<<<`, `=======`, `>>>>>>>`
3. Resuelve manualmente
4. `git add .`
5. `git commit`

### Deshacer un merge

```bash
git reset --hard HEAD~1
```

---

**¡Ahora estás listo para trabajar con ramas y desplegar a producción de forma profesional! 🚀**

