import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { CheckCircle2, AlertCircle, BookOpen } from 'lucide-react';
import { createSubject, getCareers, Career } from '../firebase/firestore';

interface SubjectCreatorProps {
  professorId: string;
  professorName: string;
}

export function SubjectCreator({ professorId, professorName }: SubjectCreatorProps) {
  const [careers, setCareers] = useState<Career[]>([]);
  const [selectedCareerId, setSelectedCareerId] = useState('');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingCareers, setIsLoadingCareers] = useState(true);
  const [result, setResult] = useState<{
    success: boolean;
    message: string;
  } | null>(null);

  useEffect(() => {
    loadCareers();
  }, []);

  const loadCareers = async () => {
    try {
      setIsLoadingCareers(true);
      const careersData = await getCareers();
      setCareers(careersData);
      if (careersData.length > 0 && !selectedCareerId) {
        setSelectedCareerId(careersData[0].id);
      }
    } catch (error) {
      console.error('Error loading careers:', error);
    } finally {
      setIsLoadingCareers(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim() || !selectedCareerId) {
      setResult({
        success: false,
        message: 'Por favor completa todos los campos requeridos'
      });
      return;
    }

    setIsLoading(true);
    setResult(null);

    try {
      const subjectId = await createSubject({
        name: name.trim(),
        careerId: selectedCareerId,
        professorId: professorId,
        description: description.trim() || `Materia: ${name.trim()}`
      });
      
      setResult({
        success: true,
        message: `Materia "${name}" creada exitosamente`
      });
      
      // Limpiar formulario
      setName('');
      setDescription('');
      
      // Recargar después de 1.5 segundos
      setTimeout(() => {
        window.location.reload();
      }, 1500);
    } catch (error: any) {
      setResult({
        success: false,
        message: `Error: ${error.message || 'No se pudo crear la materia'}`
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="border-2 border-dashed border-purple-300 bg-purple-50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-purple-700">
          <BookOpen className="w-5 h-5" />
          📚 Crear Nueva Materia
        </CardTitle>
        <CardDescription className="text-purple-600">
          Crea una nueva materia para una carrera existente
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="subject-career">Carrera *</Label>
            <Select 
              value={selectedCareerId} 
              onValueChange={setSelectedCareerId}
              disabled={isLoadingCareers}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecciona una carrera" />
              </SelectTrigger>
              <SelectContent>
                {careers.map(career => (
                  <SelectItem key={career.id} value={career.id}>
                    {career.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {careers.length === 0 && !isLoadingCareers && (
              <p className="text-xs text-amber-600">
                ⚠️ Primero debes crear una carrera
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="subject-name">Nombre de la Materia *</Label>
            <Input
              id="subject-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej: Programación Avanzada"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="subject-description">Descripción</Label>
            <Textarea
              id="subject-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Descripción de la materia..."
              rows={3}
            />
          </div>

          <div className="text-xs text-gray-500 bg-gray-100 p-2 rounded">
            <p>👤 Profesor asignado: <span className="font-semibold">{professorName}</span></p>
          </div>

          <Button
            type="submit"
            disabled={isLoading || !name.trim() || !selectedCareerId || careers.length === 0}
            className="w-full bg-purple-600 hover:bg-purple-700"
          >
            {isLoading ? 'Creando...' : '📚 Crear Materia'}
          </Button>

          {result && (
            <div
              className={`flex items-center space-x-2 p-3 rounded-lg ${
                result.success
                  ? 'bg-green-100 text-green-700'
                  : 'bg-red-100 text-red-700'
              }`}
            >
              {result.success ? (
                <CheckCircle2 className="w-5 h-5" />
              ) : (
                <AlertCircle className="w-5 h-5" />
              )}
              <span className="text-sm">{result.message}</span>
            </div>
          )}
        </form>
      </CardContent>
    </Card>
  );
}

