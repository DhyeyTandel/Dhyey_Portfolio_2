import React from 'react';
import { personalInfo } from '../data';
import { WindowChrome } from './WindowChrome';

interface IdModuleProps {
  onToggleTheme: () => void;
  theme: string;
}

export const IdModule: React.FC<IdModuleProps> = ({ onToggleTheme, theme }) => {
  return (
    <WindowChrome title="ID" tag="active.usr" className="span-7" id="module-id">
      <div className="id-content">
        <div className="id-kicker">{personalInfo.kicker}</div>
        <h1 className="id-name fraunces-italic">{personalInfo.name}</h1>
        <p className="id-role">{personalInfo.role}</p>
        
        <div className="id-links">
          <a
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bracket-btn"
            download="Dhyey_Tandel_Resume.pdf"
          >
            [ résumé.pdf ]
          </a>
          <a
            href={personalInfo.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bracket-btn"
          >
            [ github ]
          </a>
          <a
            href={personalInfo.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bracket-btn"
          >
            [ linkedin ]
          </a>
          <button
            onClick={onToggleTheme}
            className="bracket-btn"
            aria-label="Toggle Theme"
          >
            [ theme: {theme === 'terminal' ? 'printout' : 'terminal'} ]
          </button>
        </div>
      </div>
    </WindowChrome>
  );
};
