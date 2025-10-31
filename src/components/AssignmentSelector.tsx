// Componente para seleccionar una actividad y ver trabajos
import { useState, useEffect } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { getAssignmentsBySubject, Assignment } from '../firebase/firestore';

interface AssignmentSelectorProps {
  subjectId: string;
  professorId: string;
  onSelectAssignment: (assignmentId: string | null) => void;
}

export function AssignmentSelector({ subjectId, professorId, onSelectAssignment }: AssignmentSelectorProps) {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [selectedAssignmentId, setSelectedAssignmentId] = useState<string>('');

  useEffect(() => {
    loadAssignments();
  }, [subjectId]);

  const loadAssignments = async () => {
    try {
      const data = await getAssignmentsBySubject(subjectId);
      setAssignments(data);
    } catch (error) {
      console.error('Error loading assignments:', error);
    }
  };

  const handleChange = (value: string) => {
    setSelectedAssignmentId(value);
    onSelectAssignment(value || null);
  };

  return (
    <div className="space-y-2">
      <label className="text-sm font-semibold">Selecciona una Actividad:</label>
      <Select value={selectedAssignmentId} onValueChange={handleChange}>
        <SelectTrigger>
          <SelectValue placeholder="Selecciona una actividad" />
        </SelectTrigger>
        <SelectContent>
          {assignments.map(assignment => (
            <SelectItem key={assignment.id} value={assignment.id}>
              {assignment.title}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {assignments.length === 0 && (
        <p className="text-sm text-gray-500">No hay actividades en esta materia</p>
      )}
    </div>
  );
}

