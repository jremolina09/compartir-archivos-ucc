import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';
import { CheckCircle, AlertCircle, Database } from 'lucide-react';
import { seedData } from '../utils/seedData';

export function DataSeeder() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{
    success: boolean;
    message: string;
    data?: any;
  } | null>(null);

  const handleSeedData = async () => {
    setIsLoading(true);
    setResult(null);

    try {
      console.log('🚀 Iniciando creación de datos de prueba...');
      const data = await seedData();
      console.log('✅ Datos creados:', data);
      setResult({
        success: true,
        message: 'Datos de prueba creados exitosamente!',
        data
      });
      // Recargar la página después de 3 segundos para mostrar los datos
      setTimeout(() => {
        window.location.reload();
      }, 3000);
    } catch (error) {
      console.error('❌ Error al crear datos:', error);
      const errorMessage = error instanceof Error ? error.message : 'Error desconocido';
      const errorDetails = error instanceof Error ? error.stack : String(error);
      console.error('Detalles del error:', errorDetails);
      setResult({
        success: false,
        message: `Error: ${errorMessage}. Revisa la consola del navegador (F12) para más detalles.`
      });
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md border-2 border-dashed border-blue-300 bg-blue-50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-blue-700">
          <Database className="w-5 h-5" />
          🚀 Primer Paso: Crear Datos de Prueba
        </CardTitle>
        <CardDescription className="text-blue-600">
          Para comenzar a usar la aplicación, necesitas crear algunas carreras y materias de ejemplo.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button 
          onClick={handleSeedData} 
          disabled={isLoading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white"
        >
          {isLoading ? '⏳ Creando datos...' : '🎯 Crear Datos de Prueba'}
        </Button>
        
        <div className="text-xs text-gray-600 text-center">
          <p>💡 Abre la consola del navegador (F12) para ver el progreso</p>
        </div>

        {result && (
          <Alert variant={result.success ? 'default' : 'destructive'}>
            {result.success ? (
              <CheckCircle className="h-4 w-4" />
            ) : (
              <AlertCircle className="h-4 w-4" />
            )}
            <AlertDescription>
              {result.message}
              {result.success && result.data && (
                <div className="mt-2 text-sm">
                  <p>✅ {result.data.careers.length} carreras creadas</p>
                  <p>✅ {result.data.subjects.length} materias creadas</p>
                  <p>✅ {result.data.notifications} notificaciones creadas</p>
                  <p className="mt-2 text-blue-600 font-semibold">🔄 Recargando página...</p>
                </div>
              )}
            </AlertDescription>
          </Alert>
        )}

        <div className="text-xs text-gray-500 space-y-1">
          <p>📚 Se crearán:</p>
          <p>• 3 carreras (Sistemas, Industrial, Administración)</p>
          <p>• 7 materias distribuidas</p>
          <p>• Notificaciones de ejemplo</p>
        </div>
      </CardContent>
    </Card>
  );
}
