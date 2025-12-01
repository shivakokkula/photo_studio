import React, { useState } from 'react';
import { PresetPrompt } from '../types';

interface PromptInputProps {
  onGenerate: (prompt: string) => void;
  loading: boolean;
}

export const PromptInput: React.FC<PromptInputProps> = ({ onGenerate, loading }) => {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !loading) {
      onGenerate(prompt);
    }
  };

  const handlePresetClick = (presetText: string) => {
    setPrompt(presetText);
  };

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl shadow-sm border border-shopify-border p-6">
        <label className="block text-sm font-semibold text-gray-900 mb-2">
          Describe how you want to change the image
        </label>
        
        <form onSubmit={handleSubmit} className="relative">
          <div className="relative">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="E.g., Make the background white and add a soft shadow..."
              className="w-full px-4 py-3 pb-12 rounded-lg border border-gray-300 focus:ring-2 focus:ring-shopify-green focus:border-shopify-green transition-shadow resize-none h-24 text-gray-900 placeholder-gray-400"
              disabled={loading}
            />
            <div className="absolute bottom-3 right-3">
              <button
                type="submit"
                disabled={!prompt.trim() || loading}
                className={`inline-flex items-center px-4 py-1.5 rounded-md text-sm font-semibold text-white shadow-sm transition-all
                  ${!prompt.trim() || loading 
                    ? 'bg-gray-300 cursor-not-allowed' 
                    : 'bg-shopify-green hover:bg-shopify-dark hover:shadow-md'
                  }`}
              >
                {loading ? 'Generating...' : 'Generate'}
                {!loading && (
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </form>

        <div className="mt-4">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Quick Presets</p>
          <div className="flex flex-wrap gap-2">
            {[
              { label: 'Studio White', value: PresetPrompt.WHITE_BG },
              { label: 'Pro Lighting', value: PresetPrompt.STUDIO_LIGHTING },
              { label: 'Soft Shadow', value: PresetPrompt.SHADOWS },
              { label: 'Retro Vibe', value: PresetPrompt.RETRO },
              { label: 'Color Boost', value: PresetPrompt.VIBRANT },
            ].map((preset) => (
              <button
                key={preset.label}
                onClick={() => handlePresetClick(preset.value)}
                disabled={loading}
                className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 border border-transparent transition-colors disabled:opacity-50"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};