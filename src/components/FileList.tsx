import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Download, Trash2, Calendar, User, FileText } from 'lucide-react';
import { getFilesBySubject, deleteFileMetadata } from '../firebase/firestore';
import { downloadFile, deleteFile, FileMetadata } from '../firebase/storage';
import { formatFileSize } from '../firebase/storage';

interface FileListProps {
  subjectId: string;
  userId: string;
  canDelete?: boolean; // Solo el creador de la materia puede eliminar
}

export function FileList({ subjectId, userId, canDelete = false }: FileListProps) {
  const [files, setFiles] = useState<FileMetadata[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadFiles();
  }, [subjectId]);

  const loadFiles = async () => {
    try {
      setLoading(true);
      setError('');
      console.log('🔍 Cargando archivos para materia:', subjectId);
      const filesData = await getFilesBySubject(subjectId);
      console.log('✅ Archivos cargados:', filesData.length, 'archivos encontrados');
      console.log('📋 Detalles de archivos:', filesData);
      setFiles(filesData);
      if (filesData.length === 0) {
        console.log('⚠️ No se encontraron archivos para esta materia');
      }
    } catch (error: any) {
      console.error('❌ Error loading files:', error);
      setError(`Error al cargar los archivos: ${error.message || 'Error desconocido'}`);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (file: FileMetadata) => {
    try {
      await downloadFile(file.downloadUrl, file.originalName);
    } catch (error: any) {
      console.error('Error downloading file:', error);
      alert('Error al descargar el archivo: ' + error.message);
    }
  };

  const handleDelete = async (file: FileMetadata) => {
    if (!confirm('¿Estás seguro de que quieres eliminar este archivo?')) {
      return;
    }

    try {
      // Eliminar archivo de Storage
      await deleteFile(file.storagePath);
      
      // Eliminar metadatos de Firestore
      await deleteFileMetadata(file.id);
      
      // Recargar lista
      await loadFiles();
    } catch (error: any) {
      console.error('Error deleting file:', error);
      alert('Error al eliminar el archivo: ' + error.message);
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

  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto"></div>
        <p className="mt-2 text-gray-600">Cargando archivos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-red-600">{error}</p>
        <Button onClick={loadFiles} className="mt-2" variant="outline">
          Reintentar
        </Button>
      </div>
    );
  }

  if (files.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <FileText className="w-12 h-12 mx-auto mb-4 text-gray-300" />
        <p>No hay archivos en esta materia</p>
        <p className="text-sm mt-1">Los archivos aparecerán aquí cuando se suban</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {files.map((file) => (
        <Card key={file.id} className="hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-indigo-100 rounded-lg">
                    <FileText className="w-5 h-5 text-indigo-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-gray-900 truncate">
                      {file.originalName}
                    </h3>
                    <div className="flex items-center space-x-4 mt-1 text-xs text-gray-500">
                      <span className="flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        {formatDate(file.uploadedAt)}
                      </span>
                      <span className="flex items-center">
                        <User className="w-3 h-3 mr-1" />
                        {file.uploadedBy}
                      </span>
                      <span>{formatFileSize(file.size)}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Badge variant="secondary" className="text-xs">
                  {file.type.split('/')[1]?.toUpperCase() || 'FILE'}
                </Badge>
                
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleDownload(file)}
                  className="flex items-center space-x-1"
                >
                  <Download className="w-4 h-4" />
                  <span>Descargar</span>
                </Button>
                
                {/* Solo el creador de la materia puede eliminar archivos */}
                {canDelete && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDelete(file)}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}