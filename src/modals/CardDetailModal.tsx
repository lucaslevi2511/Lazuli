import React, { useState } from 'react';
import { X, Bookmark, Paperclip, MessageSquare, CheckSquare, RefreshCcw, ChevronUp, AlertCircle } from 'lucide-react';
import { mockCards, mockUsers } from '../data/mockData';

interface CardDetailModalProps {
  cardId: string;
  onClose: () => void;
  onEstimate: () => void;
}

export default function CardDetailModal({ cardId, onClose, onEstimate }: CardDetailModalProps) {
  const card = mockCards.find(c => c.id === cardId) || mockCards[0];
  const assignee = mockUsers.find(u => u.id === card.assigneeId);
  
  const [activeTab, setActiveTab] = useState<'comentarios' | 'subtarefas'>('comentarios');

  return (
    <div className="fixed inset-0 bg-slate-900/40 flex items-center justify-center z-50 p-4 xl:p-8">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-5xl h-[85vh] flex flex-col md:flex-row overflow-hidden">
        
        {/* Left Side: Details (50%) */}
        <div className="w-full md:w-1/2 flex flex-col border-r border-gray-100 overflow-y-auto">
          <div className="p-6 pb-2 sticky top-0 bg-white z-10 flex items-center justify-between">
            <div className="flex items-center space-x-2 text-gray-500 font-mono text-xs">
              <Bookmark size={14} />
              <span className="bg-gray-100 px-2 py-1 rounded">{card.id}</span>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1 rounded-md hover:bg-gray-100 transition">
              <X size={20} />
            </button>
          </div>
          
          <div className="px-6 pb-6 pt-2 flex-1">
            <h1 className="text-xl font-bold text-slate-900 leading-tight mb-6">
              {card.title}
            </h1>

            <div className="grid grid-cols-2 gap-y-6 gap-x-4 mb-8">
              <div>
                <p className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">Status</p>
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-1.5"></div>
                  {card.status}
                </span>
              </div>
              
              <div>
                <p className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">Prioridade</p>
                <div className={`flex items-center text-sm font-medium ${
                  card.priority === 'Alta' || card.priority === 'Urgente' ? 'text-orange-600' :
                  card.priority === 'Média' ? 'text-yellow-600' :
                  'text-blue-600'
                }`}>
                  <ChevronUp size={16} className="mr-1" strokeWidth={3} />
                  {card.priority}
                </div>
              </div>
              
              <div>
                <p className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">Responsável</p>
                {assignee ? (
                  <div className="flex items-center text-sm font-medium text-slate-800">
                    <img src={assignee.avatar} alt={assignee.name} className="w-6 h-6 rounded-full mr-2" />
                    {assignee.name}
                  </div>
                ) : (
                  <span className="text-sm text-gray-400 font-medium">Não atribuído</span>
                )}
              </div>
              
              <div>
                <p className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider flex items-center">
                  Estimativa
                  <span className="ml-2 w-2 h-2 rounded-full bg-blue-500" title="Notificação: Precisa estimar"></span>
                </p>
                {card.storyPoints ? (
                  <div className="flex items-center text-sm">
                    <span className="font-semibold text-slate-800">{card.storyPoints} Pontos</span>
                    <button onClick={onEstimate} className="ml-3 text-xs text-blue-600 hover:text-blue-800 hover:underline">Reestimar</button>
                  </div>
                ) : (
                  <button onClick={onEstimate} className="text-sm font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded hover:bg-blue-100 transition">
                    Estimar dificuldade
                  </button>
                )}
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-sm font-bold text-slate-800 mb-3 border-b border-gray-100 pb-2">Descrição</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {card.description}
              </p>
            </div>

            {card.tags?.includes('Bloqueado') && card.blockedReason && (
              <div className="mb-6">
                <h3 className="text-sm font-bold text-red-600 mb-3 border-b border-red-100 pb-2 flex items-center">
                  <AlertCircle size={16} className="mr-2" />
                  Justificativa de Bloqueio
                </h3>
                <p className="text-sm text-red-600 leading-relaxed">
                  {card.blockedReason}
                </p>
              </div>
            )}

            {card.acceptanceCriteria && card.acceptanceCriteria.length > 0 && (
              <div>
                <h3 className="text-sm font-bold text-slate-800 mb-3 border-b border-gray-100 pb-2">Critérios de aceitação</h3>
                <ul className="list-disc pl-5 space-y-1.5">
                  {card.acceptanceCriteria.map((criteria, i) => (
                    <li key={i} className="text-sm text-gray-600 leading-normal">{criteria}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Activity/Subtasks (50%) */}
        <div className="w-full md:w-1/2 flex flex-col bg-slate-50">
          <div className="p-4 px-6 border-b border-gray-200 flex justify-between items-center shrink-0 bg-white">
            <h2 className="font-bold text-slate-800">Atividade</h2>
            <div className="flex items-center md:hidden">
              <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1">
                <X size={20} />
              </button>
            </div>
            <div className="hidden md:flex space-x-6 text-sm font-semibold">
              <button 
                onClick={() => setActiveTab('comentarios')}
                className={`py-1 border-b-2 transition ${activeTab === 'comentarios' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
              >
                Comentários
              </button>
              <button 
                onClick={() => setActiveTab('subtarefas')}
                className={`py-1 border-b-2 transition ${activeTab === 'subtarefas' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
              >
                Subtarefas
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {activeTab === 'comentarios' ? (
              <div className="space-y-6">
                <div className="flex space-x-3">
                  <div className="flex-shrink-0 mt-0.5">
                    <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">
                      <RefreshCcw size={12} />
                    </div>
                  </div>
                  <div className="flex-1 text-sm pt-0.5">
                    <p className="text-gray-600">
                      <span className="font-semibold text-slate-800">Maria Santos</span> alterou o status para <span className="bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded text-xs">Em Progresso</span>
                    </p>
                    <p className="text-gray-400 text-xs mt-0.5">Hoje às 09:15</p>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <img src={mockUsers[1].avatar} className="w-8 h-8 rounded-full shadow-sm" alt="Maria" />
                  <div className="flex-1">
                    <div className="flex items-baseline space-x-2 mb-1">
                      <span className="font-semibold text-sm text-slate-800">Maria Santos</span>
                      <span className="text-xs text-gray-400">Hoje às 09:20</span>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-gray-200 text-sm text-gray-700 shadow-sm">
                      Começando a integração com o provedor Google. A documentação inicial parece boa.
                    </div>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <img src={mockUsers[2].avatar} className="w-8 h-8 rounded-full shadow-sm" alt="Pedro" />
                  <div className="flex-1">
                    <div className="flex items-baseline space-x-2 mb-1">
                      <span className="font-semibold text-sm text-slate-800">Pedro Gomes</span>
                      <span className="text-xs text-gray-400">Hoje às 11:50</span>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-gray-200 text-sm text-gray-700 shadow-sm">
                      Revisei o fluxo no diagrama anexo e parece correto. Falta apenas tratar o refresh token de forma segura no backend antes de fecharmos a PR.
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-sm text-slate-800">Checklist do Desenvolvedor</h3>
                  <button className="text-xs text-blue-600 hover:underline">Adicionar item</button>
                </div>
                
                <div className="space-y-2">
                  <label className="flex items-start space-x-3 p-3 bg-white border border-gray-200 rounded-md shadow-sm cursor-pointer hover:bg-gray-50 transition">
                    <input type="checkbox" className="mt-0.5 h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" defaultChecked />
                    <span className="text-sm text-gray-600 line-through">Analisar documentação OAuth</span>
                  </label>
                  <label className="flex items-start space-x-3 p-3 bg-white border border-gray-200 rounded-md shadow-sm cursor-pointer hover:bg-gray-50 transition">
                    <input type="checkbox" className="mt-0.5 h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" defaultChecked />
                    <span className="text-sm text-gray-600 line-through">Configurar credenciais no Google Cloud Console</span>
                  </label>
                  <label className="flex items-start space-x-3 p-3 bg-white border border-blue-200 rounded-md shadow-sm cursor-pointer hover:bg-blue-50 transition">
                    <input type="checkbox" className="mt-0.5 h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
                    <span className="text-sm text-gray-800 font-medium">Implementar callback/redirect no frontend</span>
                  </label>
                  <label className="flex items-start space-x-3 p-3 bg-white border border-gray-200 rounded-md shadow-sm cursor-pointer hover:bg-gray-50 transition">
                    <input type="checkbox" className="mt-0.5 h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
                    <span className="text-sm text-gray-700">Tratar renovação de tokens (Refresh token)</span>
                  </label>
                </div>
                
                <div className="mt-4 bg-gray-200 rounded-full h-1.5 w-full overflow-hidden">
                  <div className="bg-blue-600 h-full w-1/2"></div>
                </div>
                <p className="text-xs text-gray-500 text-right">50% Concluído</p>
              </div>
            )}
          </div>

          <div className="p-4 bg-white border-t border-gray-200 shrink-0">
            <div className="flex items-start space-x-3">
              <img src={mockUsers[0].avatar} className="w-8 h-8 rounded-full shrink-0" alt="Current User" />
              <div className="flex-1 border border-gray-300 rounded-lg overflow-hidden focus-within:ring-1 focus-within:ring-blue-500 focus-within:border-blue-500 transition-shadow bg-white">
                <textarea 
                  className="w-full p-3 resize-none outline-none text-sm min-h-[60px]" 
                  placeholder={activeTab === 'comentarios' ? "Adicionar um comentário..." : "Adicionar novo item ao checklist..."}
                ></textarea>
                <div className="flex justify-between items-center bg-gray-50 px-3 py-2 border-t border-gray-200">
                  <div className="flex space-x-2 text-gray-400">
                    <button className="hover:text-gray-600 p-1"><span className="text-sm font-bold">@</span></button>
                    <button className="hover:text-gray-600 p-1"><Paperclip size={16} /></button>
                  </div>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded text-sm font-medium transition shadow-sm">
                    {activeTab === 'comentarios' ? 'Salvar' : 'Adicionar'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}
