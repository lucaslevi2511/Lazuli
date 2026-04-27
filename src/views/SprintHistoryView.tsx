import React from 'react';
import { Archive } from 'lucide-react';

export default function SprintHistoryView() {
  const sprints = [
    { id: 4, name: 'Sprint 4', startDate: '01 Out', endDate: '14 Out', stats: { tasks: 12, stories: 5, bugs: 3 }, status: 'Encerrada' },
    { id: 3, name: 'Sprint 3', startDate: '17 Set', endDate: '30 Set', stats: { tasks: 8, stories: 7, bugs: 4 }, status: 'Encerrada' },
    { id: 2, name: 'Sprint 2', startDate: '03 Set', endDate: '16 Set', stats: { tasks: 15, stories: 4, bugs: 2 }, status: 'Encerrada' },
    { id: 1, name: 'Sprint 1', startDate: '20 Ago', endDate: '02 Set', stats: { tasks: 10, stories: 6, bugs: 5 }, status: 'Encerrada' },
    { id: 0, name: 'Sprint 0', startDate: '06 Ago', endDate: '19 Ago', stats: { tasks: 5, stories: 2, bugs: 1 }, status: 'Encerrada' },
  ];

  return (
    <div className="p-8 max-w-5xl mx-auto h-full flex flex-col">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 mb-1">Histórico de Sprints</h1>
          <p className="text-gray-500 text-sm">Acompanhe as entregas realizadas em ciclos passados.</p>
        </div>
      </div>

      <div className="bg-white border text-left border-gray-200 rounded-lg shadow-sm flex flex-col flex-1 overflow-hidden">
        <div className="overflow-x-auto flex-1 p-2">
          <table className="min-w-full">
            <thead className="border-b border-gray-200">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Sprint</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Período</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Histórias</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Tasks</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Bugs</th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {sprints.map((sprint) => (
                <tr key={sprint.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-slate-800">
                    <div className="flex items-center">
                      <Archive size={16} className="text-gray-400 mr-2" />
                      {sprint.name}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {sprint.startDate} - {sprint.endDate}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {sprint.stats.stories}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {sprint.stats.tasks}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {sprint.stats.bugs}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">
                      {sprint.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
