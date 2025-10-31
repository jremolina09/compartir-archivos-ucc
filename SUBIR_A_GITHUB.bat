@echo off
chcp 65001 >nul
echo ========================================
echo   SUBIENDO PROYECTO A GITHUB
echo ========================================
echo.

REM Cambiar al directorio del proyecto
cd /d "%~dp0"

REM Configurar Git (solo primera vez)
echo [1/7] Configurando Git...
git config --global user.name "Jhonatan Remolina"
if errorlevel 1 (
    echo ERROR: Git no esta instalado o no esta en el PATH
    echo Por favor, reinicia CMD despues de instalar Git
    pause
    exit /b 1
)
git config --global user.email "jhonptt9@gmail.com"
echo [OK] Git configurado
echo.

REM Inicializar repositorio
echo [2/7] Inicializando repositorio Git...
git init
echo [OK] Repositorio inicializado
echo.

REM Agregar archivos
echo [3/7] Agregando archivos...
git add .
echo [OK] Archivos agregados
echo.

REM Primer commit
echo [4/7] Creando primer commit...
git commit -m "Initial commit: Universidad Cloud - Plataforma de gestion academica"
echo [OK] Commit creado
echo.

REM Renombrar rama a main
echo [5/7] Configurando rama main...
git branch -M main
echo [OK] Rama configurada
echo.

REM Verificar si ya existe el remote
echo [6/7] Configurando repositorio remoto...
git remote remove origin 2>nul
git remote add origin https://github.com/jremolina09/compartir-archivos-ucc.git
echo [OK] Repositorio remoto configurado
echo.

echo ========================================
echo   LISTO PARA SUBIR
echo ========================================
echo.
echo [7/7] Subiendo a GitHub...
echo.
git push -u origin main
echo.
if errorlevel 1 (
    echo.
    echo ========================================
    echo   ERROR EN LA AUTENTICACION
    echo ========================================
    echo.
    echo Si te pide autenticacion:
    echo 1. Usuario: jremolina09
    echo 2. Contrasena: Tu Personal Access Token de GitHub
    echo.
    echo Para crear un token:
    echo GitHub.com -^> Settings -^> Developer settings -^> Personal access tokens
    echo.
) else (
    echo.
    echo ========================================
    echo   EXITO! Codigo subido a GitHub
    echo ========================================
    echo.
    echo Repositorio: https://github.com/jremolina09/compartir-archivos-ucc
    echo.
)
pause

