import React from 'react';
import { AIInteraction } from '../utils/mockData';

interface TotalCostCardProps {
  interactions: AIInteraction[];
}

export const TotalCostCard: React.FC<TotalCostCardProps> = ({ interactions }) => {
  const totalCost = interactions.reduce((sum, interaction) => sum + interaction.totalCost, 0);
  const totalInteractions = interactions.length;

  return (
    <div className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition-shadow">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Total AI Interaction Costs</h2>
      <div className="flex justify-between items-center">
        <div>
          <p className="text-lg text-gray-600">Total Interactions</p>
          <p className="text-3xl font-extrabold text-primary">{totalInteractions}</p>
        </div>
        <div>
          <p className="text-lg text-gray-600">Total Cost</p>
          <p className="text-3xl font-extrabold text-secondary">${totalCost.toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
};