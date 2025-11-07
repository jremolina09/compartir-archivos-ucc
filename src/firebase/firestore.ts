import { 
  collection, 
  doc, 
  addDoc, 
  getDoc, 
  getDocs, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy, 
  limit,
  onSnapshot,
  Timestamp,
  serverTimestamp
} from 'firebase/firestore';
import { db } from './config';
import { FileMetadata } from './storage';

export interface Career {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
}

export interface Subject {
  id: string;
  name: string;
  careerId: string;
  professorId: string;
  description: string;
  createdAt: Date;
}

export interface Enrollment {
  id: string;
  userId: string;
  subjectId: string;
  enrolledAt: Date;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'file_upload' | 'enrollment' | 'general' | 'assignment';
  read: boolean;
  createdAt: Date;
  subjectId?: string;
  fileId?: string;
}

export interface Assignment {
  id: string;
  subjectId: string;
  professorId: string;
  title: string;
  description: string;
  dueDate?: Date;
  createdAt: Date;
  files: string[]; // IDs de archivos asociados a la actividad
}

export interface StudentSubmission {
  id: string;
  assignmentId: string;
  subjectId: string;
  studentId: string;
  studentName: string;
  files: string[]; // IDs de archivos del trabajo entregado
  submittedAt: Date;
  grade?: number;
  status: 'submitted' | 'graded' | 'returned';
}

export interface Comment {
  id: string;
  submissionId: string;
  userId: string;
  userName: string;
  content: string;
  createdAt: Date;
  isProfessor: boolean;
}

// ===== CARRERAS =====
export const createCareer = async (career: Omit<Career, 'id' | 'createdAt'>): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, 'careers'), {
      ...career,
      createdAt: serverTimestamp()
    });
    return docRef.id;
  } catch (error) {
    console.error('Error creating career:', error);
    throw error;
  }
};

export const getCareers = async (): Promise<Career[]> => {
  try {
    const querySnapshot = await getDocs(collection(db, 'careers'));
    
    // Primero eliminar duplicados por ID
    const careersById = new Map<string, Career>();
    
    querySnapshot.docs.forEach(doc => {
      const career = {
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate() || new Date()
      } as Career;
      
      // Eliminar duplicados por ID (mantener el primero encontrado)
      if (!careersById.has(career.id)) {
        careersById.set(career.id, career);
      }
    });
    
    // Luego eliminar duplicados por nombre (mantener solo una carrera por nombre)
    // Esto evita mostrar "Ingeniería de Sistemas" múltiples veces
    const careersByName = new Map<string, Career>();
    
    Array.from(careersById.values()).forEach(career => {
      const nameLower = career.name.toLowerCase().trim();
      // Si no existe una carrera con este nombre, guardarla
      // Si existe, mantener la primera encontrada
      if (!careersByName.has(nameLower)) {
        careersByName.set(nameLower, career);
      }
    });
    
    const careers = Array.from(careersByName.values());
    
    // Ordenar localmente por nombre
    return careers.sort((a, b) => a.name.localeCompare(b.name));
  } catch (error) {
    console.error('Error getting careers:', error);
    throw error;
  }
};

// ===== MATERIAS =====
export const createSubject = async (subject: Omit<Subject, 'id' | 'createdAt'>): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, 'subjects'), {
      ...subject,
      createdAt: serverTimestamp()
    });
    return docRef.id;
  } catch (error) {
    console.error('Error creating subject:', error);
    throw error;
  }
};

export const getSubjectsByCareer = async (careerId: string): Promise<Subject[]> => {
  try {
    const q = query(
      collection(db, 'subjects'), 
      where('careerId', '==', careerId)
    );
    const querySnapshot = await getDocs(q);
    
    const subjectsMap = new Map<string, Subject>();
    
    querySnapshot.docs.forEach(doc => {
      const subject = {
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate() || new Date()
      } as Subject;
      
      // Eliminar duplicados por ID (mantener el primero encontrado)
      if (!subjectsMap.has(subject.id)) {
        subjectsMap.set(subject.id, subject);
      }
    });
    
    const subjects = Array.from(subjectsMap.values());
    
    // Ordenar localmente por nombre
    return subjects.sort((a, b) => a.name.localeCompare(b.name));
  } catch (error) {
    console.error('Error getting subjects:', error);
    throw error;
  }
};

