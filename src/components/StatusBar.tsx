import React, { useState, useEffect } from 'react';
import { personalInfo } from '../data';

interface StatusBarProps {
  onOpenPalette: () => void;
}

export const StatusBar: React.FC<StatusBarProps> = ({ onOpenPalette }) => {
  const [timeStr, setTimeStr] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const date = new Date();
      try {
        const formatter = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Kolkata',
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        });
        const parts = formatter.formatToParts(date);
        const p = Object.fromEntries(parts.map((part) => [part.type, part.value]));
        setTimeStr(`${p.year}-${p.month}-${p.day} ${p.hour}:${p.minute}:${p.second} IST`);
      } catch (e) {
        // Fallback if Intl timeZone is not supported
        setTimeStr(date.toUTCString());
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="status-bar" aria-label="Terminal status bar">
      <div className="status-left">
        <button
          onClick={onOpenPalette}
          style={{
            background: 'none',
            border: 'none',
            fontFamily: 'inherit',
            fontSize: 'inherit',
            color: 'inherit',
            cursor: 'pointer',
            padding: 0,
          }}
          className="cmd-hint"
        >
          [ ⌘K / Ctrl+K ] COMMAND PALETTE
        </button>
        <span style={{ color: 'var(--border-color)' }}>|</span>
        <span>{personalInfo.status}</span>
        <span style={{ color: 'var(--border-color)' }}>|</span>
        <span>uptime {personalInfo.uptime}</span>
      </div>

      <div className="status-right">
        <span>{personalInfo.birthPlace}</span>
        <span style={{ color: 'var(--border-color)' }}>|</span>
        <span>{timeStr}</span>
      </div>
    </footer>
  );
};
