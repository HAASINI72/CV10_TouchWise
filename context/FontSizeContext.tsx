
import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';

// Define the possible font sizes and a type for them
export type FontSize = 'sm' | 'base' | 'lg' | 'xl';

// Define the shape of the context data
interface FontSizeContextType {
  fontSize: FontSize;
  setFontSize: (size: FontSize) => void;
}

// Create the context with an undefined default value
const FontSizeContext = createContext<FontSizeContextType | undefined>(undefined);

// Define a mapping from our font size identifiers to actual CSS pixel values for the root element
const sizeMap: Record<FontSize, string> = {
    sm: '14px',    // Small
    base: '16px',  // Medium (Default)
    lg: '18px',    // Large
    xl: '20px',    // Extra Large
};

// Create the provider component
export const FontSizeProvider = ({ children }: { children: ReactNode }) => {
  // Initialize state by reading from localStorage, with a fallback to 'base'
  const [fontSize, setFontSizeState] = useState<FontSize>(() => {
      try {
          const savedSize = localStorage.getItem('app-font-size');
          return savedSize ? (savedSize as FontSize) : 'base';
      } catch (error) {
          console.error('Failed to read font size from localStorage', error);
          return 'base';
      }
  });

  // Effect to apply the font size to the document and save it to localStorage
  useEffect(() => {
    // Set the root font size on the <html> element. All 'rem' units will scale accordingly.
    document.documentElement.style.fontSize = sizeMap[fontSize];
    try {
        localStorage.setItem('app-font-size', fontSize);
    } catch(error) {
        console.error("Could not save font size to localStorage", error);
    }
  }, [fontSize]);

  // Function to update the font size state
  const setFontSize = (size: FontSize) => {
    setFontSizeState(size);
  };

  return (
    <FontSizeContext.Provider value={{ fontSize, setFontSize }}>
      {children}
    </FontSizeContext.Provider>
  );
};

// Custom hook to easily consume the context
export const useFontSize = (): FontSizeContextType => {
  const context = useContext(FontSizeContext);
  if (context === undefined) {
    throw new Error('useFontSize must be used within a FontSizeProvider');
  }
  return context;
};