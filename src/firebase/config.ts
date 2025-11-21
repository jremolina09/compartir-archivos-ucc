// Firebase Configuration
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getMessaging } from 'firebase/messaging';

// Configuración de Firebase - Usando variables de entorno
// Las credenciales se cargan desde el archivo .env (no se sube a GitHub)
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyAXGU9UWeoUdA0HhP7ng2iAXcMnbDOK8qU",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "compartir-archivos-ucc.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "compartir-archivos-ucc",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "compartir-archivos-ucc.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "207605063885",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:207605063885:web:f5b13ebc7144c8520fc984",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-TZFD7JDY6Q"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Inicializar servicios
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const messaging = getMessaging(app);

// Configurar proveedor de Google
export const googleProvider = new GoogleAuthProvider();
googleProvider.addScope('email');
googleProvider.addScope('profile');

export default app;