export const getAllSubjects = async (): Promise<Subject[]> => {
  try {
    const querySnapshot = await getDocs(collection(db, 'subjects'));
    
    const subjectsMap = new Map<string, Subject>();
    
    querySnapshot.docs.forEach(doc => {
      const data = doc.data();
      const subject = {
        id: doc.id,
        ...data,
        createdAt: data.createdAt?.toDate() || new Date()
      } as Subject;
      
      // Eliminar duplicados por ID (mantener el primero encontrado)
      if (!subjectsMap.has(subject.id)) {
        subjectsMap.set(subject.id, subject);
      }
    });
    
    const subjects = Array.from(subjectsMap.values());
    
    // Ordenar localmente por nombre
    return subjects.sort((a, b) => a.name.localeCompare(b.name));
  } catch (error) {
    console.error('Error getting all subjects:', error);
    throw error;
  }
};

export const getSubjectsByProfessor = async (professorId: string): Promise<Subject[]> => {
  try {
    const q = query(
      collection(db, 'subjects'), 
      where('professorId', '==', professorId)
    );
    const querySnapshot = await getDocs(q);
    
    const subjects = querySnapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        createdAt: data.createdAt?.toDate() || new Date()
      } as Subject;
    });
    
    // Ordenar localmente por nombre
    return subjects.sort((a, b) => a.name.localeCompare(b.name));
  } catch (error) {
    console.error('Error getting subjects by professor:', error);
    throw error;
  }
};

export const deleteAllSubjects = async (): Promise<number> => {
  try {
    const querySnapshot = await getDocs(collection(db, 'subjects'));
    let deletedCount = 0;
    
    // Eliminar todas las materias
    const deletePromises = querySnapshot.docs.map(async (doc) => {
      await deleteDoc(doc.ref);
      deletedCount++;
    });
    
    await Promise.all(deletePromises);
    return deletedCount;
  } catch (error) {
    console.error('Error deleting all subjects:', error);
    throw error;
  }
};

export const deleteSubject = async (subjectId: string, professorId: string): Promise<void> => {
  try {
    // Primero verificar que la materia existe y que el profesor es el dueño
    const subjectRef = doc(db, 'subjects', subjectId);
    const subjectSnap = await getDoc(subjectRef);
    
    if (!subjectSnap.exists()) {
      throw new Error('La materia no existe');
    }
    
    const subjectData = subjectSnap.data() as Subject;
    
    // Validar que el profesor sea el dueño de la materia
    if (subjectData.professorId !== professorId) {
      throw new Error('No tienes permiso para eliminar esta materia. Solo el profesor que la creó puede eliminarla.');
    }
    
    // Si todo está bien, eliminar la materia
    await deleteDoc(subjectRef);
  } catch (error) {
    console.error('Error deleting subject:', error);
    throw error;
  }
};

// ===== INSCRIPCIONES =====
export const enrollInSubject = async (userId: string, subjectId: string): Promise<string> => {
  try {
    // Verificar si ya está inscrito
    const existingEnrollment = await getEnrollment(userId, subjectId);
    if (existingEnrollment) {
      throw new Error('Ya estás inscrito en esta materia');
    }
    
    const docRef = await addDoc(collection(db, 'enrollments'), {
      userId,
      subjectId,
      enrolledAt: serverTimestamp()
    });
    return docRef.id;
  } catch (error) {
    console.error('Error enrolling in subject:', error);
    throw error;
  }
};

