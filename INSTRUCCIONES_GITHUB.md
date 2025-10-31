# 📤 Instrucciones para Subir a GitHub

## ✅ Información Configurada

- **Repositorio GitHub**: https://github.com/jremolina09/compartir-archivos-ucc
- **Usuario**: jremolina09
- **Email**: jhonptt9@gmail.com
- **Nombre**: Jhonatan Remolina

## 🚀 Pasos Rápidos

### Opción 1: Usar el Script Automático

1. **Ejecuta el archivo** `SUBIR_A_GITHUB.bat` (doble clic)
2. Luego ejecuta manualmente:
   ```bash
   git push -u origin main
   ```

### Opción 2: Comandos Manuales en CMD

**Abre CMD (Símbolo del sistema)** en la carpeta del proyecto (`C:\Users\PC\Downloads\universidad-cloud`) y ejecuta:

```bash
# 1. Configurar Git (solo primera vez)
git config --global user.name "Jhonatan Remolina"
git config --global user.email "jhonptt9@gmail.com"

# 2. Inicializar repositorio
git init

# 3. Agregar todos los archivos
git add .

# 4. Crear primer commit
git commit -m "Initial commit: Universidad Cloud - Plataforma de gestion academica"

# 5. Configurar rama principal
git branch -M main

# 6. Conectar con GitHub
git remote add origin https://github.com/jremolina09/compartir-archivos-ucc.git

# 7. SUBIR EL CÓDIGO (esto te pedirá autenticación)
git push -u origin main
```

## 🔐 Autenticación en GitHub

Cuando ejecutes `git push`, te pedirá autenticación:

### Opción A: Personal Access Token (Recomendado)

1. Ve a GitHub.com → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Clic en "Generate new token (classic)"
3. Nombre: `universidad-cloud`
4. Permisos: Marca **repo** (todos los permisos)
5. Genera y **copia el token** (solo se muestra una vez)
6. Cuando Git pida contraseña, pega el token

### Opción B: Credenciales de GitHub

- Usuario: `jremolina09`
- Contraseña: Tu contraseña de GitHub (o Personal Access Token)

## ✅ Verificar

Después de subir, ve a: https://github.com/jremolina09/compartir-archivos-ucc

Deberías ver todos tus archivos del proyecto.

## 📝 Notas Importantes

- ✅ El `.gitignore` está configurado (no subirá `node_modules/`, `build/`, etc.)
- ✅ Las credenciales de Firebase están visibles en `src/firebase/config.ts` 
  - Si el repo es público, considera hacerlo privado o usar variables de entorno
- ✅ Ya no hay componentes de prueba (DataSeeder, SubjectDeleter removidos del Dashboard)

## 🔄 Para Futuros Cambios

Después del primer push, para subir cambios futuros:

```bash
git add .
git commit -m "Descripción de los cambios"
git push
```

