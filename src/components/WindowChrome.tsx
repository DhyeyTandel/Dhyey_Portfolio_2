import React from 'react';

interface WindowChromeProps {
  title: string;
  tag?: string;
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export const WindowChrome: React.FC<WindowChromeProps> = ({
  title,
  tag,
  children,
  className = '',
  id,
}) => {
  return (
    <section id={id} className={`terminal-module ${className}`}>
      <div className="module-header">
        <div className="chrome-left">
          <span className="chrome-dots">▪▪▪</span>
          <span className="module-title">{title}</span>
        </div>
        {tag && <span className="chrome-tag">{tag}</span>}
      </div>
      <div className="module-body">{children}</div>
    </section>
  );
};
