import { useState } from 'react';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Label } from './ui/label';
import { Upload, CheckCircle2, AlertCircle } from 'lucide-react';
import { uploadFile, isValidFileType, isValidFileSize, formatFileSize } from '../firebase/storage';
import { saveFileMetadata, createNotification } from '../firebase/firestore';
import { FileMetadata } from '../firebase/storage';

interface Subject {
  id: string;
  name: string;
  careerId: string;
}

interface FileUploadProps {
  subjects: Subject[];
  userId: string;
  userName?: string;
  onUploadComplete: () => void;
}

export function FileUpload({ subjects, userId, userName = 'Usuario', onUploadComplete }: FileUploadProps) {
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  // Eliminar duplicados por ID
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

  const uniqueSubjects = removeDuplicatesById(subjects);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      
      // Validar tipo de archivo
      if (!isValidFileType(file)) {
        setErrorMessage('Tipo de archivo no permitido. Solo se permiten PDF, Word, Excel, PowerPoint, imágenes y archivos de texto.');
        setUploadStatus('error');
        return;
      }
      
      // Validar tamaño de archivo
      if (!isValidFileSize(file)) {
        setErrorMessage('El archivo es demasiado grande. El tamaño máximo es 50MB.');
        setUploadStatus('error');
        return;
      }
      
      setSelectedFile(file);
      setUploadStatus('idle');
      setErrorMessage('');
    }
  };

  const handleUpload = async () => {
    if (!selectedFile || !selectedSubject) {
      setErrorMessage('Por favor selecciona una materia y un archivo');
      setUploadStatus('error');
      return;
    }

    setIsUploading(true);
    setUploadStatus('idle');
    setErrorMessage('');

    try {
      // Subir archivo a Firebase Storage
      const fileMetadata = await uploadFile(selectedFile, selectedSubject, userId, userName);
      
      // Guardar metadatos en Firestore
      await saveFileMetadata(fileMetadata);
      
      // Crear notificación para otros usuarios de la materia
      const subject = subjects.find(s => s.id === selectedSubject);
      if (subject) {
        await createNotification({
          userId: '', // Se enviará a todos los usuarios inscritos
          title: 'Nuevo archivo disponible',
          message: `Se ha subido un nuevo archivo en ${subject.name}`,
          type: 'file_upload',
          read: false,
          subjectId: selectedSubject,
          fileId: fileMetadata.id
        });
      }
      
      setUploadStatus('success');
      setSelectedFile(null);
      setSelectedSubject('');
      
      // Reset file input
      const fileInput = document.getElementById('file-input') as HTMLInputElement;
      if (fileInput) fileInput.value = '';
      
      setTimeout(() => {
        setUploadStatus('idle');
        onUploadComplete();
      }, 2000);
      
    } catch (error: any) {
      console.error('Upload error:', error);
      setErrorMessage(error.message || 'Error al subir el archivo');
      setUploadStatus('error');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="subject">Materia</Label>
        <Select value={selectedSubject} onValueChange={setSelectedSubject}>
          <SelectTrigger>
            <SelectValue placeholder="Selecciona una materia" />
          </SelectTrigger>
          <SelectContent>
            {uniqueSubjects.map(subject => (
              <SelectItem key={subject.id} value={subject.id}>
                {subject.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="file-input">Archivo</Label>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-indigo-400 transition-colors">
          <input
            id="file-input"
            type="file"
            onChange={handleFileChange}
            className="hidden"
          />
          <label
            htmlFor="file-input"
            className="cursor-pointer flex flex-col items-center space-y-2"
          >
            <Upload className="w-10 h-10 text-gray-400" />
            <div className="text-center">
              <span className="text-sm text-indigo-600 hover:text-indigo-700">
                Haz clic para seleccionar
              </span>
              <p className="text-xs text-gray-500 mt-1">
                PDF, Word, Excel, PowerPoint, imágenes
              </p>
            </div>
          </label>
        </div>
        {selectedFile && (
          <div className="text-sm text-gray-600 mt-2">
            Archivo seleccionado: <span className="font-medium">{selectedFile.name}</span>
            <span className="text-gray-400 ml-2">
              ({formatFileSize(selectedFile.size)})
            </span>
          </div>
        )}
      </div>

      {uploadStatus === 'success' && (
        <div className="flex items-center space-x-2 text-green-600 bg-green-50 p-3 rounded-lg">
          <CheckCircle2 className="w-5 h-5" />
          <span className="text-sm">Archivo subido exitosamente</span>
        </div>
      )}

      {uploadStatus === 'error' && (
        <div className="flex items-center space-x-2 text-red-600 bg-red-50 p-3 rounded-lg">
          <AlertCircle className="w-5 h-5" />
          <span className="text-sm">{errorMessage}</span>
        </div>
      )}

      <Button
        onClick={handleUpload}
        disabled={!selectedFile || !selectedSubject || isUploading}
        className="w-full"
      >
        {isUploading ? (
          <>
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
            Subiendo...
          </>
        ) : (
          <>
            <Upload className="w-4 h-4 mr-2" />
            Subir Archivo
          </>
        )}
      </Button>
    </div>
  );
}
