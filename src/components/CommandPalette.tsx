import React, { useState, useEffect, useRef } from 'react';
import { personalInfo } from '../data';

interface Command {
  id: string;
  label: string;
  desc: string;
  action: () => void;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onToggleTheme: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onToggleTheme,
}) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const paletteRef = useRef<HTMLDivElement>(null);

  // Command configurations
  const commands: Command[] = [
    {
      id: 'go-id',
      label: 'Go to ID Module',
      desc: 'Scroll view to top-left profile summary',
      action: () => scrollToElement('module-id'),
    },
    {
      id: 'go-market',
      label: 'Go to Market Feed',
      desc: 'Scroll view to live order book feed',
      action: () => scrollToElement('module-market'),
    },
    {
      id: 'go-positions',
      label: 'Go to Positions (Projects)',
      desc: 'Scroll view to project holdings table',
      action: () => scrollToElement('module-positions'),
    },
    {
      id: 'go-log',
      label: 'Go to Log Console',
      desc: 'Scroll view to career.log terminal output',
      action: () => scrollToElement('module-log'),
    },
    {
      id: 'go-readme',
      label: 'Go to README.md',
      desc: 'Scroll view to skills and bio text',
      action: () => scrollToElement('module-readme'),
    },
    {
      id: 'go-order',
      label: 'Go to New Order Ticket',
      desc: 'Scroll view to contact submission form',
      action: () => scrollToElement('module-new-order'),
    },
    {
      id: 'open-resume',
      label: 'Open Résumé',
      desc: 'Download Dhyey Tandel’s résumé PDF file',
      action: () => window.open(personalInfo.resumeUrl, '_blank'),
    },
    {
      id: 'open-github',
      label: 'Open GitHub',
      desc: 'Visit github.com/DhyeyTandel',
      action: () => window.open(personalInfo.githubUrl, '_blank'),
    },
    {
      id: 'open-linkedin',
      label: 'Open LinkedIn',
      desc: 'Visit linkedin.com/in/dhyeytandel',
      action: () => window.open(personalInfo.linkedinUrl, '_blank'),
    },
    {
      id: 'toggle-theme',
      label: 'Toggle Theme',
      desc: 'Switch between terminal (dark) and printout (light) views',
      action: onToggleTheme,
    },
    {
      id: 'send-email',
      label: 'Send Email',
      desc: 'Open local mail client directly to Dhyey Tandel',
      action: () => window.open(`mailto:${personalInfo.email}`, '_self'),
    },
  ];

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      // Add a quick visual flash to draw attention
      el.classList.add('command-highlight-flash');
      setTimeout(() => {
        el.classList.remove('command-highlight-flash');
      }, 1000);
    }
  };

  // Filter commands based on fuzzy matching query
  const filteredCommands = commands.filter((cmd) => {
    const searchString = `${cmd.label} ${cmd.desc}`.toLowerCase();
    const queryParts = query.toLowerCase().split(/\s+/);
    return queryParts.every((part) => searchString.includes(part));
  });

  // Focus input when palette opens
  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    }
  }, [isOpen]);

  // Click outside listener to close
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (paletteRef.current && !paletteRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  // Keyboard navigation inside palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filteredCommands.length > 0 ? (prev + 1) % filteredCommands.length : 0
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filteredCommands.length > 0
            ? (prev - 1 + filteredCommands.length) % filteredCommands.length
            : 0
        );
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredCommands[activeIndex]) {
          filteredCommands[activeIndex].action();
          onClose();
        }
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, filteredCommands, onClose]);

  // Reset index when query changes
  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className="cmd-palette-backdrop" role="dialog" aria-modal="true">
      <div className="cmd-palette-box" ref={paletteRef}>
        <div className="cmd-input-container">
          <span className="cmd-prompt" aria-hidden="true">❯</span>
          <input
            ref={inputRef}
            type="text"
            className="cmd-input"
            placeholder="Type a command or scroll option..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="cmd-results" aria-label="Command suggestions">
          {filteredCommands.length > 0 ? (
            filteredCommands.map((cmd, idx) => (
              <div
                key={cmd.id}
                className={`cmd-item ${idx === activeIndex ? 'active' : ''}`}
                onClick={() => {
                  cmd.action();
                  onClose();
                }}
                onMouseEnter={() => setActiveIndex(idx)}
              >
                <span className="cmd-item-label">{cmd.label}</span>
                <span className="cmd-item-desc">{cmd.desc}</span>
              </div>
            ))
          ) : (
            <div style={{ padding: '16px', color: 'var(--text-muted)', textAlign: 'center' }}>
              No matches found
            </div>
          )}
        </div>

        <div className="cmd-footer">
          <span>↑↓ to navigate · Enter to select</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
};