export const getEnrollment = async (userId: string, subjectId: string): Promise<Enrollment | null> => {
  try {
    const q = query(
      collection(db, 'enrollments'),
      where('userId', '==', userId),
      where('subjectId', '==', subjectId)
    );
    const querySnapshot = await getDocs(q);
    
    if (querySnapshot.empty) return null;
    
    const doc = querySnapshot.docs[0];
    return {
      id: doc.id,
      ...doc.data(),
      enrolledAt: doc.data().enrolledAt?.toDate() || new Date()
    } as Enrollment;
  } catch (error) {
    console.error('Error getting enrollment:', error);
    throw error;
  }
};

export const getUserEnrollments = async (userId: string): Promise<Enrollment[]> => {
  try {
    const q = query(
      collection(db, 'enrollments'),
      where('userId', '==', userId)
    );
    const querySnapshot = await getDocs(q);
    
    const enrollments = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      enrolledAt: doc.data().enrolledAt?.toDate() || new Date()
    })) as Enrollment[];
    
    // Ordenar localmente por fecha (más reciente primero)
    return enrollments.sort((a, b) => b.enrolledAt.getTime() - a.enrolledAt.getTime());
  } catch (error) {
    console.error('Error getting user enrollments:', error);
    throw error;
  }
};

// ===== ARCHIVOS =====
export const saveFileMetadata = async (fileMetadata: FileMetadata): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, 'files'), {
      ...fileMetadata,
      uploadedAt: serverTimestamp()
    });
    return docRef.id;
  } catch (error) {
    console.error('Error saving file metadata:', error);
    throw error;
  }
};

export const getFilesBySubject = async (subjectId: string): Promise<FileMetadata[]> => {
  try {
    console.log('🔍 Buscando archivos para subjectId:', subjectId);
    const q = query(
      collection(db, 'files'),
      where('subjectId', '==', subjectId)
    );
    const querySnapshot = await getDocs(q);
    
    console.log('📊 Documentos encontrados en Firestore:', querySnapshot.docs.length);
    
    const files = querySnapshot.docs.map(doc => {
      const data = doc.data();
      console.log('📄 Archivo encontrado:', {
        id: doc.id,
        subjectId: data.subjectId,
        originalName: data.originalName,
        uploadedBy: data.uploadedBy
      });
      return {
        id: doc.id,
        ...data,
        uploadedAt: data.uploadedAt?.toDate() || new Date()
      };
    }) as FileMetadata[];
    
    // Ordenar localmente por fecha (más reciente primero)
    const sortedFiles = files.sort((a, b) => b.uploadedAt.getTime() - a.uploadedAt.getTime());
    console.log('✅ Total de archivos ordenados:', sortedFiles.length);
    return sortedFiles;
  } catch (error) {
    console.error('❌ Error getting files by subject:', error);
    throw error;
  }
};

// Obtener archivos por IDs
export const getFilesByIds = async (fileIds: string[]): Promise<FileMetadata[]> => {
  try {
    if (fileIds.length === 0) return [];
    
    const files: FileMetadata[] = [];
    for (const fileId of fileIds) {
      try {
        const fileRef = doc(db, 'files', fileId);
        const fileSnap = await getDoc(fileRef);
        if (fileSnap.exists()) {
          const data = fileSnap.data();
          files.push({
            id: fileSnap.id,
            ...data,
            uploadedAt: data.uploadedAt?.toDate() || new Date()
          } as FileMetadata);
        }
      } catch (error) {
        console.warn(`Archivo ${fileId} no encontrado:`, error);
      }
    }
    
    return files;
  } catch (error) {
    console.error('Error getting files by IDs:', error);
    throw error;
  }
};

export const deleteFileMetadata = async (fileId: string): Promise<void> => {
  try {
    await deleteDoc(doc(db, 'files', fileId));
  } catch (error) {
    console.error('Error deleting file metadata:', error);
    throw error;
  }
};

