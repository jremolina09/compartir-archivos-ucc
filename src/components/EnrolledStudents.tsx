// Componente para que profesores vean estudiantes inscritos en su materia
import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Users, Calendar } from 'lucide-react';
import { getEnrolledStudents } from '../firebase/firestore';

interface EnrolledStudentsProps {
  subjectId: string;
  subjectName: string;
}

export function EnrolledStudents({ subjectId, subjectName }: EnrolledStudentsProps) {
  const [students, setStudents] = useState<{ userId: string; userName: string; enrolledAt: Date }[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadStudents();
  }, [subjectId]);

  const loadStudents = async () => {
    try {
      setIsLoading(true);
      const data = await getEnrolledStudents(subjectId);
      setStudents(data);
    } catch (error) {
      console.error('Error loading students:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(date);
  };

  if (isLoading) {
    return <div className="text-center py-4">Cargando estudiantes...</div>;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="w-5 h-5" />
          Estudiantes Inscritos
        </CardTitle>
        <CardDescription>
          {subjectName} - {students.length} estudiante(s)
        </CardDescription>
      </CardHeader>
      <CardContent>
        {students.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Users className="w-12 h-12 mx-auto mb-2 text-gray-300" />
            <p>No hay estudiantes inscritos en esta materia</p>
          </div>
        ) : (
          <div className="space-y-2">
            {students.map((student) => (
              <div
                key={student.userId}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border"
              >
                <div>
                  <div className="font-medium">{student.userName}</div>
                  <div className="flex items-center gap-1 text-xs text-gray-600 mt-1">
                    <Calendar className="w-3 h-3" />
                    <span>Inscrito el {formatDate(student.enrolledAt)}</span>
                  </div>
                </div>
                <Badge variant="secondary">Estudiante</Badge>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

