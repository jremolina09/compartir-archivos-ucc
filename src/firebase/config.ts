// Firebase Configuration
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getMessaging } from 'firebase/messaging';

// Configuración de Firebase - Tus credenciales reales
const firebaseConfig = {
  apiKey: "AIzaSyAXGU9UWeoUdA0HhP7ng2iAXcMnbDOK8qU",
  authDomain: "compartir-archivos-ucc.firebaseapp.com",
  projectId: "compartir-archivos-ucc",
  storageBucket: "compartir-archivos-ucc.firebasestorage.app",
  messagingSenderId: "207605063885",
  appId: "1:207605063885:web:f5b13ebc7144c8520fc984",
  measurementId: "G-TZFD7JDY6Q"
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



