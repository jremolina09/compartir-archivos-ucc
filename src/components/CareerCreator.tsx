import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { CheckCircle2, AlertCircle, GraduationCap } from 'lucide-react';
import { createCareer } from '../firebase/firestore';

export function CareerCreator() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{
    success: boolean;
    message: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim()) {
      setResult({
        success: false,
        message: 'El nombre de la carrera es requerido'
      });
      return;
    }

    setIsLoading(true);
    setResult(null);

    try {
      const careerId = await createCareer({
        name: name.trim(),
        description: description.trim() || `Carrera: ${name.trim()}`
      });
      
      setResult({
        success: true,
        message: `Carrera "${name}" creada exitosamente`
      });
      
      // Limpiar formulario
      setName('');
      setDescription('');
      
      // Recargar después de 1 segundo
      setTimeout(() => {
        window.location.reload();
      }, 1500);
    } catch (error: any) {
      setResult({
        success: false,
        message: `Error: ${error.message || 'No se pudo crear la carrera'}`
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="border-2 border-dashed border-green-300 bg-green-50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-green-700">
          <GraduationCap className="w-5 h-5" />
          🎓 Crear Nueva Carrera
        </CardTitle>
        <CardDescription className="text-green-600">
          Crea una nueva carrera para tu universidad
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="career-name">Nombre de la Carrera *</Label>
            <Input
              id="career-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej: Ingeniería en Software"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="career-description">Descripción</Label>
            <Textarea
              id="career-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Descripción de la carrera..."
              rows={3}
            />
          </div>

          <Button
            type="submit"
            disabled={isLoading || !name.trim()}
            className="w-full bg-green-600 hover:bg-green-700"
          >
            {isLoading ? 'Creando...' : '🎓 Crear Carrera'}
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

