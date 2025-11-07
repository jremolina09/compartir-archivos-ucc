import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from './ui/alert-dialog';
import { FileUpload } from './FileUpload';
import { FileList } from './FileList';
import { NotificationPanel } from './NotificationPanel';
import { CreateSubject } from './CreateSubject';
import { AssignmentManager } from './AssignmentManager';
import { StudentAssignments } from './StudentAssignments';
import { EnrolledStudents } from './EnrolledStudents';
import { AssignmentSubmissionsView } from './AssignmentSubmissionsView';
import { AssignmentSelector } from './AssignmentSelector';
import { GraduationCap, LogOut, Bell, Upload, FileText, BookOpen, ClipboardList, Users, Trash2 } from 'lucide-react';
import { logout } from '../firebase/auth';
import { 
  getCareers, 
  getSubjectsByCareer,
  getAllSubjects,
  getSubjectsByProfessor,
  getUserEnrollments, 
  enrollInSubject,
  getUserNotifications,
  getAssignmentsBySubject,
  deleteSubject,
  Career,
  Subject,
  Enrollment,
  Notification,
  Assignment
} from '../firebase/firestore';
import { UserProfile } from '../firebase/auth';

interface DashboardProps {
  userProfile: UserProfile;
  onLogout: () => void;
}

export function Dashboard({ userProfile, onLogout }: DashboardProps) {
  const [careers, setCareers] = useState<Career[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [selectedSubject, setSelectedSubject] = useState<string>('');
  const [selectedAssignment, setSelectedAssignment] = useState<string | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [isLoadingCareers, setIsLoadingCareers] = useState(true);
  const [activeTab, setActiveTab] = useState<string>(userProfile.role === 'profesor' ? 'subjects' : 'activities');
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  // Función para cargar materias del profesor
  const loadProfessorSubjects = async () => {
    try {
      const professorSubjects = await getSubjectsByProfessor(userProfile.uid);
      const uniqueSubjects = removeDuplicatesById(professorSubjects);
      setSubjects(uniqueSubjects);
    } catch (error) {
      console.error('Error cargando materias del profesor:', error);
      await loadAllSubjects();
    }
  };

  useEffect(() => {
    loadCareers();
    loadNotifications();
    
    // Poll for notifications every 30 seconds
    const interval = setInterval(loadNotifications, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    loadEnrollments();
    
    // Para profesores, cargar directamente sus materias
    if (userProfile.role === 'profesor') {
      loadProfessorSubjects();
    } else if (userProfile?.careerId) {
      // Para estudiantes, cargar por carrera
      loadSubjects(userProfile.careerId);
    } else {
      // Si no tiene carrera asignada, cargar todas las materias
      loadAllSubjects();
    }
  }, [userProfile]);

  // Recargar inscripciones cuando cambien las materias (para estudiantes)
  useEffect(() => {
    if (userProfile.role === 'estudiante') {
      loadEnrollments();
    }
  }, [subjects.length]);

  useEffect(() => {
    // Si después de cargar carreras, el usuario no tiene materias y NO es profesor, cargar todas
    // Los profesores tienen su propia carga que no depende de carreras
    if (careers.length > 0 && subjects.length === 0 && !isLoadingCareers && userProfile.role !== 'profesor') {
      if (userProfile?.careerId) {
        loadSubjects(userProfile.careerId);
      } else {
        loadAllSubjects();
      }
    }
  }, [careers, subjects.length, isLoadingCareers, userProfile.role]);

  // Ya no necesitamos cargar perfil, viene como prop

  // Función auxiliar para eliminar duplicados por ID
  const removeDuplicatesById = <T extends { id: string }>(items: T[]): T[] => {
    const seen = new Set<string>();
    return items.filter(item => {
      if (seen.has(item.id)) {
        return false;
      }
      seen.add(item.id);
      return true;
    });
  };

  const loadCareers = async () => {
    try {
      setIsLoadingCareers(true);
      const careersData = await getCareers();
      // Eliminar duplicados antes de establecer el estado
      const uniqueCareers = removeDuplicatesById(careersData);
      setCareers(uniqueCareers);
    } catch (error) {
      console.error('Error loading careers:', error);
    } finally {
      setIsLoadingCareers(false);
    }
  };

  const loadSubjects = async (careerId: string) => {
    try {
      const subjectsData = await getSubjectsByCareer(careerId);
      // Eliminar duplicados antes de establecer el estado
      const uniqueSubjects = removeDuplicatesById(subjectsData);
      setSubjects(uniqueSubjects);
      // Si no hay materias para esta carrera, cargar todas
      if (uniqueSubjects.length === 0) {
        await loadAllSubjects();
      }
    } catch (error) {
      console.error('Error loading subjects:', error);
      // Si hay error, intentar cargar todas las materias
      await loadAllSubjects();
    }
  };

  const loadAllSubjects = async () => {
    try {
      const allSubjects = await getAllSubjects();
      const uniqueSubjects = removeDuplicatesById(allSubjects);
      setSubjects(uniqueSubjects);
    } catch (error) {
      console.error('Error loading all subjects:', error);
    }
  };

  const loadEnrollments = async () => {
    try {
      const enrollmentsData = await getUserEnrollments(userProfile.uid);
      setEnrollments(enrollmentsData);
    } catch (error) {
      console.error('Error loading enrollments:', error);
    }
  };

  const loadNotifications = async () => {
    try {
      const notifs = await getUserNotifications(userProfile.uid);
      setNotifications(notifs);
    } catch (error) {
      console.error('Error loading notifications:', error);
    }
  };

  const handleEnroll = async (subjectId: string) => {
    try {
      await enrollInSubject(userProfile.uid, subjectId);
      
      // Recargar inscripciones y materias
      await loadEnrollments();
      
      // Recargar materias para asegurar que todo esté actualizado
      if (userProfile?.careerId) {
        await loadSubjects(userProfile.careerId);
      } else {
        await loadAllSubjects();
      }
      
      // Seleccionar la materia recién inscrita
      setSelectedSubject(subjectId);
      
      // Cambiar a la pestaña de actividades para ver la materia
      setActiveTab('activities');
      
      alert('¡Te has inscrito exitosamente a la materia!');
    } catch (error: any) {
      console.error('Error enrolling:', error);
      alert(error.message || 'Error al inscribirse a la materia');
    }
  };

  const handleLogout = async () => {
    await logout();
    onLogout();
  };

  const handleDeleteSubject = async (subjectId: string) => {
    if (!subjectId) {
      alert('Error: No se seleccionó ninguna materia');
      setDeleteDialogOpen(false);
      return;
    }

    try {
      const subject = subjects.find(s => s.id === subjectId);
      if (!subject) {
        alert('Error: Materia no encontrada');
        setDeleteDialogOpen(false);
        return;
      }
      
      const subjectName = subject.name || 'la materia';
      
      // Validar que el profesor sea el dueño de la materia
      if (userProfile.role !== 'profesor') {
        alert('Error: Solo los profesores pueden eliminar materias');
        setDeleteDialogOpen(false);
        return;
      }
      
      if (subject.professorId !== userProfile.uid) {
        alert('Error: No tienes permiso para eliminar esta materia. Solo puedes eliminar las materias que has creado.');
        setDeleteDialogOpen(false);
        return;
      }
      
      // Eliminar la materia
      await deleteSubject(subjectId, userProfile.uid);
      
      // Cerrar el diálogo
      setDeleteDialogOpen(false);
      
      // Si la materia eliminada estaba seleccionada, limpiar la selección
      if (selectedSubject === subjectId) {
        setSelectedSubject('');
      }
      
      // Esperar un momento para que Firestore propague el cambio
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Recargar materias según el rol
      if (userProfile.role === 'profesor') {
        await loadProfessorSubjects();
      } else if (userProfile?.careerId) {
        await loadSubjects(userProfile.careerId);
      } else {
        await loadAllSubjects();
      }
      
      // Mostrar mensaje de éxito
      alert(`Materia "${subjectName}" eliminada exitosamente`);
    } catch (error: any) {
      console.error('Error eliminando materia:', error);
      alert(`Error al eliminar la materia: ${error.message || 'Error desconocido'}`);
      setDeleteDialogOpen(false);
    }
  };

  // Perfil ya viene listo desde Firebase; si se requiere setup posterior, se implementaría aquí

  const unreadCount = notifications.filter(n => !n.read).length;
  const enrolledSubjectIds = enrollments.map(e => e.subjectId);
  
  // Materias únicas para profesores (filtrar duplicados por ID)
  const uniqueProfessorSubjects = removeDuplicatesById(
    subjects.filter(s => s.professorId === userProfile.uid)
  );
  
  // Materias únicas para estudiantes (filtrar duplicados por ID)
  const uniqueEnrolledSubjects = removeDuplicatesById(
    subjects.filter(s => enrolledSubjectIds.includes(s.id))
  );
  
  // Materias únicas disponibles para inscripción (filtrar duplicados por ID)
  const uniqueAvailableSubjects = removeDuplicatesById(
    subjects.filter(s => !enrolledSubjectIds.includes(s.id))
  );
  
  // Carreras únicas por nombre (evitar duplicados como "Ingeniería de Sistemas" repetido)
  const removeDuplicatesByName = <T extends { name: string }>(items: T[]): T[] => {
    const seen = new Map<string, T>();
    items.forEach(item => {
      const nameLower = item.name.toLowerCase().trim();
      if (!seen.has(nameLower)) {
        seen.set(nameLower, item);
      }
    });
    return Array.from(seen.values());
  };

  const uniqueCareers = removeDuplicatesByName(careers);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-indigo-600 rounded-lg">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl">Universidad Cloud</h1>
                <p className="text-sm text-gray-600">{userProfile.name}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Badge variant={userProfile.role === 'profesor' ? 'default' : 'secondary'}>
                {userProfile.role === 'profesor' ? 'Profesor' : 'Estudiante'}
              </Badge>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </Button>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Salir
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main content */}
          <div className="lg:col-span-3">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
              <TabsList>
                {userProfile.role === 'profesor' ? (
                  <>
                    <TabsTrigger value="subjects">
                      <BookOpen className="w-4 h-4 mr-2" />
                      Mis Materias
                    </TabsTrigger>
                    <TabsTrigger value="create-subject">
                      <BookOpen className="w-4 h-4 mr-2" />
                      Crear Materia
                    </TabsTrigger>
                    <TabsTrigger value="assignments">
                      <ClipboardList className="w-4 h-4 mr-2" />
                      Actividades
                    </TabsTrigger>
                    <TabsTrigger value="submissions">
                      <FileText className="w-4 h-4 mr-2" />
                      Trabajos Estudiantes
                    </TabsTrigger>
                  </>
                ) : (
                  <>
                    <TabsTrigger value="activities">
                      <ClipboardList className="w-4 h-4 mr-2" />
                      Actividades
                    </TabsTrigger>
                    <TabsTrigger value="enroll">
                      <BookOpen className="w-4 h-4 mr-2" />
                      Inscribirse
                    </TabsTrigger>
                  </>
                )}
              </TabsList>

              {/* VISTA PARA PROFESORES */}
              {userProfile.role === 'profesor' && (
                <>
                  {/* Mis Materias Creadas */}
                  <TabsContent value="subjects" className="space-y-4">
                    <Card>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div>
                            <CardTitle>Mis Materias Creadas</CardTitle>
                            <CardDescription>
                              Gestiona las materias que has creado como docente
                            </CardDescription>
                          </div>
                          <Button
                            onClick={() => setActiveTab('create-subject')}
                            className="bg-green-600 hover:bg-green-700"
                          >
                            <BookOpen className="w-4 h-4 mr-2" />
                            Crear Nueva Materia
                          </Button>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex gap-2">
                            <Select value={selectedSubject} onValueChange={setSelectedSubject} className="flex-1">
                              <SelectTrigger>
                                <SelectValue placeholder="Selecciona una materia" />
                              </SelectTrigger>
                              <SelectContent>
                                {uniqueProfessorSubjects.map(subject => (
                                  <SelectItem key={subject.id} value={subject.id}>
                                    {subject.name}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            
                            {selectedSubject && uniqueProfessorSubjects.some(s => s.id === selectedSubject) && (
                              <Button 
                                variant="destructive" 
                                size="icon"
                                title="Eliminar materia"
                                onClick={() => {
                                  console.log('Botón de eliminar clickeado');
                                  setDeleteDialogOpen(true);
                                }}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            )}
                          </div>

                          {selectedSubject && (
                            <div className="space-y-4">
                              <EnrolledStudents 
                                subjectId={selectedSubject}
                                subjectName={subjects.find(s => s.id === selectedSubject)?.name || ''}
                              />
                              <FileList
                                subjectId={selectedSubject}
                                userId={userProfile.uid}
                                canDelete={true}
                              />
                            </div>
                          )}

                          {!selectedSubject && uniqueProfessorSubjects.length === 0 && (
                            <div className="text-center py-12 text-gray-500">
                              <p>No has creado ninguna materia aún</p>
                              <p className="text-sm mt-2">Ve a "Crear Materia" para crear tu primera materia</p>
                            </div>
                          )}
                        </div>
                        
                        {/* AlertDialog siempre renderizado pero controlado por estado */}
                        <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>¿Eliminar materia?</AlertDialogTitle>
                              <div className="space-y-2">
                                <AlertDialogDescription>
                                  Estás por eliminar la materia <strong>"{subjects.find(s => s.id === selectedSubject)?.name || ''}"</strong>.
                                </AlertDialogDescription>
                                <AlertDialogDescription>
                                  <strong className="text-red-600">Esta acción no se puede deshacer.</strong>
                                </AlertDialogDescription>
                                <AlertDialogDescription>
                                  También se eliminarán: inscripciones, actividades, trabajos y archivos relacionados.
                                </AlertDialogDescription>
                              </div>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel onClick={() => setDeleteDialogOpen(false)}>Cancelar</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={async () => {
                                  const subjectIdToDelete = selectedSubject;
                                  await handleDeleteSubject(subjectIdToDelete);
                                }}
                                className="bg-red-600 hover:bg-red-700"
                              >
                                Eliminar
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  {/* Crear Materia */}
                  <TabsContent value="create-subject" className="space-y-4">
                    {careers.length > 0 ? (
                      <Card>
                        <CardHeader>
                          <CardTitle>Crear Nueva Materia</CardTitle>
                          <CardDescription>
                            Crea una nueva materia como docente
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <CreateSubject
                            careers={uniqueCareers}
                            professorId={userProfile.uid}
                              onSubjectCreated={async (subjectId) => {
                              // Esperar un momento para que Firestore propague los cambios
                              await new Promise(resolve => setTimeout(resolve, 800));
                              
                              // Para profesores, recargar directamente sus materias
                              if (userProfile.role === 'profesor') {
                                await loadProfessorSubjects();
                              } else {
                                // Para estudiantes, cargar normalmente
                                if (userProfile?.careerId) {
                                  await loadSubjects(userProfile.careerId);
                                } else {
                                  await loadAllSubjects();
                                }
                              }
                              
                              // Seleccionar automáticamente la materia recién creada
                              setSelectedSubject(subjectId);
                              
                              // Cambiar a la pestaña de "Actividades" para poder crear trabajos inmediatamente
                              setActiveTab('assignments');
                            }}
                          />
                        </CardContent>
                      </Card>
                    ) : (
                      <Card>
                        <CardHeader>
                          <CardTitle>Crear Nueva Materia</CardTitle>
                          <CardDescription>
                            Crea una nueva materia como docente
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="text-center py-8 text-gray-500">
                            <p className="mb-4">Primero necesitas crear carreras</p>
                            <p className="text-sm">Usa el componente "Crear Datos Iniciales" en el panel lateral para crear carreras primero</p>
                          </div>
                        </CardContent>
                      </Card>
                    )}
                  </TabsContent>

                  {/* Gestión de Actividades */}
                  <TabsContent value="assignments" className="space-y-4">
                    <Card>
                      <CardHeader>
                        <CardTitle>Gestión de Actividades</CardTitle>
                        <CardDescription>
                          Crea y gestiona actividades para tus estudiantes
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex gap-2">
                            <Select value={selectedSubject} onValueChange={setSelectedSubject} className="flex-1">
                              <SelectTrigger>
                                <SelectValue placeholder="Selecciona una materia" />
                              </SelectTrigger>
                              <SelectContent>
                                {uniqueProfessorSubjects.map(subject => (
                                  <SelectItem key={subject.id} value={subject.id}>
                                    {subject.name}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            
                            {selectedSubject && uniqueProfessorSubjects.some(s => s.id === selectedSubject) && (
                              <Button 
                                variant="destructive" 
                                size="icon"
                                title="Eliminar materia"
                                onClick={() => {
                                  console.log('Botón de eliminar clickeado');
                                  setDeleteDialogOpen(true);
                                }}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            )}
                          </div>

                          {selectedSubject ? (
                            <AssignmentManager
                              subjectId={selectedSubject}
                              professorId={userProfile.uid}
                              subjectName={subjects.find(s => s.id === selectedSubject)?.name || ''}
                            />
                          ) : (
                            <div className="text-center py-12 text-gray-500">
                              Selecciona una materia para gestionar actividades
                            </div>
                          )}
                        </div>
                        
                        {/* AlertDialog siempre renderizado pero controlado por estado */}
                        <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>¿Eliminar materia?</AlertDialogTitle>
                              <div className="space-y-2">
                                <AlertDialogDescription>
                                  Estás por eliminar la materia <strong>"{subjects.find(s => s.id === selectedSubject)?.name || ''}"</strong>.
                                </AlertDialogDescription>
                                <AlertDialogDescription>
                                  <strong className="text-red-600">Esta acción no se puede deshacer.</strong>
                                </AlertDialogDescription>
                                <AlertDialogDescription>
                                  También se eliminarán: inscripciones, actividades, trabajos y archivos relacionados.
                                </AlertDialogDescription>
                              </div>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel onClick={() => setDeleteDialogOpen(false)}>Cancelar</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={async () => {
                                  const subjectIdToDelete = selectedSubject;
                                  await handleDeleteSubject(subjectIdToDelete);
                                }}
                                className="bg-red-600 hover:bg-red-700"
                              >
                                Eliminar
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  {/* Trabajos de Estudiantes */}
                  <TabsContent value="submissions" className="space-y-4">
                    <Card>
                      <CardHeader>
                        <CardTitle>Trabajos Entregados por Estudiantes</CardTitle>
                        <CardDescription>
                          Revisa y comenta los trabajos de tus estudiantes
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <Select value={selectedSubject || ''} onValueChange={setSelectedSubject}>
                            <SelectTrigger>
                              <SelectValue placeholder="Selecciona una materia" />
                            </SelectTrigger>
                            <SelectContent>
                              {uniqueProfessorSubjects.map(subject => (
                                <SelectItem key={subject.id} value={subject.id}>
                                  {subject.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>

                          {selectedSubject && (
                            <AssignmentSelector
                              subjectId={selectedSubject}
                              professorId={userProfile.uid}
                              onSelectAssignment={setSelectedAssignment}
                            />
                          )}

                          {selectedAssignment && selectedSubject && (
                            <AssignmentSubmissionsView
                              assignmentId={selectedAssignment}
                              subjectId={selectedSubject}
                              professorId={userProfile.uid}
                            />
                          )}

                          {!selectedSubject && (
                            <div className="text-center py-12 text-gray-500">
                              Selecciona una materia para ver trabajos entregados
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </>
              )}

              {/* VISTA PARA ESTUDIANTES */}
              {userProfile.role === 'estudiante' && (
                <>
                  {/* Actividades y Entregar Trabajos */}
                  <TabsContent value="activities" className="space-y-4">
                    <Card>
                      <CardHeader>
                        <CardTitle>Actividades y Trabajos</CardTitle>
                        <CardDescription>
                          Ve las actividades asignadas y entrega tus trabajos
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                            <SelectTrigger>
                              <SelectValue placeholder="Selecciona una materia" />
                            </SelectTrigger>
                            <SelectContent>
                              {uniqueEnrolledSubjects.map(subject => (
                                <SelectItem key={subject.id} value={subject.id}>
                                  {subject.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>

                          {enrolledSubjectIds.length === 0 ? (
                            <div className="text-center py-12 text-gray-500">
                              <p className="mb-2">No estás inscrito en ninguna materia aún</p>
                              <p className="text-sm">Ve a la pestaña "Inscribirse" para unirte a materias disponibles</p>
                            </div>
                          ) : selectedSubject ? (
                            <StudentAssignments
                              subjectId={selectedSubject}
                              studentId={userProfile.uid}
                              studentName={userProfile.name}
                              subjectName={subjects.find(s => s.id === selectedSubject)?.name || ''}
                            />
                          ) : (
                            <div className="text-center py-12 text-gray-500">
                              Selecciona una materia para ver actividades
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  {/* Inscribirse en Materias */}
                  <TabsContent value="enroll" className="space-y-4">
                    <Card>
                      <CardHeader>
                        <CardTitle>Inscribirse en Materias</CardTitle>
                        <CardDescription>
                          Explora y únete a las materias disponibles
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {uniqueAvailableSubjects.map(subject => (
                            <div key={subject.id} className="flex items-center justify-between p-3 border rounded-lg">
                              <div>
                                <div className="font-medium">{subject.name}</div>
                                {subject.description && (
                                  <div className="text-sm text-gray-600 mt-1">{subject.description}</div>
                                )}
                              </div>
                              <Button
                                size="sm"
                                onClick={() => handleEnroll(subject.id)}
                              >
                                Inscribirse
                              </Button>
                            </div>
                          ))}
                          {uniqueAvailableSubjects.length === 0 && subjects.length > 0 && (
                            <div className="text-center py-8 text-gray-500">
                              <p>✅ Ya estás inscrito en todas las materias disponibles</p>
                              <p className="text-sm mt-2">Ve a la pestaña "Actividades" para ver tus materias</p>
                            </div>
                          )}
                          {subjects.length === 0 && (
                            <div className="text-center py-8 text-gray-500">
                              <p>No hay materias disponibles para inscribirse</p>
                              <p className="text-sm mt-2">Las materias serán creadas por los profesores</p>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </>
              )}
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">

            {/* Crear Materia - Solo para profesores */}
            {userProfile.role === 'profesor' && careers.length > 0 && (
              <CreateSubject
                careers={careers}
                professorId={userProfile.uid}
                onSubjectCreated={() => {
                  // Recargar materias después de crear una nueva
                  if (userProfile?.careerId) {
                    loadSubjects(userProfile.careerId);
                  } else {
                    loadAllSubjects();
                  }
                }}
              />
            )}

            {/* Mis Materias - Para estudiantes */}
            {userProfile.role === 'estudiante' && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Mis Materias</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {subjects
                    .filter(s => enrolledSubjectIds.includes(s.id))
                    .map(subject => (
                      <div
                        key={subject.id}
                        className="p-2 bg-indigo-50 rounded-lg text-sm cursor-pointer hover:bg-indigo-100"
                        onClick={() => {
                          setSelectedSubject(subject.id);
                          setActiveTab('activities');
                        }}
                      >
                        <div className="font-medium">{subject.name}</div>
                        {subject.description && (
                          <div className="text-xs text-gray-600 mt-1">{subject.description}</div>
                        )}
                      </div>
                    ))}
                  {enrolledSubjectIds.length === 0 && (
                    <p className="text-sm text-gray-500">
                      No estás inscrito en ninguna materia
                    </p>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Mis Materias Creadas - Para profesores */}
            {userProfile.role === 'profesor' && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Mis Materias Creadas</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {subjects
                    .filter(s => s.professorId === userProfile.uid)
                    .map(subject => (
                      <div
                        key={subject.id}
                        className="p-2 bg-green-50 rounded-lg text-sm cursor-pointer hover:bg-green-100 border border-green-200"
                        onClick={() => setSelectedSubject(subject.id)}
                      >
                        <div className="font-medium">{subject.name}</div>
                        {subject.description && (
                          <div className="text-xs text-gray-600 mt-1">{subject.description}</div>
                        )}
                      </div>
                    ))}
                  {subjects.filter(s => s.professorId === userProfile.uid).length === 0 && (
                    <p className="text-sm text-gray-500">
                      Aún no has creado ninguna materia
                    </p>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Notifications */}
            {showNotifications && (
              <NotificationPanel
                notifications={notifications}
                onClose={() => setShowNotifications(false)}
                onRefresh={loadNotifications}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
