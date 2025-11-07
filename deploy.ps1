# Script de Despliegue Automático - Universidad Cloud
# Este script automatiza el proceso completo de despliegue a producción

Write-Host "🚀 Iniciando proceso de despliegue..." -ForegroundColor Cyan
Write-Host ""

# Verificar que estamos en el directorio correcto
if (-not (Test-Path "package.json")) {
    Write-Host "❌ Error: No se encontró package.json. Asegúrate de estar en la raíz del proyecto." -ForegroundColor Red
    exit 1
}

# Paso 1: Verificar rama actual
Write-Host "📋 Paso 1: Verificando rama actual..." -ForegroundColor Yellow
$currentBranch = git branch --show-current
Write-Host "   Rama actual: $currentBranch" -ForegroundColor Gray

if ($currentBranch -ne "main") {
    Write-Host "⚠️  Advertencia: No estás en la rama 'main'. Cambiando a main..." -ForegroundColor Yellow
    git checkout main
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Error al cambiar a la rama main." -ForegroundColor Red
        exit 1
    }
}

# Paso 2: Actualizar desde GitHub
Write-Host ""
Write-Host "📥 Paso 2: Actualizando desde GitHub..." -ForegroundColor Yellow
git pull origin main
if ($LASTEXITCODE -ne 0) {
    Write-Host "⚠️  Advertencia: Hubo un problema al actualizar desde GitHub." -ForegroundColor Yellow
    $continue = Read-Host "¿Deseas continuar de todas formas? (s/n)"
    if ($continue -ne "s" -and $continue -ne "S") {
        exit 1
    }
}

# Paso 3: Compilar el proyecto
Write-Host ""
Write-Host "🔨 Paso 3: Compilando el proyecto..." -ForegroundColor Yellow
npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Error: La compilación falló." -ForegroundColor Red
    exit 1
}
Write-Host "✅ Compilación exitosa" -ForegroundColor Green

# Paso 4: Verificar que existe la carpeta build
if (-not (Test-Path "build")) {
    Write-Host "❌ Error: No se encontró la carpeta 'build' después de compilar." -ForegroundColor Red
    exit 1
}

# Paso 5: Desplegar a Firebase
Write-Host ""
Write-Host "☁️  Paso 4: Desplegando a Firebase Hosting..." -ForegroundColor Yellow
firebase deploy --only hosting
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Error: El despliegue falló." -ForegroundColor Red
    exit 1
}

# Éxito
Write-Host ""
Write-Host "✅ ¡Despliegue completado exitosamente!" -ForegroundColor Green
Write-Host ""
Write-Host "🌐 Tu aplicación está disponible en:" -ForegroundColor Cyan
Write-Host "   https://compartir-archivos-ucc.web.app" -ForegroundColor White
Write-Host "   https://compartir-archivos-ucc.firebaseapp.com" -ForegroundColor White
Write-Host ""

