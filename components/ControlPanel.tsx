import React from 'react';
import type { Character, Background } from '../types';
import { ImageUploader } from './ImageUploader';

interface ControlPanelProps {
  characters: Character[];
  setCharacters: React.Dispatch<React.SetStateAction<Character[]>>;
  background: Background;
  setBackground: React.Dispatch<React.SetStateAction<Background>>;
  prompt: string;
  setPrompt: (prompt: string) => void;
  onGenerate: () => void;
  isGenerating: boolean;
  error: string | null;
}

const Section: React.FC<{title: string; children: React.ReactNode}> = ({ title, children }) => (
    <div className="bg-gray-800 p-4 rounded-lg">
        <h3 className="text-lg font-semibold mb-3 text-purple-300">{title}</h3>
        {children}
    </div>
);

export const ControlPanel: React.FC<ControlPanelProps> = ({
  characters,
  setCharacters,
  background,
  setBackground,
  prompt,
  setPrompt,
  onGenerate,
  isGenerating,
  error,
}) => {

  const handleCharacterChange = (id: number, file: File | null) => {
    setCharacters(prev => prev.map(char => 
      char.id === id ? { ...char, file, previewUrl: file ? URL.createObjectURL(file) : null } : char
    ));
  };

  const handleCharacterSelect = (id: number, selected: boolean) => {
    setCharacters(prev => prev.map(char => 
      char.id === id ? { ...char, selected } : char
    ));
  };

  const handleBackgroundChange = (file: File | null) => {
    setBackground(prev => ({ ...prev, file, previewUrl: file ? URL.createObjectURL(file) : null }));
  };

  const handleUseBackgroundToggle = (use: boolean) => {
    setBackground(prev => ({ ...prev, use }));
  };

  return (
    <div className="bg-gray-800/50 p-6 rounded-xl shadow-lg flex flex-col gap-6">
      <h2 className="text-2xl font-bold text-center text-gray-100">Bảng điều khiển</h2>

      <Section title="Ảnh nhân vật tham chiếu">
        <div className="grid grid-cols-2 gap-4">
          {characters.map(char => (
            <ImageUploader 
              key={char.id}
              label={`Nhân vật ${char.id}`}
              previewUrl={char.previewUrl}
              onFileChange={(file) => handleCharacterChange(char.id, file)}
            >
              {char.file && (
                <div className="absolute top-2 right-2 bg-gray-900/70 p-1 rounded">
                  <input
                    type="checkbox"
                    checked={char.selected}
                    onChange={(e) => handleCharacterSelect(char.id, e.target.checked)}
                    className="h-4 w-4 rounded bg-gray-700 border-gray-600 text-purple-500 focus:ring-purple-600"
                  />
                </div>
              )}
            </ImageUploader>
          ))}
        </div>
      </Section>

      <Section title="Bối cảnh tham chiếu">
        <div className="flex flex-col gap-4">
          <ImageUploader 
            label="Tải ảnh nền"
            previewUrl={background.previewUrl}
            onFileChange={handleBackgroundChange}
          />
          {background.file && (
            <label className="flex items-center gap-2 cursor-pointer text-sm">
              <input
                type="checkbox"
                checked={background.use}
                onChange={(e) => handleUseBackgroundToggle(e.target.checked)}
                className="h-4 w-4 rounded bg-gray-700 border-gray-600 text-purple-500 focus:ring-purple-600"
              />
              Sử dụng bối cảnh này
            </label>
          )}
        </div>
      </Section>

      <Section title="Câu lệnh">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Mô tả hành động, bối cảnh, bố cục mong muốn..."
          rows={4}
          className="w-full bg-gray-700 border-gray-600 rounded-md p-2 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
        />
      </Section>
      
      {error && <p className="text-red-400 text-center">{error}</p>}

      <button
        onClick={onGenerate}
        disabled={isGenerating}
        className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 disabled:bg-purple-800 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isGenerating ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Đang tạo...
          </>
        ) : (
          'Tạo ảnh'
        )}
      </button>
    </div>
  );
};
