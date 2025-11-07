# 🚀 Guía de Scripts de Despliegue

## 📋 Scripts Disponibles

### 1. Scripts NPM (en `package.json`)

#### `npm run dev`
Inicia el servidor de desarrollo
```bash
npm run dev
```

#### `npm run build`
Compila el proyecto para producción
```bash
npm run build
```

#### `npm run deploy`
Compila y despliega directamente (desde cualquier rama)
```bash
npm run deploy
```
**Uso:** Cuando ya estás en `main` y solo quieres desplegar rápidamente.

#### `npm run deploy:prod`
Proceso completo: cambia a main, actualiza, compila y despliega
```bash
npm run deploy:prod
```
**Uso:** Para desplegar desde cualquier rama de forma segura.

#### `npm run preview`
Compila y previsualiza localmente antes de desplegar
```bash
npm run preview
```
Luego abre: `http://localhost:5000`

---

### 2. Scripts de PowerShell

#### `deploy.ps1` - Despliegue desde Main

Script completo que:
1. ✅ Verifica que estás en `main`
2. ✅ Actualiza desde GitHub
3. ✅ Compila el proyecto
4. ✅ Despliega a Firebase

**Uso:**
```powershell
.\deploy.ps1
```

**Cuándo usarlo:**
- Cuando ya estás en la rama `main`
- Cuando quieres un despliegue rápido y seguro
- Para despliegues de producción

---

#### `deploy-desarrollo.ps1` - Despliegue desde Rama de Desarrollo

Script que:
1. ✅ Verifica que la rama existe
2. ✅ Cambia a `main`
3. ✅ Actualiza `main` desde GitHub
4. ✅ Fusiona la rama de desarrollo a `main`
5. ✅ Sube los cambios a GitHub
6. ✅ Compila el proyecto
7. ✅ Despliega a Firebase

**Uso:**
```powershell
# Desde la rama develop (por defecto)
.\deploy-desarrollo.ps1

# Desde otra rama
.\deploy-desarrollo.ps1 -Branch feature/mi-funcionalidad
```

**Cuándo usarlo:**
- Cuando trabajas en una rama de desarrollo (`develop`, `feature/...`)
- Cuando quieres fusionar y desplegar en un solo paso
- Para automatizar el proceso completo

---

## 🎯 Flujos de Trabajo Recomendados

### Flujo 1: Desarrollo Simple (Solo Main)

```bash
# 1. Hacer cambios
# ... editar archivos ...

# 2. Guardar cambios
git add .
git commit -m "Descripción de cambios"
git push origin main

# 3. Desplegar
npm run deploy
# O
.\deploy.ps1
```

---

### Flujo 2: Desarrollo con Ramas

```bash
# 1. Crear rama de desarrollo
git checkout -b develop

# 2. Hacer cambios
# ... editar archivos ...

# 3. Guardar cambios
git add .
git commit -m "Nueva funcionalidad"
git push -u origin develop

# 4. Cuando esté listo, fusionar y desplegar
.\deploy-desarrollo.ps1
```

---

### Flujo 3: Feature Branch

```bash
# 1. Crear rama de feature
git checkout -b feature/nueva-funcionalidad

# 2. Desarrollar
# ... hacer cambios ...

# 3. Commit y push
git add .
git commit -m "Implementar nueva funcionalidad"
git push -u origin feature/nueva-funcionalidad

# 4. Fusionar y desplegar
.\deploy-desarrollo.ps1 -Branch feature/nueva-funcionalidad
```

---

## 📝 Ejemplos de Uso

### Ejemplo 1: Despliegue Rápido

Estás en `main`, hiciste cambios pequeños y quieres desplegar rápido:

```bash
git add .
git commit -m "Fix: corregir error de UI"
git push origin main
npm run deploy
```

---

### Ejemplo 2: Despliegue desde Develop

Trabajaste en `develop` y quieres fusionar y desplegar:

```bash
# Asegúrate de estar en develop
git checkout develop

# Guarda tus cambios
git add .
git commit -m "Agregar nueva funcionalidad"
git push origin develop

# Fusionar y desplegar
.\deploy-desarrollo.ps1
```

---

### Ejemplo 3: Previsualizar Antes de Desplegar

Quieres ver cómo se ve antes de desplegar:

```bash
npm run preview
```

Luego abre `http://localhost:5000` en tu navegador.

---

## ⚠️ Notas Importantes

### Permisos de PowerShell

Si PowerShell te da error de permisos al ejecutar scripts:

```powershell
# Ejecutar en PowerShell como administrador
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Verificar Estado Antes de Desplegar

Siempre es buena idea verificar:

```bash
# Ver estado de Git
git status

# Ver rama actual
git branch

# Ver cambios pendientes
git diff
```

---

## 🔍 Solución de Problemas

### Error: "No se puede ejecutar scripts"

**Solución:**
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Error: "La compilación falló"

**Solución:**
1. Verifica que no haya errores en el código
2. Ejecuta `npm run build` manualmente para ver el error
3. Corrige los errores y vuelve a intentar

### Error: "Firebase deploy falló"

**Solución:**
1. Verifica que estés autenticado: `firebase login`
2. Verifica que el proyecto esté configurado: `firebase use`
3. Revisa los logs de Firebase

### Error: "Conflictos al fusionar"

**Solución:**
1. Resuelve los conflictos manualmente
2. O usa: `git merge --abort` para cancelar
3. Luego resuelve los conflictos y vuelve a intentar

---

## 📊 Comparación de Scripts

| Script | Cuándo Usar | Ventajas |
|--------|-------------|----------|
| `npm run deploy` | Despliegue rápido desde main | Simple, rápido |
| `npm run deploy:prod` | Despliegue seguro desde cualquier rama | Automático, seguro |
| `.\deploy.ps1` | Despliegue con verificación | Interactivo, con mensajes |
| `.\deploy-desarrollo.ps1` | Fusionar y desplegar | Completo, automatizado |

---

## ✅ Checklist Antes de Desplegar

- [ ] He probado los cambios localmente (`npm run dev`)
- [ ] He compilado sin errores (`npm run build`)
- [ ] He hecho commit de todos los cambios
- [ ] He subido los cambios a GitHub
- [ ] Estoy en la rama correcta (o el script la cambiará)
- [ ] He revisado los cambios (`git log`)
- [ ] Estoy listo para desplegar

---

## 🎓 Buenas Prácticas

1. **Siempre prueba localmente primero**
   ```bash
   npm run dev
   ```

2. **Haz commits descriptivos**
   ```bash
   git commit -m "Agregar validación de formulario"
   # ✅ Bueno
   
   git commit -m "cambios"
   # ❌ Malo
   ```

3. **Usa ramas para features grandes**
   ```bash
   git checkout -b feature/nueva-funcionalidad
   ```

4. **Revisa antes de fusionar**
   ```bash
   git log main..develop
   ```

5. **Despliega desde main**
   - Nunca despliegues directamente desde ramas de desarrollo
   - Siempre fusiona a main primero

---

**¡Ahora tienes scripts automatizados para desplegar fácilmente! 🚀**