// ===== ACTIVIDADES/TRABAJOS (ASSIGNMENTS) =====
export const createAssignment = async (assignment: Omit<Assignment, 'id' | 'createdAt'>): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, 'assignments'), {
      ...assignment,
      createdAt: serverTimestamp(),
      dueDate: assignment.dueDate ? Timestamp.fromDate(assignment.dueDate) : null
    });
    return docRef.id;
  } catch (error) {
    console.error('Error creating assignment:', error);
    throw error;
  }
};

export const getAssignmentsBySubject = async (subjectId: string): Promise<Assignment[]> => {
  try {
    const q = query(
      collection(db, 'assignments'),
      where('subjectId', '==', subjectId)
    );
    const querySnapshot = await getDocs(q);
    
    const assignments = querySnapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        createdAt: data.createdAt?.toDate() || new Date(),
        dueDate: data.dueDate?.toDate()
      };
    }) as Assignment[];
    
    return assignments.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  } catch (error) {
    console.error('Error getting assignments:', error);
    throw error;
  }
};

export const updateAssignment = async (assignmentId: string, updates: Partial<Assignment>): Promise<void> => {
  try {
    const assignmentRef = doc(db, 'assignments', assignmentId);
    const updateData: any = { ...updates };
    
    if (updates.dueDate) {
      updateData.dueDate = Timestamp.fromDate(updates.dueDate);
    }
    
    await updateDoc(assignmentRef, updateData);
  } catch (error) {
    console.error('Error updating assignment:', error);
    throw error;
  }
};

export const deleteAssignment = async (assignmentId: string): Promise<void> => {
  try {
    await deleteDoc(doc(db, 'assignments', assignmentId));
  } catch (error) {
    console.error('Error deleting assignment:', error);
    throw error;
  }
};

// ===== TRABAJOS ENTREGADOS POR ESTUDIANTES (STUDENT SUBMISSIONS) =====
export const createStudentSubmission = async (
  submission: Omit<StudentSubmission, 'id' | 'submittedAt'>
): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, 'studentSubmissions'), {
      ...submission,
      submittedAt: serverTimestamp(),
      status: 'submitted'
    });
    return docRef.id;
  } catch (error) {
    console.error('Error creating student submission:', error);
    throw error;
  }
};

export const getSubmissionsByAssignment = async (assignmentId: string): Promise<StudentSubmission[]> => {
  try {
    const q = query(
      collection(db, 'studentSubmissions'),
      where('assignmentId', '==', assignmentId)
    );
    const querySnapshot = await getDocs(q);
    
    const submissions = querySnapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        submittedAt: data.submittedAt?.toDate() || new Date()
      };
    }) as StudentSubmission[];
    
    return submissions.sort((a, b) => b.submittedAt.getTime() - a.submittedAt.getTime());
  } catch (error) {
    console.error('Error getting submissions:', error);
    throw error;
  }
};

export const getSubmissionsByStudent = async (studentId: string): Promise<StudentSubmission[]> => {
  try {
    const q = query(
      collection(db, 'studentSubmissions'),
      where('studentId', '==', studentId)
    );
    const querySnapshot = await getDocs(q);
    
    const submissions = querySnapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        submittedAt: data.submittedAt?.toDate() || new Date()
      };
    }) as StudentSubmission[];
    
    return submissions.sort((a, b) => b.submittedAt.getTime() - a.submittedAt.getTime());
  } catch (error) {
    console.error('Error getting student submissions:', error);
    throw error;
  }
};

export const updateSubmission = async (submissionId: string, updates: Partial<StudentSubmission>): Promise<void> => {
  try {
    const submissionRef = doc(db, 'studentSubmissions', submissionId);
    await updateDoc(submissionRef, updates);
  } catch (error) {
    console.error('Error updating submission:', error);
    throw error;
  }
};

