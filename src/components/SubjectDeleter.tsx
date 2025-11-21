import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from './ui/alert-dialog';
import { CheckCircle, AlertCircle, Trash2 } from 'lucide-react';
import { deleteAllSubjects } from '../firebase/firestore';
import { toast } from 'sonner';

export function SubjectDeleter() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{
    success: boolean;
    message: string;
    count?: number;
  } | null>(null);

  const handleDeleteAllSubjects = async () => {
    setIsLoading(true);
    setResult(null);

    try {
      console.log('🗑️ Iniciando eliminación de todas las materias...');
      const deletedCount = await deleteAllSubjects();
      console.log(`✅ ${deletedCount} materias eliminadas`);
      
      setResult({
        success: true,
        message: `¡Todas las materias han sido eliminadas exitosamente!`,
        count: deletedCount
      });
      
      toast.success(`${deletedCount} materias eliminadas`);
      
      // Recargar la página después de 2 segundos
      setTimeout(() => {
        window.location.reload();
      }, 2000);
    } catch (error) {
      console.error('❌ Error al eliminar materias:', error);
      const errorMessage = error instanceof Error ? error.message : 'Error desconocido';
      setResult({
        success: false,
        message: `Error: ${errorMessage}. Revisa la consola del navegador (F12) para más detalles.`
      });
      toast.error('Error al eliminar materias');
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md border-2 border-dashed border-red-300 bg-red-50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-red-700">
          <Trash2 className="w-5 h-5" />
          ⚠️ Eliminar Todas las Materias
        </CardTitle>
        <CardDescription className="text-red-600">
          Esta acción eliminará TODAS las materias de la base de datos. Esta acción no se puede deshacer.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button 
              variant="destructive"
              disabled={isLoading}
              className="w-full"
            >
              {isLoading ? '⏳ Eliminando...' : '🗑️ Eliminar Todas las Materias'}
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
              <AlertDialogDescription>
                Esta acción eliminará <strong>TODAS</strong> las materias de la base de datos.
                <br /><br />
                <strong className="text-red-600">Esta acción no se puede deshacer.</strong>
                <br /><br />
                También se eliminarán automáticamente:
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>Inscripciones relacionadas (enrollments)</li>
                  <li>Actividades asociadas (assignments)</li>
                  <li>Trabajos entregados (submissions)</li>
                  <li>Archivos relacionados</li>
                </ul>
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancelar</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDeleteAllSubjects}
                className="bg-red-600 hover:bg-red-700"
              >
                Sí, eliminar todas
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        
        {result && (
          <Alert variant={result.success ? 'default' : 'destructive'}>
            {result.success ? (
              <CheckCircle className="h-4 w-4" />
            ) : (
              <AlertCircle className="h-4 w-4" />
            )}
            <AlertDescription>
              {result.message}
              {result.success && result.count !== undefined && (
                <div className="mt-2 text-sm">
                  <p>✅ {result.count} materias eliminadas</p>
                  <p className="mt-2 text-blue-600 font-semibold">🔄 Recargando página...</p>
                </div>
              )}
            </AlertDescription>
          </Alert>
        )}

        <div className="text-xs text-gray-500 space-y-1">
          <p>⚠️ Advertencia:</p>
          <p>• Esta acción es permanente</p>
          <p>• Se recomienda hacer un backup antes</p>
          <p>• Puede afectar inscripciones y actividades</p>
        </div>
      </CardContent>
    </Card>
  );
}




