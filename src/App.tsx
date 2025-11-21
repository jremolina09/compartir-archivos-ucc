import React, { useState, useEffect } from 'react';
import { Toaster } from 'sonner';
import { LoginPage } from './components/LoginPage';
import { Dashboard } from './components/Dashboard';
import { ProfileSetup } from './components/ProfileSetup';
import { UserProfile, onAuthStateChange, needsProfileSetup, updateUserProfile } from './firebase/auth';
import { getCareers, Career } from './firebase/firestore';

export default function App() {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [careers, setCareers] = useState<Career[]>([]);
  const [loadingCareers, setLoadingCareers] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChange(async (profile) => {
      setUserProfile(profile);
      
      // Si hay un usuario, cargar carreras para ProfileSetup si es necesario
      if (profile && needsProfileSetup(profile)) {
        loadCareers();
      }
    });
    return () => unsub();
  }, []);

  const loadCareers = async () => {
    try {
      setLoadingCareers(true);
      const careersData = await getCareers();
      setCareers(careersData);
    } catch (error) {
      console.error('Error loading careers:', error);
    } finally {
      setLoadingCareers(false);
    }
  };

  const handleLogin = (profile: UserProfile) => {
    setUserProfile(profile);
    
    // Si el perfil necesita completarse, cargar carreras
    if (needsProfileSetup(profile)) {
      loadCareers();
    }
  };

  const handleProfileComplete = async (data: { name: string; role: string; careerId: string }) => {
    if (!userProfile) return;
    
    try {
      const updatedProfile = await updateUserProfile(userProfile.uid, {
        name: data.name,
        role: data.role as 'profesor' | 'estudiante',
        careerId: data.careerId
      });
      
      if (updatedProfile) {
        setUserProfile(updatedProfile);
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Error al actualizar el perfil. Intenta de nuevo.');
    }
  };

  const handleLogout = () => {
    setUserProfile(null);
    setCareers([]);
  };

  if (!userProfile) {
    return <LoginPage onLogin={handleLogin} />;
  }

  // Si el perfil necesita completarse, mostrar ProfileSetup
  if (needsProfileSetup(userProfile)) {
    return (
      <ProfileSetup
        careers={careers}
        initialName={userProfile.name}
        userEmail={userProfile.email}
        userId={userProfile.uid}
        onComplete={handleProfileComplete}
      />
    );
  }

  return (
    <>
      <Toaster />
      <Dashboard userProfile={userProfile} onLogout={handleLogout} />
    </>
  );
}
