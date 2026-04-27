import React from 'react';
import { ViewType } from '../App';
import { mockProjects } from '../data/mockData';
import { FolderGit2, Users } from 'lucide-react';

interface DashboardViewProps {
  onProjectSelect: (id: string) => void;
}

export default function DashboardView({ onProjectSelect }: DashboardViewProps) {
  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Meus Projetos</h1>
        <p className="text-gray-500 mt-1">Selecione um projeto para acessar o board.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockProjects.filter(p => p.status === 'Ativo').map(project => (
          <div 
            key={project.id} 
            className="bg-white border text-left border-gray-200 rounded-lg p-6 hover:shadow-md hover:border-blue-300 transition cursor-pointer"
            onClick={() => onProjectSelect(project.id)}
          >
            <div className="flex items-center mb-4">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-md mr-3">
                <FolderGit2 size={24} />
              </div>
              <h2 className="text-lg font-bold text-slate-800">{project.name}</h2>
            </div>
            
            <div className="flex items-center text-sm text-gray-500 mt-4 pt-4 border-t border-gray-100">
              <Users size={16} className="mr-1" />
              <span>{project.memberCount} membros</span>
              <span className="ml-auto inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                {project.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
