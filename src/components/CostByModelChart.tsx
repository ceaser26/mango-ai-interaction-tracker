import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { AIInteraction } from '../utils/mockData';

interface CostByModelChartProps {
  interactions: AIInteraction[];
}

export const CostByModelChart: React.FC<CostByModelChartProps> = ({ interactions }) => {
  // Aggregate costs by model
  const modelCosts = interactions.reduce((acc, interaction) => {
    if (!acc[interaction.model]) {
      acc[interaction.model] = { model: interaction.model, totalCost: 0 };
    }
    acc[interaction.model].totalCost += interaction.totalCost;
    return acc;
  }, {} as Record<string, { model: string; totalCost: number }>);

  const chartData = Object.values(modelCosts);

  return (
    <div className="bg-white shadow-md rounded-lg p-6 h-96">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Costs by AI Model</h2>
      <ResponsiveContainer width="100%" height="90%">
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="model" />
          <YAxis label={{ value: 'Total Cost ($)', angle: -90, position: 'insideLeft' }} />
          <Tooltip 
            formatter={(value) => [`$${value.toFixed(2)}`, 'Total Cost']} 
            contentStyle={{ backgroundColor: '#f8f8f8' }}
          />
          <Legend />
          <Bar dataKey="totalCost" fill="#3B82F6" name="Total Cost" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};