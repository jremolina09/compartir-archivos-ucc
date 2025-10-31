// Componente para que profesores creen y gestionen actividades
import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Alert, AlertDescription } from './ui/alert';
import { Badge } from './ui/badge';
import { Calendar, FileText, Plus, Trash2, Edit2, CheckCircle2 } from 'lucide-react';
import { 
  createAssignment, 
  getAssignmentsBySubject, 
  updateAssignment,
  deleteAssignment,
  Assignment 
} from '../firebase/firestore';
import { uploadFile, FileMetadata } from '../firebase/storage';
import { saveFileMetadata } from '../firebase/firestore';

interface AssignmentManagerProps {
  subjectId: string;
  professorId: string;
  subjectName: string;
}

export function AssignmentManager({ subjectId, professorId, subjectName }: AssignmentManagerProps) {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  // Formulario
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    loadAssignments();
  }, [subjectId]);

  const loadAssignments = async () => {
    try {
      setIsLoading(true);
      const data = await getAssignmentsBySubject(subjectId);
      setAssignments(data);
    } catch (error) {
      console.error('Error loading assignments:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setSelectedFiles(Array.from(e.target.files));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) {
      alert('Por favor completa todos los campos obligatorios');
      return;
    }

    setIsSubmitting(true);
    try {
      // Subir archivos primero
      const uploadedFileIds: string[] = [];
      for (const file of selectedFiles) {
        const fileMetadata = await uploadFile(file, subjectId, professorId);
        const fileId = await saveFileMetadata(fileMetadata);
        uploadedFileIds.push(fileId);
      }

      if (editingId) {
        // Actualizar actividad existente
        await updateAssignment(editingId, {
          title,
          description,
          dueDate: dueDate ? new Date(dueDate) : undefined,
          files: uploadedFileIds.length > 0 
            ? [...(assignments.find(a => a.id === editingId)?.files || []), ...uploadedFileIds]
            : assignments.find(a => a.id === editingId)?.files || []
        });
      } else {
        // Crear nueva actividad
        await createAssignment({
          subjectId,
          professorId,
          title,
          description,
          dueDate: dueDate ? new Date(dueDate) : undefined,
          files: uploadedFileIds
        });
      }

      // Limpiar formulario
      setTitle('');
      setDescription('');
      setDueDate('');
      setSelectedFiles([]);
      setShowCreateForm(false);
      setEditingId(null);
      await loadAssignments();
    } catch (error: any) {
      console.error('Error saving assignment:', error);
      alert('Error al guardar la actividad: ' + error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (assignment: Assignment) => {
    setEditingId(assignment.id);
    setTitle(assignment.title);
    setDescription(assignment.description);
    setDueDate(assignment.dueDate ? new Date(assignment.dueDate).toISOString().split('T')[0] : '');
    setShowCreateForm(true);
  };

  const handleDelete = async (assignmentId: string) => {
    if (!confirm('¿Estás seguro de eliminar esta actividad?')) return;
    
    try {
      await deleteAssignment(assignmentId);
      await loadAssignments();
    } catch (error) {
      console.error('Error deleting assignment:', error);
      alert('Error al eliminar la actividad');
    }
  };

  const formatDate = (date?: Date) => {
    if (!date) return 'Sin fecha límite';
    return new Intl.DateTimeFormat('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(date);
  };

  if (isLoading) {
    return <div className="text-center py-4">Cargando actividades...</div>;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Actividades - {subjectName}</h3>
          <p className="text-sm text-gray-600">Gestiona las actividades y trabajos para tus estudiantes</p>
        </div>
        <Button onClick={() => {
          setShowCreateForm(!showCreateForm);
          if (!showCreateForm) {
            setEditingId(null);
            setTitle('');
            setDescription('');
            setDueDate('');
            setSelectedFiles([]);
          }
        }}>
          <Plus className="w-4 h-4 mr-2" />
          {showCreateForm ? 'Cancelar' : 'Nueva Actividad'}
        </Button>
      </div>

      {showCreateForm && (
        <Card>
          <CardHeader>
            <CardTitle>{editingId ? 'Editar Actividad' : 'Crear Nueva Actividad'}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Título de la Actividad *</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ej: Trabajo Final - Proyecto de Base de Datos"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Descripción *</Label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe los requisitos y objetivos de la actividad..."
                  rows={4}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dueDate">Fecha Límite (Opcional)</Label>
                <Input
                  id="dueDate"
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="files">Documentos de Apoyo (Opcional)</Label>
                <Input
                  id="files"
                  type="file"
                  multiple
                  onChange={handleFileChange}
                  accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx"
                />
                {selectedFiles.length > 0 && (
                  <div className="text-sm text-gray-600">
                    {selectedFiles.length} archivo(s) seleccionado(s)
                  </div>
                )}
              </div>

              <div className="flex gap-2">
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Guardando...' : (editingId ? 'Actualizar' : 'Crear Actividad')}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setShowCreateForm(false);
                    setEditingId(null);
                    setTitle('');
                    setDescription('');
                    setDueDate('');
                    setSelectedFiles([]);
                  }}
                >
                  Cancelar
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="space-y-3">
        {assignments.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-gray-500">
              <FileText className="w-12 h-12 mx-auto mb-2 text-gray-300" />
              <p>No hay actividades creadas</p>
              <p className="text-sm">Crea tu primera actividad para comenzar</p>
            </CardContent>
          </Card>
        ) : (
          assignments.map((assignment) => (
            <Card key={assignment.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-base">{assignment.title}</CardTitle>
                    <CardDescription className="mt-1">{assignment.description}</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEdit(assignment)}
                    >
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDelete(assignment.id)}
                      className="text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  {assignment.dueDate && (
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>Vence: {formatDate(assignment.dueDate)}</span>
                    </div>
                  )}
                  {assignment.files.length > 0 && (
                    <Badge variant="secondary">
                      {assignment.files.length} documento(s)
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}

