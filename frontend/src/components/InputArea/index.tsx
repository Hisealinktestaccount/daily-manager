import React, { useState, useRef } from 'react';
import { useSpeechRecognition } from '../../hooks/useSpeech';
import { parseDateTime } from '../../utils/dateParser';
import './InputArea.css';

interface InputAreaProps {
  onSubmit: (content: string, date?: Date, category?: string) => void;
  categories: string[];
}

const InputArea: React.FC<InputAreaProps> = ({ onSubmit, categories }) => {
  const [input, setInput] = useState('');
  const [mode, setMode] = useState<'text' | 'voice' | 'paste'>('text');
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { isListening, transcript, startListening, stopListening } = useSpeechRecognition();

  React.useEffect(() => {
    if (mode === 'voice' && transcript) {
      setInput(transcript);
    }
  }, [transcript, mode]);

  const handlePaste = (e: React.ClipboardEvent) => {
    if (mode === 'paste') {
      const pastedText = e.clipboardData.getData('text');
      setInput(pastedText);
      e.preventDefault();
    }
  };

  const handleSubmit = () => {
    if (!input.trim()) return;
    const parsed = parseDateTime(input);
    onSubmit(input, parsed.date, parsed.category || categories[0]);
    setInput('');
    setMode('text');
  };

  return (
    <div className="input-area">
      <div className="input-modes">
        <button
          className={`mode-btn ${mode === 'text' ? 'active' : ''}`}
          onClick={() => setMode('text')}
        >
          文字
        </button>
        <button
          className={`mode-btn ${mode === 'voice' ? 'active' : ''}`}
          onClick={() => {
            if (isListening) {
              stopListening();
              setMode('text');
            } else {
              startListening();
              setMode('voice');
            }
          }}
        >
          {isListening ? '录音中...' : '语音'}
        </button>
        <button
          className={`mode-btn ${mode === 'paste' ? 'active' : ''}`}
          onClick={() => setMode('paste')}
        >
          粘贴
        </button>
      </div>

      <div className="input-content">
        {mode === 'voice' && isListening && (
          <div className="voice-wave">请说话...</div>
        )}
        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onPaste={handlePaste}
          placeholder={mode === 'voice' ? '请说话，我会自动识别...' : '输入待办，如：明天9点跑步'}
          rows={2}
        />
      </div>

      <button className="submit-btn" onClick={handleSubmit}>
        添加
      </button>
    </div>
  );
};

export default InputArea;
