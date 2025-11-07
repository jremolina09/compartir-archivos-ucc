# Script de Despliegue desde Rama de Desarrollo
# Este script fusiona una rama de desarrollo a main y despliega

param(
    [string]$Branch = "develop"
)

Write-Host "🚀 Iniciando despliegue desde rama de desarrollo..." -ForegroundColor Cyan
Write-Host ""

# Verificar que estamos en el directorio correcto
if (-not (Test-Path "package.json")) {
    Write-Host "❌ Error: No se encontró package.json." -ForegroundColor Red
    exit 1
}

# Paso 1: Verificar que la rama existe
Write-Host "📋 Paso 1: Verificando rama '$Branch'..." -ForegroundColor Yellow
$branchExists = git branch --list $Branch
if (-not $branchExists) {
    Write-Host "❌ Error: La rama '$Branch' no existe." -ForegroundColor Red
    Write-Host "   Ramas disponibles:" -ForegroundColor Gray
    git branch
    exit 1
}

# Paso 2: Cambiar a main
Write-Host ""
Write-Host "🔄 Paso 2: Cambiando a la rama main..." -ForegroundColor Yellow
git checkout main
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Error al cambiar a main." -ForegroundColor Red
    exit 1
}

# Paso 3: Actualizar main
Write-Host ""
Write-Host "📥 Paso 3: Actualizando main desde GitHub..." -ForegroundColor Yellow
git pull origin main

# Paso 4: Fusionar la rama de desarrollo
Write-Host ""
Write-Host "🔀 Paso 4: Fusionando '$Branch' a main..." -ForegroundColor Yellow
git merge $Branch
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Error: Hubo conflictos al fusionar. Resuélvelos manualmente." -ForegroundColor Red
    exit 1
}

# Paso 5: Subir cambios a GitHub
Write-Host ""
Write-Host "📤 Paso 5: Subiendo cambios a GitHub..." -ForegroundColor Yellow
git push origin main
if ($LASTEXITCODE -ne 0) {
    Write-Host "⚠️  Advertencia: No se pudieron subir los cambios a GitHub." -ForegroundColor Yellow
    $continue = Read-Host "¿Deseas continuar con el despliegue de todas formas? (s/n)"
    if ($continue -ne "s" -and $continue -ne "S") {
        exit 1
    }
}

# Paso 6: Compilar
Write-Host ""
Write-Host "🔨 Paso 6: Compilando el proyecto..." -ForegroundColor Yellow
npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Error: La compilación falló." -ForegroundColor Red
    exit 1
}

# Paso 7: Desplegar
Write-Host ""
Write-Host "☁️  Paso 7: Desplegando a Firebase..." -ForegroundColor Yellow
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
Write-Host ""

