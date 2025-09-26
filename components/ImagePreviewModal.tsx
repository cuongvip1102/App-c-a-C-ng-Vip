import React, { useEffect } from 'react';

interface ImagePreviewModalProps {
  imageUrl: string;
  onClose: () => void;
}

export const ImagePreviewModal: React.FC<ImagePreviewModalProps> = ({ imageUrl, onClose }) => {
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  return (
    <div 
      className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div 
        className="relative max-w-4xl max-h-[90vh] bg-gray-900 p-4 rounded-lg shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <img src={imageUrl} alt="Preview" className="w-full h-full object-contain max-h-[85vh]"/>
        <button 
          onClick={onClose}
          className="absolute -top-3 -right-3 h-8 w-8 bg-white text-black rounded-full flex items-center justify-center font-bold text-lg hover:scale-110 transition-transform"
          aria-label="Close modal"
        >
          &times;
        </button>
      </div>
    </div>
  );
};
