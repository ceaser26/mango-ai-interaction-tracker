import React, { useState, useMemo } from 'react';
import { TotalCostCard } from '../components/TotalCostCard';
import { CostByModelChart } from '../components/CostByModelChart';
import { generateMockData, AIInteraction } from '../utils/mockData';
import { LogOutIcon } from '@heroicons/react/solid';
import { useAuth } from '../context/AuthContext';

export const DashboardPage: React.FC = () => {
  const { user, logout } = useAuth();
  const [interactions] = useState<AIInteraction[]>(generateMockData(100));
  const [filter, setFilter] = useState({
    model: '',
    project: '',
    startDate: '',
    endDate: ''
  });

  const filteredInteractions = useMemo(() => {
    return interactions.filter(interaction => {
      const matchesModel = !filter.model || interaction.model === filter.model;
      const matchesProject = !filter.project || interaction.project === filter.project;
      const matchesStartDate = !filter.startDate || new Date(interaction.timestamp) >= new Date(filter.startDate);
      const matchesEndDate = !filter.endDate || new Date(interaction.timestamp) <= new Date(filter.endDate);

      return matchesModel && matchesProject && matchesStartDate && matchesEndDate;
    });
  }, [interactions, filter]);

  const uniqueModels = [...new Set(interactions.map(i => i.model))];
  const uniqueProjects = [...new Set(interactions.map(i => i.project))];

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="container mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">AI Interaction Dashboard</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-600">Welcome, {user?.username}</span>
            <button 
              onClick={logout} 
              className="bg-red-500 text-white px-3 py-2 rounded-md hover:bg-red-600 flex items-center"
            >
              <LogOutIcon className="h-5 w-5 mr-2" /> Logout
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="md:col-span-1">
            <TotalCostCard interactions={filteredInteractions} />
          </div>
          <div className="md:col-span-2">
            <CostByModelChart interactions={filteredInteractions} />
          </div>
        </div>

        <div className="bg-white shadow-md rounded-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Filters</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <select 
              value={filter.model} 
              onChange={(e) => setFilter({...filter, model: e.target.value})}
              className="border rounded-md p-2"
            >
              <option value="">All Models</option>
              {uniqueModels.map(model => (
                <option key={model} value={model}>{model}</option>
              ))}
            </select>

            <select 
              value={filter.project} 
              onChange={(e) => setFilter({...filter, project: e.target.value})}
              className="border rounded-md p-2"
            >
              <option value="">All Projects</option>
              {uniqueProjects.map(project => (
                <option key={project} value={project}>{project}</option>
              ))}
            </select>

            <input 
              type="date" 
              value={filter.startDate} 
              onChange={(e) => setFilter({...filter, startDate: e.target.value})}
              className="border rounded-md p-2"
              placeholder="Start Date"
            />

            <input 
              type="date" 
              value={filter.endDate} 
              onChange={(e) => setFilter({...filter, endDate: e.target.value})}
              className="border rounded-md p-2"
              placeholder="End Date"
            />
          </div>
        </div>
      </div>
    </div>
  );
};