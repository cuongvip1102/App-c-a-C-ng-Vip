import React, { useRef } from 'react';
import { UploadIcon } from './Icons';

interface ImageUploaderProps {
  label: string;
  previewUrl: string | null;
  onFileChange: (file: File | null) => void;
  children?: React.ReactNode;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ label, previewUrl, onFileChange, children }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onFileChange(e.target.files[0]);
    }
  };

  const handleClick = () => {
    inputRef.current?.click();
  };

  return (
    <div className="relative">
      <div 
        onClick={handleClick}
        className="aspect-square w-full bg-gray-700 rounded-lg border-2 border-dashed border-gray-500 hover:border-purple-400 transition-colors cursor-pointer flex flex-col items-center justify-center p-2 text-center text-gray-400"
      >
        {previewUrl ? (
          <img src={previewUrl} alt="Preview" className="w-full h-full object-cover rounded-md"/>
        ) : (
          <>
            <UploadIcon />
            <span className="text-xs mt-2">{label}</span>
          </>
        )}
      </div>
      <input
        type="file"
        ref={inputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />
      {children}
    </div>
  );
};
