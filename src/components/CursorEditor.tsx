import { useState, useRef, useEffect } from 'react';

export const CursorEditor = () => {
  const [text, setText] = useState('Click here to edit...');
  const [cursorPos, setCursorPos] = useState(0);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      if (textareaRef.current === document.activeElement) {
        setCursorPos(textareaRef.current.selectionStart);
      }
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-4 border rounded-lg bg-white shadow-sm">
      <div className="mb-2 text-sm text-gray-600">
        Cursor position: {cursorPos}
      </div>
      <textarea
        ref={textareaRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onSelect={() => setCursorPos(textareaRef.current?.selectionStart || 0)}
        className="w-full h-32 p-2 border rounded resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Start typing..."
      />
      <div className="mt-2 p-2 bg-gray-50 rounded text-sm font-mono">
        {text.split('').map((char, i) => (
          <span
            key={i}
            className={i === cursorPos ? 'bg-blue-500 text-white animate-pulse' : ''}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
        {cursorPos === text.length && (
          <span className="bg-blue-500 text-white animate-pulse">|</span>
        )}
      </div>
    </div>
  );
};