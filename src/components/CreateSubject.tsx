import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Alert, AlertDescription } from './ui/alert';
import { CheckCircle2, AlertCircle, BookOpen } from 'lucide-react';
import { createSubject } from '../firebase/firestore';
import { Career } from '../firebase/firestore';

interface CreateSubjectProps {
  careers: Career[];
  professorId: string;
  onSubjectCreated: (subjectId: string) => void;
}

export function CreateSubject({ careers, professorId, onSubjectCreated }: CreateSubjectProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedCareerId, setSelectedCareerId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{
    success: boolean;
    message: string;
  } | null>(null);

  // Eliminar duplicados por nombre (mantener solo una carrera por nombre)
  // Esto evita mostrar "Ingeniería de Sistemas" múltiples veces si hay entradas duplicadas
  const removeDuplicatesByName = (items: Career[]): Career[] => {
    const seen = new Map<string, Career>();
    items.forEach(item => {
      const nameLower = item.name.toLowerCase().trim();
      // Si no existe una carrera con este nombre, o si esta es más reciente, guardarla
      if (!seen.has(nameLower)) {
        seen.set(nameLower, item);
      }
    });
    return Array.from(seen.values());
  };

  const uniqueCareers = removeDuplicatesByName(careers);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name || !selectedCareerId) {
      setResult({
        success: false,
        message: 'Por favor completa todos los campos obligatorios'
      });
      return;
    }

    setIsLoading(true);
    setResult(null);

    try {
      const subjectId = await createSubject({
        name,
        careerId: selectedCareerId,
        professorId,
        description: description || ''
      });
      
      setResult({
        success: true,
        message: `Materia "${name}" creada exitosamente`
      });

      // Limpiar formulario
      setName('');
      setDescription('');
      setSelectedCareerId('');

      // Notificar inmediatamente al componente padre con el ID de la materia creada
      // Esto permite actualizar la lista y seleccionar la nueva materia
      onSubjectCreated(subjectId);
      
      // Limpiar mensaje después de un breve momento
      setTimeout(() => {
        setResult(null);
      }, 3000);

    } catch (error: any) {
      console.error('Error creating subject:', error);
      setResult({
        success: false,
        message: `Error al crear la materia: ${error.message || 'Error desconocido'}`
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="border-2 border-green-300 bg-green-50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-green-700">
          <BookOpen className="w-5 h-5" />
          Crear Nueva Materia
        </CardTitle>
        <CardDescription className="text-green-600">
          Como profesor, puedes crear nuevas materias para tus estudiantes
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="career">Carrera *</Label>
            <Select value={selectedCareerId} onValueChange={setSelectedCareerId}>
              <SelectTrigger>
                <SelectValue placeholder="Selecciona una carrera" />
              </SelectTrigger>
              <SelectContent>
                {uniqueCareers.map(career => (
                  <SelectItem key={career.id} value={career.id}>
                    {career.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="name">Nombre de la Materia *</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej: Programación Avanzada"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Descripción</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Descripción del contenido de la materia..."
              rows={3}
            />
          </div>

          {result && (
            <Alert variant={result.success ? 'default' : 'destructive'}>
              {result.success ? (
                <CheckCircle2 className="h-4 w-4" />
              ) : (
                <AlertCircle className="h-4 w-4" />
              )}
              <AlertDescription>
                {result.message}
              </AlertDescription>
            </Alert>
          )}

          <Button 
            type="submit" 
            disabled={isLoading || !name || !selectedCareerId}
            className="w-full bg-green-600 hover:bg-green-700"
          >
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                Creando...
              </>
            ) : (
              <>
                <BookOpen className="w-4 h-4 mr-2" />
                Crear Materia
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

