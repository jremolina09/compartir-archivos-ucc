import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { checkEmailWithDifferentRole } from '../firebase/auth';

interface Career {
  id: string;
  name: string;
}

interface ProfileSetupProps {
  careers: Career[];
  initialName?: string;
  userEmail?: string;
  userId?: string;
  onComplete: (data: { name: string; role: string; careerId: string }) => void;
}

export function ProfileSetup({ careers, initialName = '', userEmail = '', userId = '', onComplete }: ProfileSetupProps) {
  const [name, setName] = useState(initialName);
  const [role, setRole] = useState('estudiante');
  const [careerId, setCareerId] = useState('');
  const [isValidating, setIsValidating] = useState(false);
  const [error, setError] = useState('');

  // Eliminar duplicados por nombre (mantener solo una carrera por nombre)
  const removeDuplicatesByName = (items: Career[]): Career[] => {
    const seen = new Map<string, Career>();
    items.forEach(item => {
      const nameLower = item.name.toLowerCase().trim();
      if (!seen.has(nameLower)) {
        seen.set(nameLower, item);
      }
    });
    return Array.from(seen.values());
  };

  const uniqueCareers = removeDuplicatesByName(careers);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !careerId) return;
    
    setIsValidating(true);
    setError('');
    
    try {
      // Validar si el correo ya existe con otro rol
      if (userEmail) {
        const checkResult = await checkEmailWithDifferentRole(
          userEmail, 
          role as 'profesor' | 'estudiante',
          userId
        );
        
        if (checkResult.exists) {
          const roleText = checkResult.existingRole === 'profesor' ? 'profesor' : 'estudiante';
          setError(`Este correo electrónico ya está registrado como ${roleText}. No puedes registrarte con ambos roles.`);
          setIsValidating(false);
          return;
        }
      }
      
      onComplete({ name, role, careerId });
    } catch (error: any) {
      console.error('Error validating email:', error);
      setError('Error al validar el correo. Intenta de nuevo.');
    } finally {
      setIsValidating(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Completar Tu Perfil</CardTitle>
          <CardDescription>
            Selecciona tu rol y carrera para continuar usando la plataforma
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nombre Completo</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Juan Pérez"
                required
              />
            </div>

            <div className="space-y-2">
              <Label>Rol</Label>
              <RadioGroup value={role} onValueChange={setRole}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="estudiante" id="estudiante" />
                  <Label htmlFor="estudiante" className="cursor-pointer">
                    Estudiante
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="profesor" id="profesor" />
                  <Label htmlFor="profesor" className="cursor-pointer">
                    Profesor
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label htmlFor="career">Carrera</Label>
              <Select value={careerId} onValueChange={setCareerId}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona tu carrera" />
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

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-md">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            <Button 
              type="submit" 
              className="w-full" 
              disabled={!name || !careerId || isValidating}
            >
              {isValidating ? 'Validando...' : 'Continuar'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
