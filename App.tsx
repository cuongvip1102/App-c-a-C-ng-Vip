import React, { useState, useCallback } from 'react';
import type { Character, Background, GeneratedImage } from './types';
import { generateImage } from './services/geminiService';
import { ControlPanel } from './components/ControlPanel';
import { ResultsPanel } from './components/ResultsPanel';
import { ImagePreviewModal } from './components/ImagePreviewModal';

const App: React.FC = () => {
  const [characters, setCharacters] = useState<Character[]>([
    { id: 1, file: null, previewUrl: null, selected: false },
    { id: 2, file: null, previewUrl: null, selected: false },
    { id: 3, file: null, previewUrl: null, selected: false },
    { id: 4, file: null, previewUrl: null, selected: false },
  ]);

  const [background, setBackground] = useState<Background>({
    file: null,
    previewUrl: null,
    use: false,
  });

  const [prompt, setPrompt] = useState<string>('');

  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([
    { id: 1, src: null, loading: false },
    { id: 2, src: null, loading: false },
    { id: 3, src: null, loading: false },
    { id: 4, src: null, loading: false },
  ]);

  const [error, setError] = useState<string | null>(null);

  const [modalState, setModalState] = useState<{ isOpen: boolean, imageUrl: string | null }>({
    isOpen: false,
    imageUrl: null,
  });

  const handleGenerateClick = useCallback(async () => {
    setError(null);
    if (!prompt.trim()) {
        setError('Vui lòng nhập câu lệnh mô tả.');
        return;
    }
    if (!characters.some(c => c.selected && c.file)) {
        setError('Vui lòng chọn ít nhất một nhân vật tham chiếu.');
        return;
    }

    setGeneratedImages(prev => prev.map(img => ({ ...img, loading: true, src: null })));

    const generationPromises = Array(4).fill(0).map(() => generateImage(characters, background, prompt));

    try {
        const results = await Promise.all(generationPromises);
        setGeneratedImages(results.map((src, index) => ({
            id: index + 1,
            src: src,
            loading: false
        })));
    } catch (e: any) {
        setError(e.message || "Failed to generate images. Check the console for details.");
        setGeneratedImages(prev => prev.map(img => ({ ...img, loading: false })));
    }
  }, [characters, background, prompt]);

  const openModal = (imageUrl: string) => {
    setModalState({ isOpen: true, imageUrl });
  };

  const closeModal = () => {
    setModalState({ isOpen: false, imageUrl: null });
  };
  
  const isGenerating = generatedImages.some(img => img.loading);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 p-4 lg:p-8">
      <header className="text-center mb-8">
        <h1 className="text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
          Cuong Vip
        </h1>
        <p className="text-gray-400 mt-2">Tạo ảnh đồng nhất nhân vật hoạt hình</p>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <ControlPanel
          characters={characters}
          setCharacters={setCharacters}
          background={background}
          setBackground={setBackground}
          prompt={prompt}
          setPrompt={setPrompt}
          onGenerate={handleGenerateClick}
          isGenerating={isGenerating}
          error={error}
        />
        <ResultsPanel
          images={generatedImages}
          onPreview={openModal}
        />
      </main>

      {modalState.isOpen && modalState.imageUrl && (
        <ImagePreviewModal
          imageUrl={modalState.imageUrl}
          onClose={closeModal}
        />
      )}
    </div>
  );
};

export default App;
