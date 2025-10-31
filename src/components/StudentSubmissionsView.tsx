// Componente para que profesores vean trabajos de estudiantes y comenten
import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Download, MessageSquare, User, Calendar, Send } from 'lucide-react';
import { 
  getSubmissionsByAssignment,
  getCommentsBySubmission,
  createComment,
  StudentSubmission,
  Comment,
  Assignment
} from '../firebase/firestore';
import { getFilesByIds } from '../firebase/firestore';
import { downloadFile, FileMetadata } from '../firebase/storage';

interface StudentSubmissionsViewProps {
  assignment: Assignment;
  subjectId: string;
  professorId: string;
}

export function StudentSubmissionsView({ assignment, subjectId, professorId, professorName = 'Profesor' }: StudentSubmissionsViewProps) {
  const [submissions, setSubmissions] = useState<StudentSubmission[]>([]);
  const [comments, setComments] = useState<Record<string, Comment[]>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [expandedSubmission, setExpandedSubmission] = useState<string | null>(null);
  const [newComment, setNewComment] = useState('');
  const [submissionFiles, setSubmissionFiles] = useState<Record<string, FileMetadata[]>>({});

  useEffect(() => {
    loadSubmissions();
  }, [assignment.id]);

  const loadSubmissions = async () => {
    try {
      setIsLoading(true);
      const submissionsData = await getSubmissionsByAssignment(assignment.id);
      setSubmissions(submissionsData);

      // Cargar comentarios para cada entrega
      const commentsMap: Record<string, Comment[]> = {};
      const filesMap: Record<string, FileMetadata[]> = {};
      
      for (const submission of submissionsData) {
        const commentsData = await getCommentsBySubmission(submission.id);
        commentsMap[submission.id] = commentsData;
        
        // Obtener archivos de esta entrega por IDs
        if (submission.files.length > 0) {
          const files = await getFilesByIds(submission.files);
          filesMap[submission.id] = files;
        } else {
          filesMap[submission.id] = [];
        }
      }
      
      setComments(commentsMap);
      setSubmissionFiles(filesMap);
    } catch (error) {
      console.error('Error loading submissions:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddComment = async (submissionId: string) => {
    if (!newComment.trim()) return;

    try {
      await createComment({
        submissionId,
        userId: professorId,
        userName: professorName,
        content: newComment,
        isProfessor: true
      });

      setNewComment('');
      await loadSubmissions();
    } catch (error) {
      console.error('Error adding comment:', error);
      alert('Error al agregar comentario');
    }
  };


  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  if (isLoading) {
    return <div className="text-center py-4">Cargando entregas...</div>;
  }

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold">{assignment.title}</h3>
        <p className="text-sm text-gray-600">{assignment.description}</p>
      </div>

      {submissions.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center text-gray-500">
            <p>No hay trabajos entregados aún</p>
          </CardContent>
        </Card>
      ) : (
        submissions.map((submission) => {
          const submissionComments = comments[submission.id] || [];
          const files = submissionFiles[submission.id] || [];
          const isExpanded = expandedSubmission === submission.id;

          return (
            <Card key={submission.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-base flex items-center gap-2">
                      <User className="w-4 h-4" />
                      {submission.studentName}
                    </CardTitle>
                    <CardDescription className="mt-1 flex items-center gap-2">
                      <Calendar className="w-3 h-3" />
                      Entregado: {formatDate(submission.submittedAt)}
                    </CardDescription>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setExpandedSubmission(isExpanded ? null : submission.id)}
                  >
                    {isExpanded ? 'Ocultar' : 'Ver Detalles'}
                  </Button>
                </div>
              </CardHeader>

              {isExpanded && (
                <CardContent className="space-y-4">
                  {/* Archivos entregados */}
                  {files.length > 0 && (
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold">Archivos Entregados:</Label>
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

                  {/* Comentarios */}
                  <div className="space-y-2 border-t pt-4">
                    <Label className="text-sm font-semibold flex items-center gap-2">
                      <MessageSquare className="w-4 h-4" />
                      Comentarios ({submissionComments.length})
                    </Label>
                    
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      {submissionComments.map((comment) => (
                        <div
                          key={comment.id}
                          className={`p-2 rounded ${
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
                              {formatDate(comment.createdAt)}
                            </span>
                          </div>
                          <p className="text-sm">{comment.content}</p>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-2">
                      <Textarea
                        placeholder="Escribe un comentario..."
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        rows={2}
                      />
                      <Button
                        size="sm"
                        onClick={() => handleAddComment(submission.id)}
                        disabled={!newComment.trim()}
                      >
                        <Send className="w-4 h-4 mr-2" />
                        Agregar Comentario
                      </Button>
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>
          );
        })
      )}
    </div>
  );
}

