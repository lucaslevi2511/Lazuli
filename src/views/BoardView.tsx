import React, { useState } from 'react';
import { mockCards, mockUsers } from '../data/mockData';
import { Filter, MoreHorizontal, MessageSquare, Plus, CheckSquare, List, Users } from 'lucide-react';

interface BoardViewProps {
  onOpenCard: (id: string) => void;
  onNewCard: () => void;
  isAdmin: boolean;
}

export default function BoardView({ onOpenCard, onNewCard, isAdmin }: BoardViewProps) {
  const columns = [
    { id: 'A Fazer', title: 'A Fazer' },
    { id: 'Em Progresso', title: 'Em Progresso' },
    { id: 'Revisão', title: 'Revisão' },
    { id: 'Concluído', title: 'Concluído' },
  ];
  
  const [viewMode, setViewMode] = useState<'kanban' | 'list'>('kanban');

  // Helper function to map priority to a numeric value for sorting
  const getPriorityWeight = (priority: string) => {
    switch (priority) {
      case 'Urgente': return 4;
      case 'Alta': return 3;
      case 'Média': return 2;
      case 'Baixa': return 1;
      default: return 0;
    }
  };

  // Helper function to sort cards
  const sortCards = (cards: typeof mockCards) => {
    return [...cards].sort((a, b) => {
      // Primary sort by priority
      const pA = getPriorityWeight(a.priority);
      const pB = getPriorityWeight(b.priority);
      if (pA !== pB) {
        return pB - pA; // Descending (Higher priority first)
      }
      
      // Secondary sort by date (simplistic comparison for "DD MMM")
      const dateA = parseInt(a.dueDate.split(' ')[0]) || 0;
      const dateB = parseInt(b.dueDate.split(' ')[0]) || 0;
      return dateA - dateB; // Ascending (earlier dates first)
    });
  };

  return (
    <div className="h-full flex flex-col pt-6 px-6 overflow-hidden">
      <div className="flex justify-between items-center mb-6 shrink-0">
        <div>
          <div className="flex items-center space-x-3 mb-1">
            <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">Sprint Ativa</span>
            <span className="text-gray-500 text-sm">Termina em 4 dias</span>
          </div>
          <h1 className="text-3xl font-bold text-slate-900">Quadro da Sprint 5</h1>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex bg-gray-100 p-1 rounded-md mr-2">
            <button 
              onClick={() => setViewMode('kanban')}
              className={`flex items-center px-3 py-1.5 text-sm font-medium rounded-sm transition ${viewMode === 'kanban' ? 'bg-white shadow-sm text-slate-800' : 'text-gray-500 hover:text-slate-800'}`}
            >
              <CheckSquare size={16} className="mr-2" />
              Kanban
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={`flex items-center px-3 py-1.5 text-sm font-medium rounded-sm transition ${viewMode === 'list' ? 'bg-white shadow-sm text-slate-800' : 'text-gray-500 hover:text-slate-800'}`}
            >
              <List size={16} className="mr-2" />
              Lista
            </button>
          </div>

          <button className="flex items-center justify-center w-8 h-8 bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 transition" title="Ver Membros">
            <Users size={16} />
          </button>
          <button className="flex items-center space-x-2 bg-white border border-gray-300 text-slate-700 px-4 py-2 rounded shadow-sm hover:bg-gray-50 font-medium">
            <Filter size={16} />
            <span>Filtrar</span>
          </button>
        </div>
      </div>

      {/* Board Columns or List View */}
      {viewMode === 'kanban' ? (
        <div className="flex flex-1 space-x-6 overflow-x-auto pb-6">
          {columns.map(col => (
            <div key={col.id} className="w-80 flex flex-col shrink-0">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-slate-800 text-lg">{col.title}</h2>
                <div className="flex space-x-2">
                  {col.id === 'A Fazer' && isAdmin && (
                    <button onClick={onNewCard} className="p-1 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded" title="Novo card">
                      <Plus size={20} />
                    </button>
                  )}
                  <button className="text-gray-400 hover:text-gray-600">
                    <MoreHorizontal size={20} />
                  </button>
                </div>
              </div>
              
              <div className="flex-1 bg-gray-100 rounded-lg p-3 overflow-y-auto space-y-3 border border-gray-200">
                {sortCards(mockCards.filter(c => c.status === col.id)).map(card => {
                  const assignee = mockUsers.find(u => u.id === card.assigneeId);
                  
                  // Determine left border color based on tags
                  let borderClass = 'border-l-4 border-l-transparent';
                  if (card.tags.includes('Entrega em 24h')) {
                    borderClass = 'border-l-4 border-l-orange-400';
                  } else if (card.tags.includes('Planning Poker')) {
                    borderClass = 'border-l-4 border-l-purple-500';
                  } else if (card.tags.includes('Bloqueado')) {
                    borderClass = 'border-l-4 border-l-red-200'; // more discreet for Bloqueado
                  }
                  
                  return (
                    <div 
                      key={card.id}
                      onClick={() => onOpenCard(card.id)}
                      className={`bg-white p-4 rounded-md shadow-sm border-t border-r border-b border-gray-200 cursor-pointer hover:shadow hover:border-r-blue-300 hover:border-t-blue-300 hover:border-b-blue-300 transition group relative ${borderClass}`}
                    >
                      {card.hasNewComments && (
                        <div className="absolute -top-1.5 -right-1.5 bg-red-500 text-white w-5 h-5 rounded-full flex items-center justify-center shadow-sm">
                          <MessageSquare size={10} className="fill-white" />
                        </div>
                      )}
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex flex-wrap gap-2 mb-2">
                          <span className={`text-xs px-2 py-0.5 rounded font-medium ${
                            card.type === 'Bug' ? 'bg-red-50 text-red-700' : 'bg-gray-100 text-gray-700'
                          }`}>
                            {card.type}
                          </span>
                          
                          <span className={`text-xs px-2 py-0.5 rounded font-medium ${
                            card.priority === 'Alta' || card.priority === 'Urgente' ? 'bg-orange-50 text-orange-700' :
                            card.priority === 'Média' ? 'bg-yellow-50 text-yellow-700' :
                            'bg-blue-50 text-blue-700'
                          }`}>
                            {card.priority}
                          </span>

                          {card.tags.map(tag => (
                            <span key={tag} className={`text-xs px-2 py-0.5 rounded font-medium flex items-center ${
                              tag === 'Bloqueado' ? 'bg-red-100 text-red-800' : 
                              tag === 'Planning Poker' ? 'bg-purple-100 text-purple-800' :
                              'bg-orange-100 text-orange-800'
                            }`}>
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <h3 className="text-sm font-semibold text-slate-800 leading-tight mb-4 group-hover:text-blue-600">
                        {card.title}
                      </h3>
                      
                      <div className="flex items-center justify-between mt-auto">
                        <span className="text-xs text-gray-500 font-mono tracking-tighter bg-gray-50 px-1.5 py-0.5 rounded border border-gray-100">{card.id}</span>
                        
                        <div className="flex items-center space-x-3 text-gray-400 text-xs">
                          <span className="flex items-center whitespace-nowrap">{card.dueDate}</span>
                          {assignee && (
                            <img src={assignee.avatar} alt={assignee.name} className="h-6 w-6 rounded-full ml-1" />
                          )}
                          <div className="bg-gray-100 w-6 h-6 rounded-full flex items-center justify-center font-semibold text-gray-600">
                            {card.storyPoints ?? '-'}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto bg-white rounded-lg border border-gray-200 mb-6">
          {columns.map(col => {
            const colCards = sortCards(mockCards.filter(c => c.status === col.id));
            if (colCards.length === 0 && col.id !== 'A Fazer') return null; // Only show empty lists for 'A Fazer'
            
            return (
              <div key={col.id} className="mb-0">
                <div className="bg-gray-50 px-6 py-3 border-y border-gray-200 flex items-center justify-between sticky top-0 z-10">
                  <h2 className="font-bold text-slate-800 flex items-center">
                    {col.title} <span className="bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full text-xs font-semibold ml-3">{colCards.length}</span>
                  </h2>
                </div>
                <div className="divide-y divide-gray-100">
                  {colCards.map(card => {
                    const assignee = mockUsers.find(u => u.id === card.assigneeId);
                    
                    let tagClass = '';
                    if (card.tags.includes('Entrega em 24h')) tagClass = 'border-l-4 border-l-orange-400';
                    else if (card.tags.includes('Planning Poker')) tagClass = 'border-l-4 border-l-purple-500';
                    else if (card.tags.includes('Bloqueado')) tagClass = 'border-l-4 border-l-red-200';
                    else tagClass = 'border-l-4 border-l-transparent';
                    
                    return (
                      <div 
                        key={card.id} 
                        onClick={() => onOpenCard(card.id)} 
                        className={`flex items-center justify-between px-6 py-4 hover:bg-gray-50 cursor-pointer transition ${tagClass}`}
                      >
                        <div className="flex items-center flex-1 min-w-0 pr-4">
                          <span className="text-xs text-gray-500 font-mono tracking-tighter bg-gray-100 px-1.5 py-0.5 rounded border border-gray-200 w-20 flex-shrink-0 text-center mr-4">{card.id}</span>
                          <div className="flex flex-col min-w-0">
                            <div className="flex items-center space-x-2 mb-1">
                              <span className="font-semibold text-sm text-slate-800 truncate">{card.title}</span>
                              {card.hasNewComments && (
                                <MessageSquare size={14} className="text-red-500 flex-shrink-0" />
                              )}
                            </div>
                            <div className="flex flex-wrap items-center gap-2 mt-1">
                              <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${card.type === 'Bug' ? 'bg-red-50 text-red-700' : 'bg-gray-100 text-gray-700'}`}>
                                {card.type}
                              </span>
                              <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                                card.priority === 'Alta' || card.priority === 'Urgente' ? 'bg-orange-50 text-orange-700' :
                                card.priority === 'Média' ? 'bg-yellow-50 text-yellow-700' : 'bg-blue-50 text-blue-700'
                              }`}>
                                {card.priority}
                              </span>
                              {card.tags.map(tag => (
                                <span key={tag} className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                                  tag === 'Bloqueado' ? 'text-red-700 bg-red-50' : 
                                  tag === 'Planning Poker' ? 'text-purple-700 bg-purple-50' : 'text-orange-700 bg-orange-50'
                                }`}>
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-6 flex-shrink-0 ml-4">
                          <span className="text-xs text-gray-500 flex items-center w-16">{card.dueDate}</span>
                          <div className="bg-gray-100 w-7 h-7 rounded-full flex items-center justify-center font-semibold text-gray-600 text-xs">
                            {card.storyPoints ?? '-'}
                          </div>
                          <div className="w-8">
                            {assignee ? (
                              <img src={assignee.avatar} alt={assignee.name} className="h-7 w-7 rounded-full shadow-sm" title={assignee.name} />
                            ) : (
                              <div className="h-7 w-7 rounded-full bg-gray-100 border border-gray-200 border-dashed" title="Não atribuído" />
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  {colCards.length === 0 && (
                    <div className="px-6 py-8 text-center text-gray-400 text-sm italic">
                      Nenhuma task nesta coluna
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
