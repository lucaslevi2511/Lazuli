import React, { useState } from 'react';
import { LayoutDashboard, CheckSquare, FolderGit2, Users, FileText, Settings, Bell, Search, LogOut, Archive, Kanban } from 'lucide-react';
import { mockUsers, mockProjects } from './data/mockData';
import LoginView from './views/LoginView';
import DashboardView from './views/DashboardView';
import BoardView from './views/BoardView';
import BacklogView from './views/BacklogView';
import AdminProjectsView from './views/AdminProjectsView';
import SprintHistoryView from './views/SprintHistoryView';
import CreateCardModal from './modals/CreateCardModal';
import CardDetailModal from './modals/CardDetailModal';
import EstimateDifficultyModal from './modals/EstimateDifficultyModal';

export type ViewType = 'login' | 'dashboard' | 'board' | 'backlog' | 'admin_projects' | 'sprint_history';
export type ModalType = 'create_card' | 'card_detail' | 'estimate_difficulty' | null;

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('login');
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [activeProject, setActiveProject] = useState<string | null>(null);
  
  // App state
  const [isAdmin, setIsAdmin] = useState(false);
  
  const handleLogin = (role: 'admin' | 'dev') => {
    setIsAdmin(role === 'admin');
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setCurrentView('login');
    setActiveProject(null);
  };

  const handleProjectSelect = (id: string) => {
    setActiveProject(id);
    setCurrentView('board');
  };

  const openCard = (id: string) => {
    setSelectedCardId(id);
    setActiveModal('card_detail');
  };

  const closeModals = () => {
    setActiveModal(null);
    setSelectedCardId(null);
  };

  const currentUser = mockUsers[0]; // João Silva

  if (currentView === 'login') {
    return <LoginView onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen w-full font-sans bg-gray-50 text-gray-900 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col justify-between hidden md:flex">
        <div className="flex flex-col h-full">
          <div className="p-4 border-b border-gray-200 flex items-center mb-4">
            <div className="h-8 w-8 bg-blue-600 rounded flex items-center justify-center text-white mr-3">
              <Kanban size={18} />
            </div>
            <span className="font-bold text-lg">Lazuli</span>
          </div>

          <div className="px-4 pb-4 overflow-y-auto">
            <nav className="space-y-1 mb-8">
              <button 
                onClick={() => { setCurrentView('dashboard'); setActiveProject(null); }}
                className={`flex items-center w-full px-3 py-2 text-sm font-medium rounded-md ${currentView === 'dashboard' ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-600' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}
              >
                <LayoutDashboard size={18} className="mr-3" />
                Meus Projetos
              </button>
              {isAdmin && (
                <button 
                  onClick={() => { setCurrentView('admin_projects'); setActiveProject(null); }}
                  className={`flex items-center w-full px-3 py-2 text-sm font-medium rounded-md ${currentView === 'admin_projects' ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-600' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}
                >
                  <FolderGit2 size={18} className="mr-3" />
                  Projetos Admin
                </button>
              )}
            </nav>

            {activeProject && (
              <div>
                <div className="mb-4 px-3">
                  <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                    {mockProjects.find(p => p.id === activeProject)?.name || 'Projeto Selecionado'}
                  </h3>
                  <p className="text-sm text-gray-400">Sprint 5</p>
                </div>

                <nav className="space-y-1">
                  <button 
                    onClick={() => setCurrentView('board')}
                    className={`flex items-center w-full px-3 py-2 text-sm font-medium rounded-md ${currentView === 'board' ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-600' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}
                  >
                    <CheckSquare size={18} className="mr-3" />
                    Sprint Board
                  </button>
                  <button 
                    onClick={() => setCurrentView('backlog')}
                    className={`flex items-center w-full px-3 py-2 text-sm font-medium rounded-md ${currentView === 'backlog' ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-600' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}
                  >
                    <FolderGit2 size={18} className="mr-3" />
                    Backlog
                  </button>
                  <button 
                    className="flex items-center w-full px-3 py-2 text-sm font-medium rounded-md text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  >
                    <Users size={18} className="mr-3" />
                    Membros da Equipe
                  </button>
                  <button 
                    onClick={() => setCurrentView('sprint_history')}  
                    className={`flex items-center w-full px-3 py-2 text-sm font-medium rounded-md ${currentView === 'sprint_history' ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-600' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}
                  >
                    <Archive size={18} className="mr-3" />
                    Histórico de Sprints
                  </button>
                </nav>
              </div>
            )}
          </div>
        </div>

        <div className="p-4 border-t border-gray-200">
          <nav className="space-y-1">
            <button className="flex items-center w-full px-3 py-2 text-sm font-medium rounded-md text-gray-600 hover:bg-gray-50 hover:text-gray-900">
              <Settings size={18} className="mr-3" />
              Configurações
            </button>
            <button 
              onClick={handleLogout}
              className="flex items-center w-full px-3 py-2 text-sm font-medium rounded-md text-red-600 hover:bg-red-50 mt-4"
            >
              <LogOut size={18} className="mr-3" />
              Sair
            </button>
          </nav>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Topbar */}
        <header className="h-16 bg-slate-900 border-b border-gray-200 flex items-center justify-between px-6 text-white shrink-0">
          <div className="flex-1 flex items-center max-w-xl">
            <span className="font-bold text-xl mr-8 md:hidden">Lazuli</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="p-1 text-gray-300 hover:text-white rounded-full">
              <Bell size={20} />
            </button>
            <div className="h-8 w-8 rounded-full overflow-hidden border-2 border-slate-700 cursor-pointer">
              <img src={currentUser.avatar} alt={currentUser.name} className="h-full w-full object-cover" />
            </div>
          </div>
        </header>

        {/* View Content */}
        <div className="flex-1 overflow-auto bg-gray-50 relative">
          {currentView === 'dashboard' && <DashboardView onProjectSelect={handleProjectSelect} />}
          {currentView === 'board' && <BoardView onOpenCard={openCard} onNewCard={() => setActiveModal('create_card')} isAdmin={isAdmin} />}
          {currentView === 'backlog' && <BacklogView />}
          {currentView === 'admin_projects' && <AdminProjectsView />}
          {currentView === 'sprint_history' && <SprintHistoryView />}
        </div>
      </main>

      {/* Modals */}
      {activeModal === 'create_card' && (
        <CreateCardModal onClose={closeModals} />
      )}
      
      {activeModal === 'card_detail' && (
        <CardDetailModal 
          cardId={selectedCardId!} 
          onClose={closeModals} 
          onEstimate={() => setActiveModal('estimate_difficulty')} 
        />
      )}
      
      {activeModal === 'estimate_difficulty' && selectedCardId && (
        <EstimateDifficultyModal 
          cardId={selectedCardId} 
          onClose={() => setActiveModal('card_detail')} 
        />
      )}
    </div>
  );
}

