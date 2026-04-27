import React, { useState } from 'react';
import { Kanban } from 'lucide-react';

interface LoginViewProps {
  onLogin: (role: 'admin' | 'dev') => void;
}

export default function LoginView({ onLogin }: LoginViewProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleDemoLogin = (role: 'admin' | 'dev') => {
    onLogin(role);
  };

  return (
    <div className="flex h-screen w-full items-center justify-center bg-slate-50 font-sans">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-sm border border-gray-100">
        <div className="flex items-center justify-center mb-8">
          <div className="h-10 w-10 bg-blue-600 rounded flex items-center justify-center text-white mr-3">
            <Kanban size={24} />
          </div>
          <span className="font-bold text-2xl text-slate-900">Lazuli</span>
        </div>
        
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">E-mail</label>
            <input 
              type="email" 
              className="w-full p-2 border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500 outline-none" 
              placeholder="exemplo@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Senha</label>
            <input 
              type="password" 
              className="w-full p-2 border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500 outline-none" 
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center">
              <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900"> Manter conectado </label>
            </div>
            <div className="text-sm">
              <a href="#" className="font-medium text-blue-600 hover:text-blue-500"> Esqueceu a senha? </a>
            </div>
          </div>
          
          <div className="pt-4 space-y-3">
            <button 
              className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition font-medium"
              onClick={() => handleDemoLogin('admin')}
            >
              Entrar como Admin / Gerente
            </button>
            <button 
              className="w-full bg-slate-800 text-white p-2 rounded hover:bg-slate-900 transition font-medium"
              onClick={() => handleDemoLogin('dev')}
            >
              Entrar como Desenvolvedor
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
