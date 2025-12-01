import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { ComparisonView } from './components/ComparisonView';
import { PromptInput } from './components/PromptInput';
import { editImageWithGemini } from './services/geminiService';
import { ProcessedImage } from './types';

function App() {
  const [imageState, setImageState] = useState<ProcessedImage>({
    originalUrl: '',
    processedUrl: null,
    loading: false,
    error: null,
    prompt: ''
  });

  const [originalFile, setOriginalFile] = useState<File | null>(null);

  const handleImageSelect = useCallback((file: File) => {
    // Create a preview URL for the uploaded file
    const url = URL.createObjectURL(file);
    setOriginalFile(file);
    setImageState({
      originalUrl: url,
      processedUrl: null,
      loading: false,
      error: null,
      prompt: ''
    });
  }, []);

  const handleGenerate = async (prompt: string) => {
    if (!originalFile) return;

    setImageState(prev => ({ ...prev, loading: true, error: null, prompt }));

    try {
      const resultBase64 = await editImageWithGemini(originalFile, prompt);
      
      setImageState(prev => ({
        ...prev,
        processedUrl: resultBase64,
        loading: false
      }));
    } catch (err: any) {
      setImageState(prev => ({
        ...prev,
        loading: false,
        error: err.message || "Failed to process image"
      }));
    }
  };

  const handleDownload = () => {
    if (imageState.processedUrl) {
      const link = document.createElement('a');
      link.href = imageState.processedUrl;
      link.download = `nano-studio-edit-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleReset = () => {
    setOriginalFile(null);
    setImageState({
      originalUrl: '',
      processedUrl: null,
      loading: false,
      error: null,
      prompt: ''
    });
  };

  return (
    <div className="min-h-screen bg-[#F6F6F7] flex flex-col font-sans">
      <Header />

      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!imageState.originalUrl ? (
          <div className="max-w-2xl mx-auto mt-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                Make your products shine.
              </h2>
              <p className="mt-4 text-lg text-gray-500">
                Upload a product photo and let AI transform it into a Shopify-ready asset in seconds.
              </p>
            </div>
            <ImageUploader onImageSelect={handleImageSelect} />
            
            <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
              <div className="bg-white p-6 rounded-lg shadow-sm border border-shopify-border text-center">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 text-blue-600 mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900">Backgrounds</h3>
                <p className="mt-2 text-sm text-gray-500">Instantly remove clutter and replace with pure white or studio settings.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border border-shopify-border text-center">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-purple-100 text-purple-600 mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900">Lighting</h3>
                <p className="mt-2 text-sm text-gray-500">Fix poor lighting and add professional shadows for depth.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border border-shopify-border text-center">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-yellow-100 text-yellow-600 mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900">Retouching</h3>
                <p className="mt-2 text-sm text-gray-500">Remove imperfections and enhance colors with natural language.</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <ComparisonView 
              originalUrl={imageState.originalUrl}
              processedUrl={imageState.processedUrl}
              loading={imageState.loading}
              onDownload={handleDownload}
              onReset={handleReset}
            />
            
            <div className="max-w-3xl mx-auto w-full">
              {imageState.error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4 flex items-center gap-3 text-red-700 text-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  {imageState.error}
                </div>
              )}
              
              <PromptInput 
                onGenerate={handleGenerate} 
                loading={imageState.loading} 
              />
            </div>
          </div>
        )}
      </main>
      
      <footer className="bg-white border-t border-shopify-border py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Nano Studio. Optimized for Shopify e-commerce.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;