// ===== COMENTARIOS =====
export const createComment = async (comment: Omit<Comment, 'id' | 'createdAt'>): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, 'comments'), {
      ...comment,
      createdAt: serverTimestamp()
    });
    return docRef.id;
  } catch (error) {
    console.error('Error creating comment:', error);
    throw error;
  }
};

export const getCommentsBySubmission = async (submissionId: string): Promise<Comment[]> => {
  try {
    const q = query(
      collection(db, 'comments'),
      where('submissionId', '==', submissionId)
    );
    const querySnapshot = await getDocs(q);
    
    const comments = querySnapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        createdAt: data.createdAt?.toDate() || new Date()
      };
    }) as Comment[];
    
    return comments.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
  } catch (error) {
    console.error('Error getting comments:', error);
    throw error;
  }
};

// ===== OBTENER ESTUDIANTES INSCRITOS =====
export const getEnrolledStudents = async (subjectId: string): Promise<{ userId: string; userName: string; enrolledAt: Date }[]> => {
  try {
    const q = query(
      collection(db, 'enrollments'),
      where('subjectId', '==', subjectId)
    );
    const querySnapshot = await getDocs(q);
    
    const enrollments = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      enrolledAt: doc.data().enrolledAt?.toDate() || new Date()
    }));
    
    // Obtener información de usuarios
    const studentsData = await Promise.all(
      enrollments.map(async (enrollment) => {
        const userRef = doc(db, 'users', enrollment.userId);
        const userSnap = await getDoc(userRef);
        if (userSnap.exists()) {
          const userData = userSnap.data();
          return {
            userId: enrollment.userId,
            userName: userData.name || 'Usuario',
            enrolledAt: enrollment.enrolledAt
          };
        }
        return null;
      })
    );
    
    return studentsData.filter(s => s !== null) as { userId: string; userName: string; enrolledAt: Date }[];
  } catch (error) {
    console.error('Error getting enrolled students:', error);
    throw error;
  }
};

// ===== NOTIFICACIONES =====
export const createNotification = async (notification: Omit<Notification, 'id' | 'createdAt'>): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, 'notifications'), {
      ...notification,
      createdAt: serverTimestamp()
    });
    return docRef.id;
  } catch (error) {
    console.error('Error creating notification:', error);
    throw error;
  }
};

export const getUserNotifications = async (userId: string): Promise<Notification[]> => {
  try {
    const q = query(
      collection(db, 'notifications'),
      where('userId', '==', userId),
      limit(50)
    );
    const querySnapshot = await getDocs(q);
    
    const notifications = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate() || new Date()
    })) as Notification[];
    
    // Ordenar localmente por fecha (más reciente primero)
    return notifications.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  } catch (error) {
    console.error('Error getting notifications:', error);
    throw error;
  }
};

export const markNotificationAsRead = async (notificationId: string): Promise<void> => {
  try {
    const notificationRef = doc(db, 'notifications', notificationId);
    await updateDoc(notificationRef, { read: true });
  } catch (error) {
    console.error('Error marking notification as read:', error);
    throw error;
  }
};

// ===== LISTENERS EN TIEMPO REAL =====
export const subscribeToFiles = (subjectId: string, callback: (files: FileMetadata[]) => void) => {
  const q = query(
    collection(db, 'files'),
    where('subjectId', '==', subjectId),
    orderBy('uploadedAt', 'desc')
  );
  
  return onSnapshot(q, (querySnapshot) => {
    const files = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      uploadedAt: doc.data().uploadedAt?.toDate() || new Date()
    })) as FileMetadata[];
    
    callback(files);
  });
};

export const subscribeToNotifications = (userId: string, callback: (notifications: Notification[]) => void) => {
  const q = query(
    collection(db, 'notifications'),
    where('userId', '==', userId),
    orderBy('createdAt', 'desc'),
    limit(50)
  );
  
  return onSnapshot(q, (querySnapshot) => {
    const notifications = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate() || new Date()
    })) as Notification[];
    
    callback(notifications);
  });
};




