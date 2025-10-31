// Wrapper para cargar la actividad y mostrar trabajos
import { useState, useEffect } from 'react';
import { StudentSubmissionsView } from './StudentSubmissionsView';
import { getAssignmentsBySubject, Assignment } from '../firebase/firestore';

interface AssignmentSubmissionsViewProps {
  assignmentId: string;
  subjectId: string;
  professorId: string;
}

export function AssignmentSubmissionsView({ assignmentId, subjectId, professorId }: AssignmentSubmissionsViewProps) {
  const [assignment, setAssignment] = useState<Assignment | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadAssignment();
  }, [assignmentId, subjectId]);

  const loadAssignment = async () => {
    try {
      setIsLoading(true);
      const assignments = await getAssignmentsBySubject(subjectId);
      const found = assignments.find(a => a.id === assignmentId);
      setAssignment(found || null);
    } catch (error) {
      console.error('Error loading assignment:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <div className="text-center py-4">Cargando...</div>;
  }

  if (!assignment) {
    return <div className="text-center py-4 text-gray-500">Actividad no encontrada</div>;
  }

  return (
    <StudentSubmissionsView
      assignment={assignment}
      subjectId={subjectId}
      professorId={professorId}
      professorName="Profesor"
    />
  );
}

