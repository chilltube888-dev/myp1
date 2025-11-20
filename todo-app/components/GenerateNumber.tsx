'use client';

import { useState } from 'react';

export default function GenerateNumber() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedNumbers, setGeneratedNumbers] = useState<number[]>([]);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError('');
    setGeneratedNumbers([]);

    try {
      // TODO: Replace with actual API call when backend is ready
      // For now, simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Simulate generating numbers (this will be replaced with actual backend logic)
      const mockNumbers = [Math.floor(Math.random() * 1000) + 1];
      // Uncomment below if you want multiple numbers
      // const mockNumbers = Array.from({ length: 3 }, () => Math.floor(Math.random() * 1000) + 1);

      setGeneratedNumbers(mockNumbers);
    } catch (err) {
      setError('Failed to generate numbers. Please try again.');
      console.error('Error generating numbers:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Generate Button Section */}
      <div className="rounded-2xl bg-white/80 backdrop-blur-sm p-8 shadow-xl dark:bg-slate-800/80">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-50">
            Generate Number
          </h2>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Click the button below to generate number(s) based on your Excel data
          </p>
        </div>

        <div className="mt-8 flex justify-center">
          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="group relative overflow-hidden rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-blue-500/50 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-blue-500/60 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100 dark:from-blue-500 dark:to-indigo-500"
          >
            {isGenerating ? (
              <span className="flex items-center gap-2">
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                Generating...
              </span>
            ) : (
              <span>Generate Number</span>
            )}
          </button>
        </div>
      </div>

      {/* Results Display */}
      {error && (
        <div className="rounded-2xl bg-red-50 p-6 text-center shadow-xl dark:bg-red-900/20">
          <p className="text-red-600 dark:text-red-400">{error}</p>
        </div>
      )}

      {generatedNumbers.length > 0 && (
        <div className="rounded-2xl bg-white/80 backdrop-blur-sm p-8 shadow-xl dark:bg-slate-800/80">
          <h3 className="mb-6 text-center text-xl font-semibold text-slate-900 dark:text-slate-50">
            Generated Numbers
          </h3>
          <div className="space-y-3">
            {generatedNumbers.map((number, index) => (
              <div
                key={index}
                className="rounded-lg border-2 border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50 p-6 text-center dark:border-blue-800 dark:from-blue-900/20 dark:to-indigo-900/20"
              >
                <p className="text-4xl font-bold text-blue-600 dark:text-blue-400">
                  {number}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

