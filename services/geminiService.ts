import { GoogleGenAI, Modality } from "@google/genai";
import type { Character, Background } from '../types';

if (!process.env.API_KEY) {
    console.warn("API_KEY environment variable not set. Using a placeholder. Please set your API key.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "YOUR_API_KEY_HERE" });

const fileToGenerativePart = async (file: File) => {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
    reader.readAsDataURL(file);
  });
  const base64Data = await base64EncodedDataPromise;
  return {
    inlineData: {
      data: base64Data,
      mimeType: file.type,
    },
  };
};

export const generateImage = async (
  characters: Character[],
  background: Background,
  prompt: string
): Promise<string | null> => {
  try {
    const selectedCharacters = characters.filter(c => c.selected && c.file);
    
    if (selectedCharacters.length === 0) {
      throw new Error("Please select at least one character image.");
    }

    const parts: any[] = [];
    let instruction = "Create an image based on the following references and instructions. ";

    // Add character references
    instruction += `Use the provided character images as a strict reference for the character's appearance, style, and clothing. `;
    for (const char of selectedCharacters) {
        if(char.file) {
            parts.push(await fileToGenerativePart(char.file));
        }
    }

    // Add background reference
    if (background.use && background.file) {
      instruction += `Use the provided background image as the scene. Place the character(s) within this background. Do not change the background itself. `;
      parts.push(await fileToGenerativePart(background.file));
    } else {
      instruction += `Create a new, detailed background suitable for the scene. `;
    }

    // Add user prompt
    instruction += `The scene should depict: ${prompt}. The final image should be 4K resolution and highly detailed.`;
    
    parts.unshift({ text: instruction });

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image-preview',
        contents: { parts: parts },
        config: {
            responseModalities: [Modality.IMAGE, Modality.TEXT],
        },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        const base64ImageBytes: string = part.inlineData.data;
        return `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Error generating image:", error);
    if (error instanceof Error) {
        throw new Error(error.message || "An unknown error occurred during image generation.");
    }
    throw new Error("An unknown error occurred during image generation.");
  }
};
