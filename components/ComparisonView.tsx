import React from 'react';

interface ComparisonViewProps {
  originalUrl: string;
  processedUrl: string | null;
  loading: boolean;
  onDownload: () => void;
  onReset: () => void;
}

export const ComparisonView: React.FC<ComparisonViewProps> = ({ 
  originalUrl, 
  processedUrl, 
  loading,
  onDownload,
  onReset
}) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Original Image */}
        <div className="bg-white rounded-xl shadow-sm border border-shopify-border overflow-hidden flex flex-col h-full">
          <div className="p-4 border-b border-shopify-border bg-gray-50 flex justify-between items-center">
            <span className="font-semibold text-gray-700 text-sm uppercase tracking-wide">Original</span>
            <button 
              onClick={onReset}
              className="text-xs text-red-600 hover:text-red-700 font-medium"
            >
              Clear
            </button>
          </div>
          <div className="flex-1 p-4 flex items-center justify-center bg-gray-100 min-h-[300px]">
             {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src={originalUrl} 
              alt="Original" 
              className="max-h-[500px] w-auto h-auto object-contain rounded-md shadow-sm" 
            />
          </div>
        </div>

        {/* Processed Image */}
        <div className="bg-white rounded-xl shadow-sm border border-shopify-border overflow-hidden flex flex-col h-full relative">
          <div className="p-4 border-b border-shopify-border bg-gray-50 flex justify-between items-center">
            <span className="font-semibold text-gray-700 text-sm uppercase tracking-wide flex items-center gap-2">
              Generated Result
              {loading && <span className="flex h-2 w-2 relative"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-shopify-green opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-shopify-green"></span></span>}
            </span>
             {processedUrl && (
              <button 
                onClick={onDownload}
                className="text-xs text-shopify-green hover:text-shopify-dark font-bold uppercase tracking-wide flex items-center gap-1"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4-4m0 0l-4-4m4 4v12" />
                </svg>
                Download
              </button>
            )}
          </div>
          
          <div className="flex-1 p-4 flex items-center justify-center bg-gray-100 min-h-[300px] relative">
            {loading ? (
              <div className="flex flex-col items-center justify-center space-y-4">
                <div className="w-12 h-12 border-4 border-shopify-green/20 border-t-shopify-green rounded-full animate-spin"></div>
                <p className="text-sm text-gray-500 font-medium animate-pulse">Designing...</p>
              </div>
            ) : processedUrl ? (
               /* eslint-disable-next-line @next/next/no-img-element */
              <img 
                src={processedUrl} 
                alt="Processed" 
                className="max-h-[500px] w-auto h-auto object-contain rounded-md shadow-sm" 
              />
            ) : (
              <div className="text-center p-8">
                <div className="inline-block p-3 rounded-full bg-gray-200 mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                </div>
                <p className="text-gray-400 text-sm">Enter a prompt to start editing</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};