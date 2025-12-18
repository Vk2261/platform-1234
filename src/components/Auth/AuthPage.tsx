import React, { useState } from 'react';
import { LoginForm } from './LoginForm';
import { RegisterForm } from './RegisterForm';

interface AuthPageProps {
  onAuth: (user: any) => void;
}

export function AuthPage({ onAuth }: AuthPageProps) {
  const [isLogin, setIsLogin] = useState(true);

  const handleLogin = (email: string, password: string, role: string) => {
    // Simulate successful login
    const user = {
      id: Date.now().toString(),
      email,
      role,
      name: email.split('@')[0]
    };
    onAuth(user);
  };

  const handleRegister = (userData: any) => {
    // Simulate successful registration
    const user = {
      id: Date.now().toString(),
      email: userData.email,
      role: userData.role,
      name: userData.name
    };
    onAuth(user);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {isLogin ? (
          <LoginForm 
            onLogin={handleLogin} 
            onToggleMode={() => setIsLogin(false)} 
          />
        ) : (
          <RegisterForm 
            onRegister={handleRegister} 
            onToggleMode={() => setIsLogin(true)} 
          />
        )}
      </div>
    </div>
  );
}