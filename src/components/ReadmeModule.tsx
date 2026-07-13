import React from 'react';
import { readmeParagraphs, skills } from '../data';
import { WindowChrome } from './WindowChrome';

export const ReadmeModule: React.FC = () => {
  return (
    <WindowChrome
      title="README.md"
      tag="usr.docs"
      className="span-5"
      id="module-readme"
    >
      <div className="readme-content">
        {readmeParagraphs.map((para, idx) => (
          <p key={idx} className="readme-p">
            {para}
          </p>
        ))}

        <div className="readme-skills-title">Technical Edge (Skills)</div>
        <div className="skills-chips" aria-label="Technical skills list">
          {skills.map((skill) => (
            <span key={skill} className="skill-chip">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </WindowChrome>
  );
};
