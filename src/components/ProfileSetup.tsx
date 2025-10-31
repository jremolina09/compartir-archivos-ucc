import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';

interface Career {
  id: string;
  name: string;
}

interface ProfileSetupProps {
  careers: Career[];
  initialName?: string;
  onComplete: (data: { name: string; role: string; careerId: string }) => void;
}

export function ProfileSetup({ careers, initialName = '', onComplete }: ProfileSetupProps) {
  const [name, setName] = useState(initialName);
  const [role, setRole] = useState('estudiante');
  const [careerId, setCareerId] = useState('');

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && careerId) {
      onComplete({ name, role, careerId });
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

            <Button type="submit" className="w-full" disabled={!name || !careerId}>
              Continuar
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
