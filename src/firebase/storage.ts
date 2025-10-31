import { 
  ref, 
  uploadBytes, 
  getDownloadURL, 
  deleteObject,
  listAll,
  getMetadata
} from 'firebase/storage';
import { storage } from './config';

export interface FileMetadata {
  id: string;
  name: string;
  originalName: string;
  size: number;
  type: string;
  subjectId: string;
  uploadedBy: string;
  uploadedAt: Date;
  downloadUrl: string;
  storagePath: string;
}

// Subir archivo
export const uploadFile = async (
  file: File, 
  subjectId: string, 
  userId: string,
  userName?: string
): Promise<FileMetadata> => {
  try {
    // Crear referencia única para el archivo
    const timestamp = Date.now();
    const fileName = `${timestamp}_${file.name}`;
    const storagePath = `files/${subjectId}/${userId}/${fileName}`;
    const storageRef = ref(storage, storagePath);
    
    // Subir archivo
    const snapshot = await uploadBytes(storageRef, file);
    
    // Obtener URL de descarga
    const downloadUrl = await getDownloadURL(snapshot.ref);
    
    // Crear metadatos del archivo
    const fileMetadata: FileMetadata = {
      id: `${subjectId}_${userId}_${timestamp}`,
      name: fileName,
      originalName: file.name,
      size: file.size,
      type: file.type,
      subjectId,
      uploadedBy: userName || userId, // Usar nombre si está disponible, sino usar ID
      uploadedAt: new Date(),
      downloadUrl,
      storagePath
    };
    
    return fileMetadata;
  } catch (error) {
    console.error('Error uploading file:', error);
    throw error;
  }
};

// Descargar archivo
export const downloadFile = async (downloadUrl: string, fileName: string): Promise<void> => {
  try {
    // Usar método directo sin fetch para evitar problemas de CORS
    // Crear un enlace temporal y abrirlo directamente
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = fileName;
    link.target = '_blank'; // Abrir en nueva pestaña si es necesario
    link.rel = 'noopener noreferrer'; // Seguridad
    
    // Agregar al DOM, hacer clic, y remover
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // También intentar abrir directamente en caso de que el download no funcione
    // Esto permite que el navegador maneje la descarga o abra el archivo
    setTimeout(() => {
      const newWindow = window.open(downloadUrl, '_blank');
      if (!newWindow) {
        console.warn('No se pudo abrir la ventana de descarga. Usa el enlace manualmente.');
      }
    }, 100);
  } catch (error) {
    console.error('Error downloading file:', error);
    // Si falla, abrir la URL directamente
    window.open(downloadUrl, '_blank');
    throw error;
  }
};

// Eliminar archivo
export const deleteFile = async (storagePath: string): Promise<void> => {
  try {
    const storageRef = ref(storage, storagePath);
    await deleteObject(storageRef);
  } catch (error) {
    console.error('Error deleting file:', error);
    throw error;
  }
};

// Obtener metadatos del archivo
export const getFileMetadata = async (storagePath: string) => {
  try {
    const storageRef = ref(storage, storagePath);
    const metadata = await getMetadata(storageRef);
    return metadata;
  } catch (error) {
    console.error('Error getting file metadata:', error);
    throw error;
  }
};

// Listar archivos de una materia
export const listFilesInSubject = async (subjectId: string): Promise<string[]> => {
  try {
    const subjectRef = ref(storage, `files/${subjectId}`);
    const result = await listAll(subjectRef);
    
    const filePaths: string[] = [];
    
    // Recursivamente obtener todos los archivos
    const getAllFiles = async (folderRef: any) => {
      const folderResult = await listAll(folderRef);
      
      // Agregar archivos de esta carpeta
      filePaths.push(...folderResult.items.map(item => item.fullPath));
      
      // Procesar subcarpetas recursivamente
      for (const folder of folderResult.prefixes) {
        await getAllFiles(folder);
      }
    };
    
    await getAllFiles(subjectRef);
    return filePaths;
  } catch (error) {
    console.error('Error listing files:', error);
    throw error;
  }
};

// Formatear tamaño de archivo
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

// Validar tipo de archivo
export const isValidFileType = (file: File): boolean => {
  const allowedTypes = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-powerpoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'image/jpeg',
    'image/png',
    'image/gif',
    'text/plain'
  ];
  
  return allowedTypes.includes(file.type);
};

// Validar tamaño de archivo (máximo 50MB)
export const isValidFileSize = (file: File, maxSizeMB: number = 50): boolean => {
  const maxSizeBytes = maxSizeMB * 1024 * 1024;
  return file.size <= maxSizeBytes;
};




