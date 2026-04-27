import React, { useState } from 'react';
import { X, HelpCircle } from 'lucide-react';

interface EstimateDifficultyModalProps {
  cardId: string;
  onClose: () => void;
}

export default function EstimateDifficultyModal({ cardId, onClose }: EstimateDifficultyModalProps) {
  const [selectedPoint, setSelectedPoint] = useState<number | null>(null);
  const points = [1, 2, 3, 5, 8, 13, 21];

  return (
    <div className="fixed inset-0 bg-slate-900/60 flex items-center justify-center z-[60] p-4 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden transform transition-all">
        <div className="flex items-center justify-between p-5 border-b border-gray-100 bg-gray-50">
          <h2 className="text-lg font-bold text-slate-800 flex items-center">
            Estimar Dificuldade
            <HelpCircle size={16} className="ml-2 text-gray-400" title="Escolha um valor da sequência de Fibonacci para estimar o esforço." />
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 rounded-full p-1 hover:bg-gray-200 transition">
            <X size={20} />
          </button>
        </div>
        
        <div className="p-6">
          <p className="text-sm text-gray-600 mb-6 text-center">
            Qual o nível de esforço necessário para concluir a task <span className="font-mono font-medium">{cardId}</span>?
          </p>

          <div className="grid grid-cols-4 gap-3 mb-6">
            {points.map(pt => (
              <button
                key={pt}
                onClick={() => setSelectedPoint(pt)}
                className={`h-14 rounded-lg text-lg font-bold transition-all ${
                  selectedPoint === pt 
                    ? 'bg-blue-600 text-white shadow-md ring-2 ring-blue-600 ring-offset-2' 
                    : 'bg-white border-2 border-gray-200 text-slate-700 hover:border-blue-300 hover:bg-blue-50'
                }`}
              >
                {pt}
              </button>
            ))}
            <button
              onClick={() => setSelectedPoint(99)}
              className={`h-14 rounded-lg text-lg font-bold transition-all ${
                selectedPoint === 99 
                  ? 'bg-blue-600 text-white shadow-md ring-2 ring-blue-600 ring-offset-2' 
                  : 'bg-white border-2 border-gray-200 text-slate-700 hover:border-blue-300 hover:bg-blue-50'
              }`}
            >
              ?
            </button>
          </div>

          <div className="bg-orange-50 border border-orange-100 p-3 rounded-md text-xs text-orange-800 mb-2 flex items-start">
            <div className="mr-2 mt-0.5">⚠️</div>
            <p>Seus votos serão ocultos até que o gerente decida revelar e fechar a estimativa para toda a equipe.</p>
          </div>
        </div>
        
        <div className="p-5 border-t border-gray-100 flex justify-end space-x-3 bg-gray-50">
          <button 
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-white font-medium text-sm transition"
          >
            Cancelar
          </button>
          <button 
            onClick={onClose}
            disabled={selectedPoint === null}
            className={`px-4 py-2 text-white rounded-md font-medium text-sm transition shadow-sm ${
              selectedPoint === null ? 'bg-blue-300 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            Confirmar Voto
          </button>
        </div>
      </div>
    </div>
  );
}
