import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { GraduationCap } from 'lucide-react';
import { signInWithGoogle, signUpWithEmail, signInWithEmail, onAuthStateChange, UserProfile } from '../firebase/auth';

interface LoginPageProps {
  onLogin: (userProfile: UserProfile) => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      if (isSignup) {
        // Registro con email y contraseña
        const userProfile = await signUpWithEmail(
          email, 
          password, 
          name || email.split('@')[0],
          'estudiante', // Mantener por compatibilidad pero ya no se usa
          '1' // Default career - se completará después
        );
        
        if (userProfile) {
          onLogin(userProfile);
        } else {
          alert('Error al crear la cuenta');
        }
      } else {
        // Login con email y contraseña
        const userProfile = await signInWithEmail(email, password);
        
        if (userProfile) {
          onLogin(userProfile);
        } else {
          alert('Error al iniciar sesión');
        }
      }
    } catch (error: any) {
      console.error('Auth error:', error);
      alert('Error en la autenticación: ' + (error.message || 'Intenta de nuevo'));
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    try {
      const userProfile = await signInWithGoogle();
      if (userProfile) {
        onLogin(userProfile);
      } else {
        alert('Error al iniciar sesión con Google');
      }
    } catch (error: any) {
      console.error('Google login error:', error);
      alert('Error al iniciar sesión con Google: ' + (error.message || 'Intenta de nuevo'));
    } finally {
      setIsLoading(false);
    }
  };

  // Check for existing session on mount
  useEffect(() => {
    const unsubscribe = onAuthStateChange((userProfile) => {
      if (userProfile) {
        onLogin(userProfile);
      }
    });

    return () => unsubscribe();
  }, [onLogin]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-indigo-600 rounded-full">
              <GraduationCap className="w-12 h-12 text-white" />
            </div>
          </div>
          <CardTitle className="text-3xl">Universidad Cloud</CardTitle>
          <CardDescription>
            Sistema de gestión de archivos académicos
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleEmailLogin} className="space-y-4">
            {isSignup && (
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm">Nombre</label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 border rounded-md"
                  placeholder="Tu nombre"
                />
              </div>
            )}
            
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm">Correo electrónico</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 border rounded-md"
                placeholder="ejemplo@universidad.com"
                required
              />
            </div>
            
            <div className="space-y-2">
              <label htmlFor="password" className="text-sm">Contraseña</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 border rounded-md"
                placeholder="••••••••"
                required
                minLength={6}
              />
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full"
              size="lg"
            >
              {isLoading ? 'Procesando...' : (isSignup ? 'Crear cuenta' : 'Iniciar sesión')}
            </Button>
          </form>

          <div className="text-center">
            <button
              type="button"
              onClick={() => setIsSignup(!isSignup)}
              className="text-sm text-indigo-600 hover:text-indigo-700"
            >
              {isSignup ? '¿Ya tienes cuenta? Inicia sesión' : '¿No tienes cuenta? Regístrate'}
            </button>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">O prueba con</span>
            </div>
          </div>

          <Button
            type="button"
            onClick={handleGoogleLogin}
            disabled={isLoading}
            variant="outline"
            className="w-full"
            size="lg"
          >
            🔐 Iniciar sesión con Google
          </Button>

          <div className="text-center text-sm text-gray-600 mt-4">
            <p>Acceso para profesores y estudiantes</p>
            <p className="mt-2">Comparte y descarga materiales de clase</p>
            <div className="mt-4 p-3 bg-blue-50 rounded-lg text-left">
              <p className="font-medium text-blue-900">💡 Consejo:</p>
              <p className="text-xs text-blue-700 mt-1">
                Usa tu cuenta de Gmail para un acceso rápido y seguro.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
