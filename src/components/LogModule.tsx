import React, { useEffect, useState, useRef } from 'react';
import { logEvents } from '../data';
import { WindowChrome } from './WindowChrome';

export const LogModule: React.FC = () => {
  const [visibleEntries, setVisibleEntries] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Full formatted lines
  const formattedLines = logEvents.map(
    (log) => `${log.timestamp} [${log.tag}] ${log.message}`
  );

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      // Instantly show everything
      setVisibleEntries(formattedLines);
      setIsTyping(false);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isTyping && visibleEntries.length === 0) {
          setIsTyping(true);
          startTypingSequence();
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    observerRef.current = observer;

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [isTyping, visibleEntries]);

  const startTypingSequence = () => {
    let lineIdx = 0;
    let charIdx = 0;
    let typedText = '';

    const typeChar = () => {
      if (lineIdx >= formattedLines.length) {
        setIsTyping(false);
        setCurrentLine('');
        return;
      }

      const fullLine = formattedLines[lineIdx];
      if (charIdx < fullLine.length) {
        typedText += fullLine[charIdx];
        setCurrentLine(typedText);
        charIdx++;
        setTimeout(typeChar, 15); // Type speed
      } else {
        // Line finished
        setVisibleEntries((prev) => [...prev, fullLine]);
        setCurrentLine('');
        lineIdx++;
        charIdx = 0;
        typedText = '';
        setTimeout(typeChar, 200); // Pause between lines
      }
    };

    typeChar();
  };

  // Helper to split a completed formatted line back into parts for structured styling
  const renderStructuredLine = (lineStr: string, isTypingCursor: boolean = false) => {
    // Expected format: "YYYY-MM [TAG] Message"
    const match = lineStr.match(/^(\d{4}-\d{2})\s+\[([^\]]+)\]\s+(.*)$/);
    if (!match) {
      return (
        <div className="log-entry visible">
          <span className="log-msg">{lineStr}</span>
          {isTypingCursor && <span className="log-cursor" aria-hidden="true" />}
        </div>
      );
    }

    const [, timestamp, tag, message] = match;
    return (
      <div className="log-entry visible">
        <span className="log-ts">{timestamp}</span>
        <span className="log-tag">{tag}</span>
        <span className="log-msg">{message}</span>
        {isTypingCursor && <span className="log-cursor" aria-hidden="true" />}
      </div>
    );
  };

  return (
    <WindowChrome title="LOG" tag="sys.log" className="span-7" id="module-log">
      <div className="log-content" ref={containerRef}>
        <div className="log-input-line">$ tail -f career.log</div>
        
        {/* Completed lines */}
        {visibleEntries.map((entry, idx) => (
          <div key={idx}>{renderStructuredLine(entry)}</div>
        ))}

        {/* Current typing line */}
        {currentLine && (
          <div>{renderStructuredLine(currentLine, true)}</div>
        )}

        {/* Idle blinking cursor when fully loaded */}
        {!isTyping && visibleEntries.length === formattedLines.length && (
          <div className="log-entry visible" style={{ marginTop: '4px' }}>
            <span className="log-cursor" aria-hidden="true" />
          </div>
        )}
      </div>
    </WindowChrome>
  );
};
