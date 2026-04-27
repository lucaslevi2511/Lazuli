import React from 'react';
import { X } from 'lucide-react';

interface CreateCardModalProps {
  onClose: () => void;
}

export default function CreateCardModal({ onClose }: CreateCardModalProps) {
  return (
    <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-slate-800">Criar Novo Card</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 rounded-full p-1 hover:bg-gray-100 transition">
            <X size={20} />
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto flex-1">
          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Título *</label>
              <input 
                type="text" 
                className="w-full p-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm" 
                placeholder="Ex: Implementar tela de login"
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Descrição</label>
              <textarea 
                className="w-full p-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none h-24 resize-none text-sm" 
                placeholder="Detalhes sobre a atividade..."
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Prioridade</label>
                <select className="w-full p-2.5 border border-gray-300 rounded-md bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm cursor-pointer">
                  <option>Baixa</option>
                  <option>Média</option>
                  <option>Alta</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Tipo</label>
                <select className="w-full p-2.5 border border-gray-300 rounded-md bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm cursor-pointer">
                  <option>Task</option>
                  <option>Bug</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Responsável</label>
                <select className="w-full p-2.5 border border-gray-300 rounded-md bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm cursor-pointer">
                  <option value="">Não atribuído</option>
                  <option value="u1">João Silva</option>
                  <option value="u2">Maria Santos</option>
                  <option value="u3">Pedro Gomes</option>
                  <option value="u4">Ana Lúcia</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Prazo</label>
                <input 
                  type="date" 
                  className="w-full p-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm cursor-pointer" 
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Estimativa</label>
                <select className="w-full p-2.5 border border-gray-300 rounded-md bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm cursor-pointer">
                  <option value="">Não estimada</option>
                  <option value="1">1 Ponto</option>
                  <option value="2">2 Pontos</option>
                  <option value="3">3 Pontos</option>
                  <option value="5">5 Pontos</option>
                  <option value="8">8 Pontos</option>
                  <option value="13">13 Pontos</option>
                  <option value="21">21 Pontos</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Critérios de Aceitação</label>
              <textarea 
                className="w-full p-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none h-20 text-sm font-mono resize-none leading-relaxed" 
                placeholder="- Botão de login na tela principal&#10;- Redirecionamento correto..."
              />
            </div>
          </form>
        </div>
        
        <div className="p-6 border-t border-gray-100 flex justify-end space-x-3 bg-gray-50 rounded-b-xl">
          <button 
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-100 font-medium text-sm transition"
          >
            Cancelar
          </button>
          <button 
            onClick={onClose}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium text-sm shadow-sm transition"
          >
            Criar Card
          </button>
        </div>
      </div>
    </div>
  );
}
