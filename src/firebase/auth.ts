import { 
  signInWithPopup, 
  signOut, 
  onAuthStateChanged, 
  User,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile
} from 'firebase/auth';
import { doc, setDoc, getDoc, collection, query, where, getDocs } from 'firebase/firestore';
import { auth, googleProvider, db } from './config';

export interface UserProfile {
  uid: string;
  email: string;
  name: string;
  role: 'profesor' | 'estudiante';
  careerId: string;
  createdAt: Date;
  photoURL?: string;
}

// Login con Google
export const signInWithGoogle = async (): Promise<UserProfile | null> => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;
    
    // Crear o actualizar perfil en Firestore
    const userProfile = await createOrUpdateUserProfile(user);
    return userProfile;
  } catch (error) {
    console.error('Error signing in with Google:', error);
    throw error;
  }
};

// Registro con email y contraseña
export const signUpWithEmail = async (
  email: string, 
  password: string, 
  name: string,
  role: 'profesor' | 'estudiante' = 'estudiante',
  careerId: string = '1'
): Promise<UserProfile | null> => {
  try {
    // Verificar si el correo ya existe con otro rol en Firestore
    // Nota: Esta validación es preventiva, pero la validación principal se hace en ProfileSetup
    const checkResult = await checkEmailWithDifferentRole(email, role);
    if (checkResult.exists) {
      const roleText = checkResult.existingRole === 'profesor' ? 'profesor' : 'estudiante';
      throw new Error(`Este correo electrónico ya está registrado como ${roleText}. No puedes registrarte con ambos roles.`);
    }
    
    const result = await createUserWithEmailAndPassword(auth, email, password);
    const user = result.user;
    
    // Actualizar perfil del usuario
    await updateProfile(user, { displayName: name });
    
    // Crear perfil en Firestore
    const userProfile = await createOrUpdateUserProfile(user, { role, careerId });
    return userProfile;
  } catch (error) {
    console.error('Error signing up:', error);
    throw error;
  }
};

// Login con email y contraseña
export const signInWithEmail = async (email: string, password: string): Promise<UserProfile | null> => {
  try {
    const result = await signInWithEmailAndPassword(auth, email, password);
    const user = result.user;
    
    // Obtener perfil desde Firestore
    const userProfile = await getUserProfile(user.uid);
    return userProfile;
  } catch (error) {
    console.error('Error signing in:', error);
    throw error;
  }
};

// Logout
export const logout = async (): Promise<void> => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error('Error signing out:', error);
    throw error;
  }
};

// Crear o actualizar perfil de usuario en Firestore
const createOrUpdateUserProfile = async (
  user: User, 
  additionalData?: Partial<UserProfile>
): Promise<UserProfile | null> => {
  try {
    const userRef = doc(db, 'users', user.uid);
    const userSnap = await getDoc(userRef);
    
    const userProfile: UserProfile = {
      uid: user.uid,
      email: user.email || '',
      name: user.displayName || user.email?.split('@')[0] || 'Usuario',
      role: additionalData?.role || 'estudiante',
      careerId: additionalData?.careerId || '1',
      createdAt: userSnap.exists() ? userSnap.data().createdAt : new Date(),
      photoURL: user.photoURL || undefined
    };
    
    await setDoc(userRef, userProfile, { merge: true });
    return userProfile;
  } catch (error) {
    console.error('Error creating/updating user profile:', error);
    return null;
  }
};

// Obtener perfil de usuario desde Firestore
export const getUserProfile = async (uid: string): Promise<UserProfile | null> => {
  try {
    const userRef = doc(db, 'users', uid);
    const userSnap = await getDoc(userRef);
    
    if (userSnap.exists()) {
      return userSnap.data() as UserProfile;
    }
    return null;
  } catch (error) {
    console.error('Error getting user profile:', error);
    return null;
  }
};

// Verificar si el perfil del usuario necesita ser completado
export const needsProfileSetup = (userProfile: UserProfile | null): boolean => {
  if (!userProfile) return true;
  
  // Si el careerId es '1' (valor por defecto), necesita completar perfil
  if (userProfile.careerId === '1') {
    return true;
  }
  
  // Si no tiene careerId válido, necesita completar perfil
  if (!userProfile.careerId || userProfile.careerId === '') {
    return true;
  }
  
  // Si el rol no está definido correctamente, necesita completar perfil
  if (!userProfile.role || (userProfile.role !== 'profesor' && userProfile.role !== 'estudiante')) {
    return true;
  }
  
  return false;
};

// Actualizar perfil del usuario
export const updateUserProfile = async (
  uid: string, 
  updates: Partial<UserProfile>
): Promise<UserProfile | null> => {
  try {
    const userRef = doc(db, 'users', uid);
    const userSnap = await getDoc(userRef);
    
    if (!userSnap.exists()) {
      console.error('User profile does not exist');
      return null;
    }
    
    const currentData = userSnap.data() as UserProfile;
    
    // Si se está actualizando el rol, validar que el correo no exista con otro rol
    if (updates.role && updates.role !== currentData.role && currentData.email) {
      const checkResult = await checkEmailWithDifferentRole(
        currentData.email,
        updates.role,
        uid
      );
      
      if (checkResult.exists) {
        const roleText = checkResult.existingRole === 'profesor' ? 'profesor' : 'estudiante';
        throw new Error(`Este correo electrónico ya está registrado como ${roleText}. No puedes tener ambos roles.`);
      }
    }
    
    const updatedProfile: UserProfile = {
      ...currentData,
      ...updates,
      uid // Asegurar que el uid no cambie
    };
    
    await setDoc(userRef, updatedProfile, { merge: true });
    return updatedProfile;
  } catch (error) {
    console.error('Error updating user profile:', error);
    throw error;
  }
};

// Listener para cambios de autenticación
export const onAuthStateChange = (callback: (user: UserProfile | null) => void) => {
  return onAuthStateChanged(auth, async (user) => {
    if (user) {
      const userProfile = await getUserProfile(user.uid);
      callback(userProfile);
    } else {
      callback(null);
    }
  });
};

// Obtener usuario actual
export const getCurrentUser = (): User | null => {
  return auth.currentUser;
};

// Verificar si un correo ya existe con otro rol
export const checkEmailWithDifferentRole = async (
  email: string, 
  newRole: 'profesor' | 'estudiante',
  currentUserId?: string
): Promise<{ exists: boolean; existingRole?: 'profesor' | 'estudiante' }> => {
  try {
    const usersRef = collection(db, 'users');
    const q = query(usersRef, where('email', '==', email.toLowerCase().trim()));
    const querySnapshot = await getDocs(q);
    
    for (const docSnap of querySnapshot.docs) {
      const userData = docSnap.data() as UserProfile;
      // Si es el mismo usuario, ignorar
      if (currentUserId && userData.uid === currentUserId) {
        continue;
      }
      // Si el correo existe con un rol diferente, retornar true
      if (userData.role && userData.role !== newRole) {
        return { exists: true, existingRole: userData.role };
      }
    }
    
    return { exists: false };
  } catch (error) {
    console.error('Error checking email with different role:', error);
    return { exists: false };
  }
};




