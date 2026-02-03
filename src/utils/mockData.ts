export interface AIInteraction {
  id: string;
  timestamp: string;
  model: string;
  project: string;
  inputTokens: number;
  outputTokens: number;
  totalCost: number;
}

export const generateMockData = (count: number = 50): AIInteraction[] => {
  const models = ['GPT-3.5', 'Claude-3', 'GPT-4', 'Gemini Pro', 'Mistral Large'];
  const projects = ['Customer Support', 'Product Development', 'Marketing', 'Sales', 'Research'];

  return Array.from({ length: count }, (_, index) => ({
    id: `interaction-${index + 1}`,
    timestamp: new Date(Date.now() - Math.floor(Math.random() * 30 * 24 * 60 * 60 * 1000)).toISOString(),
    model: models[Math.floor(Math.random() * models.length)],
    project: projects[Math.floor(Math.random() * projects.length)],
    inputTokens: Math.floor(Math.random() * 5000),
    outputTokens: Math.floor(Math.random() * 5000),
    totalCost: +(Math.random() * 10).toFixed(2)
  }));
};