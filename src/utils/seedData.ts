// Script para poblar la base de datos con datos de prueba
import { 
  createCareer, 
  createSubject, 
  createNotification,
  Career,
  Subject 
} from '../firebase/firestore';

export const seedData = async () => {
  console.log('🌱 Iniciando población de datos de prueba...');

  try {
    // Crear carreras
    const careers: Omit<Career, 'id' | 'createdAt'>[] = [
      {
        name: 'Ingeniería de Sistemas',
        description: 'Carrera enfocada en el desarrollo de software y sistemas informáticos'
      },
      {
        name: 'Ingeniería Industrial',
        description: 'Carrera enfocada en la optimización de procesos industriales'
      },
      {
        name: 'Administración de Empresas',
        description: 'Carrera enfocada en la gestión empresarial y administrativa'
      }
    ];

    const createdCareers: string[] = [];
    for (const career of careers) {
      const careerId = await createCareer(career);
      createdCareers.push(careerId);
      console.log(`✅ Carrera creada: ${career.name} (ID: ${careerId})`);
    }

    // Crear materias para cada carrera
    const subjects: Omit<Subject, 'id' | 'createdAt'>[] = [
      // Ingeniería de Sistemas
      {
        name: 'Programación I',
        careerId: createdCareers[0],
        professorId: 'profesor1', // ID de profesor de prueba
        description: 'Fundamentos de programación'
      },
      {
        name: 'Base de Datos',
        careerId: createdCareers[0],
        professorId: 'profesor1',
        description: 'Diseño y gestión de bases de datos'
      },
      {
        name: 'Estructuras de Datos',
        careerId: createdCareers[0],
        professorId: 'profesor2',
        description: 'Algoritmos y estructuras de datos'
      },
      // Ingeniería Industrial
      {
        name: 'Investigación de Operaciones',
        careerId: createdCareers[1],
        professorId: 'profesor3',
        description: 'Optimización de procesos industriales'
      },
      {
        name: 'Gestión de Calidad',
        careerId: createdCareers[1],
        professorId: 'profesor3',
        description: 'Control y mejora de calidad'
      },
      // Administración de Empresas
      {
        name: 'Contabilidad General',
        careerId: createdCareers[2],
        professorId: 'profesor4',
        description: 'Principios contables básicos'
      },
      {
        name: 'Marketing Digital',
        careerId: createdCareers[2],
        professorId: 'profesor4',
        description: 'Estrategias de marketing en línea'
      }
    ];

    const createdSubjects: string[] = [];
    for (const subject of subjects) {
      const subjectId = await createSubject(subject);
      createdSubjects.push(subjectId);
      console.log(`✅ Materia creada: ${subject.name} (ID: ${subjectId})`);
    }

    // Crear algunas notificaciones de ejemplo
    const notifications = [
      {
        userId: 'usuario1', // ID de usuario de prueba
        title: 'Bienvenido a la plataforma',
        message: 'Te damos la bienvenida a Universidad Cloud. Explora las materias disponibles.',
        type: 'general' as const,
        read: false
      },
      {
        userId: 'usuario1',
        title: 'Nuevo archivo disponible',
        message: 'Se ha subido un nuevo material en Programación I',
        type: 'file_upload' as const,
        read: false,
        subjectId: createdSubjects[0]
      }
    ];

    for (const notification of notifications) {
      const notificationId = await createNotification(notification);
      console.log(`✅ Notificación creada: ${notification.title} (ID: ${notificationId})`);
    }

    console.log('🎉 Datos de prueba creados exitosamente!');
    console.log('\n📋 Resumen:');
    console.log(`- ${createdCareers.length} carreras creadas`);
    console.log(`- ${createdSubjects.length} materias creadas`);
    console.log(`- ${notifications.length} notificaciones creadas`);
    
    return {
      careers: createdCareers,
      subjects: createdSubjects,
      notifications: notifications.length
    };

  } catch (error) {
    console.error('❌ Error creando datos de prueba:', error);
    throw error;
  }
};

// Función para ejecutar desde la consola del navegador
export const runSeedData = () => {
  if (typeof window !== 'undefined') {
    seedData().then(() => {
      console.log('✅ Datos de prueba creados exitosamente!');
    }).catch(error => {
      console.error('❌ Error:', error);
    });
  }
};

