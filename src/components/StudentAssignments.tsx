// Componente para que estudiantes vean actividades y suban trabajos
import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Calendar, FileText, Upload, Download, CheckCircle2, AlertCircle, MessageSquare } from 'lucide-react';
import { 
  getAssignmentsBySubject,
  createStudentSubmission,
  getSubmissionsByStudent,
  getCommentsBySubmission,
  Assignment,
  StudentSubmission,
  Comment
} from '../firebase/firestore';
import { getFilesByIds, FileMetadata as FileMetadataType } from '../firebase/firestore';
import { uploadFile } from '../firebase/storage';
import { saveFileMetadata } from '../firebase/firestore';
import { downloadFile } from '../firebase/storage';

interface StudentAssignmentsProps {
  subjectId: string;
  studentId: string;
  studentName: string;
  subjectName: string;
}

export function StudentAssignments({ 
  subjectId, 
  studentId, 
  studentName,
  subjectName 
}: StudentAssignmentsProps) {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [submissions, setSubmissions] = useState<StudentSubmission[]>([]);
  const [assignmentFiles, setAssignmentFiles] = useState<Record<string, FileMetadataType[]>>({});
  const [submissionComments, setSubmissionComments] = useState<Record<string, Comment[]>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [submittingFor, setSubmittingFor] = useState<string | null>(null);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [currentAssignmentId, setCurrentAssignmentId] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, [subjectId, studentId]);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [assignmentsData, submissionsData] = await Promise.all([
        getAssignmentsBySubject(subjectId),
        getSubmissionsByStudent(studentId)
      ]);
      
      setAssignments(assignmentsData);
      setSubmissions(submissionsData);
      
      // Cargar archivos de cada actividad
      const filesMap: Record<string, FileMetadataType[]> = {};
      for (const assignment of assignmentsData) {
        if (assignment.files.length > 0) {
          // Obtener metadatos de archivos por IDs
          const files = await getFilesByIds(assignment.files);
          filesMap[assignment.id] = files;
        }
      }
      setAssignmentFiles(filesMap);
      
      // Cargar comentarios para cada entrega
      const commentsMap: Record<string, Comment[]> = {};
      for (const submission of submissionsData) {
        const comments = await getCommentsBySubmission(submission.id);
        commentsMap[submission.id] = comments;
      }
      setSubmissionComments(commentsMap);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, assignmentId: string) => {
    if (e.target.files) {
      setSelectedFiles(Array.from(e.target.files));
      setCurrentAssignmentId(assignmentId);
    }
  };

  const handleSubmitWork = async (assignmentId: string) => {
    if (selectedFiles.length === 0) {
      alert('Por favor selecciona al menos un archivo');
      return;
    }

    setSubmittingFor(assignmentId);
    try {
      // Verificar si ya hay una entrega
      const existingSubmission = submissions.find(s => s.assignmentId === assignmentId);
      if (existingSubmission) {
        if (!confirm('Ya tienes un trabajo entregado. ¿Deseas reemplazarlo?')) {
          setSubmittingFor(null);
          return;
        }
      }

      // Subir archivos
      const uploadedFileIds: string[] = [];
      for (const file of selectedFiles) {
        const fileMetadata = await uploadFile(file, subjectId, studentId, studentName);
        const fileId = await saveFileMetadata(fileMetadata);
        uploadedFileIds.push(fileId);
      }

      // Crear o actualizar entrega
      if (existingSubmission) {
        // Actualizar entrega existente (por ahora solo creamos nueva)
        alert('Funcionalidad de actualización en desarrollo');
      } else {
        await createStudentSubmission({
          assignmentId,
          subjectId,
          studentId,
          studentName,
          files: uploadedFileIds,
          status: 'submitted'
        });
      }

      setSelectedFiles([]);
      setCurrentAssignmentId(null);
      
      // Limpiar el input de archivo
      const fileInput = document.getElementById(`files-${assignmentId}`) as HTMLInputElement;
      if (fileInput) {
        fileInput.value = '';
      }
      
      await loadData();
      alert('Trabajo entregado exitosamente');
    } catch (error: any) {
      console.error('Error submitting work:', error);
      alert('Error al entregar el trabajo: ' + error.message);
    } finally {
      setSubmittingFor(null);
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

  const hasSubmission = (assignmentId: string) => {
    return submissions.some(s => s.assignmentId === assignmentId);
  };

  const getSubmission = (assignmentId: string) => {
    return submissions.find(s => s.assignmentId === assignmentId);
  };

  if (isLoading) {
    return <div className="text-center py-4">Cargando actividades...</div>;
  }

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold">Actividades - {subjectName}</h3>
        <p className="text-sm text-gray-600">Ve las actividades asignadas y entrega tus trabajos</p>
      </div>

      {assignments.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center text-gray-500">
            <FileText className="w-12 h-12 mx-auto mb-2 text-gray-300" />
            <p>No hay actividades disponibles</p>
          </CardContent>
        </Card>
      ) : (
        assignments.map((assignment) => {
          const submission = getSubmission(assignment.id);
          const submitted = hasSubmission(assignment.id);
          const files = assignmentFiles[assignment.id] || [];

          return (
            <Card key={assignment.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-base flex items-center gap-2">
                      {assignment.title}
                      {submitted && (
                        <Badge variant="outline" className="bg-green-50 text-green-700">
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                          Entregado
                        </Badge>
                      )}
                    </CardTitle>
                    <CardDescription className="mt-2">{assignment.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {assignment.dueDate && (
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span>Fecha límite: {formatDate(assignment.dueDate)}</span>
                  </div>
                )}

                {files.length > 0 && (
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">Documentos de la Actividad:</Label>
                    <div className="space-y-1">
                      {files.map((file) => (
                        <div
                          key={file.id}
                          className="flex items-center justify-between p-2 bg-gray-50 rounded border"
                        >
                          <span className="text-sm">{file.originalName}</span>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => downloadFile(file.downloadUrl, file.originalName)}
                          >
                            <Download className="w-4 h-4 mr-1" />
                            Descargar
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {submitted && submission && (
                  <>
                    <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-center gap-2 text-sm text-green-700 mb-2">
                        <CheckCircle2 className="w-4 h-4" />
                        <span className="font-semibold">Trabajo Entregado</span>
                        <span className="text-xs">
                          ({new Intl.DateTimeFormat('es-ES').format(submission.submittedAt)})
                        </span>
                      </div>
                      {submission.status === 'graded' && submission.grade && (
                        <div className="text-sm">
                          <span className="font-semibold">Calificación: </span>
                          {submission.grade}/100
                        </div>
                      )}
                    </div>
                    
                    {/* Comentarios del profesor */}
                    {submissionComments[submission.id] && submissionComments[submission.id].length > 0 && (
                      <div className="space-y-2 border-t pt-4 mt-4">
                        <Label className="text-sm font-semibold flex items-center gap-2">
                          <MessageSquare className="w-4 h-4" />
                          Comentarios ({submissionComments[submission.id].length})
                        </Label>
                        
                        <div className="space-y-2 max-h-64 overflow-y-auto">
                          {submissionComments[submission.id].map((comment) => (
                            <div
                              key={comment.id}
                              className={`p-3 rounded ${
                                comment.isProfessor 
                                  ? 'bg-blue-50 border border-blue-200' 
                                  : 'bg-gray-50 border'
                              }`}
                            >
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-xs font-semibold">
                                  {comment.userName}
                                  {comment.isProfessor && (
                                    <Badge variant="outline" className="ml-2 text-xs">
                                      Profesor
                                    </Badge>
                                  )}
                                </span>
                                <span className="text-xs text-gray-500">
                                  {new Intl.DateTimeFormat('es-ES', {
                                    year: 'numeric',
                                    month: 'short',
                                    day: 'numeric',
                                    hour: '2-digit',
                                    minute: '2-digit'
                                  }).format(comment.createdAt)}
                                </span>
                              </div>
                              <p className="text-sm text-gray-700">{comment.content}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}

                {!submitted && (
                  <div className="space-y-2 border-t pt-4">
                    <Label htmlFor={`files-${assignment.id}`}>
                      {submitted ? 'Actualizar Trabajo' : 'Entregar Trabajo'}
                    </Label>
                    <Input
                      id={`files-${assignment.id}`}
                      type="file"
                      multiple
                      onChange={(e) => handleFileChange(e, assignment.id)}
                      accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx"
                      disabled={submittingFor === assignment.id}
                    />
                    {selectedFiles.length > 0 && currentAssignmentId === assignment.id && (
                      <div className="text-sm text-green-600 font-medium">
                        ✓ {selectedFiles.length} archivo(s) seleccionado(s)
                        <div className="text-xs text-gray-500 mt-1">
                          Archivos: {selectedFiles.map(f => f.name).join(', ')}
                        </div>
                      </div>
                    )}
                    <div className="flex gap-2 items-center">
                      <Button
                        onClick={() => handleSubmitWork(assignment.id)}
                        disabled={submittingFor === assignment.id || selectedFiles.length === 0 || currentAssignmentId !== assignment.id}
                        className="w-full sm:w-auto"
                      >
                        {submittingFor === assignment.id ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                            Entregando...
                          </>
                        ) : (
                          <>
                            <Upload className="w-4 h-4 mr-2" />
                            Entregar Trabajo
                          </>
                        )}
                      </Button>
                      {selectedFiles.length === 0 && (
                        <p className="text-xs text-gray-500">
                          Selecciona archivos para habilitar el botón de entrega
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })
      )}
    </div>
  );
}

