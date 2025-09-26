import React from 'react';
import type { GeneratedImage } from '../types';
import { DownloadIcon, ViewIcon } from './Icons';

interface ResultsPanelProps {
  images: GeneratedImage[];
  onPreview: (imageUrl: string) => void;
}

const Spinner: React.FC = () => (
  <div className="flex items-center justify-center h-full">
    <svg className="animate-spin h-10 w-10 text-purple-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
  </div>
);

const Placeholder: React.FC = () => (
    <div className="flex items-center justify-center h-full bg-gray-700/50 rounded-lg">
        <p className="text-gray-500">Kết quả sẽ hiện ở đây</p>
    </div>
);

const ImageCard: React.FC<{ image: GeneratedImage; onPreview: (src: string) => void }> = ({ image, onPreview }) => {
  const handleDownload = () => {
    if (!image.src) return;
    const link = document.createElement('a');
    link.href = image.src;
    link.download = `cuong-vip-image-${image.id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  if (image.loading) {
    return <div className="aspect-square bg-gray-800 rounded-lg"><Spinner /></div>;
  }

  if (!image.src) {
    return <div className="aspect-square"><Placeholder /></div>;
  }

  return (
    <div className="aspect-square bg-gray-800 rounded-lg group relative overflow-hidden">
      <img src={image.src} alt={`Generated result ${image.id}`} className="w-full h-full object-cover"/>
      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
        <button onClick={() => onPreview(image.src!)} className="p-3 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
            <ViewIcon />
        </button>
        <button onClick={handleDownload} className="p-3 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
            <DownloadIcon />
        </button>
      </div>
    </div>
  );
};


export const ResultsPanel: React.FC<ResultsPanelProps> = ({ images, onPreview }) => {
  return (
    <div className="bg-gray-800/50 p-6 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-center text-gray-100 mb-6">Kết quả</h2>
      <div className="grid grid-cols-2 gap-4">
        {images.map(img => (
          <ImageCard key={img.id} image={img} onPreview={onPreview} />
        ))}
      </div>
    </div>
  );
};
