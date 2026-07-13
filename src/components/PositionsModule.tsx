import React, { useState } from 'react';
import { projects } from '../data';
import { WindowChrome } from './WindowChrome';

export const PositionsModule: React.FC = () => {
  const [expandedSym, setExpandedSym] = useState<string | null>(null);

  const toggleExpand = (sym: string) => {
    setExpandedSym((prev) => (prev === sym ? null : sym));
  };

  // Helper to generate SVG sparkline path
  const generateSparklinePath = (data: number[], width: number, height: number): string => {
    if (data.length === 0) return '';
    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min || 1;
    const padding = 2;
    const usableHeight = height - padding * 2;
    
    return data
      .map((val, i) => {
        const x = (i / (data.length - 1)) * width;
        const y = height - padding - ((val - min) / range) * usableHeight;
        return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(' ');
  };

  return (
    <WindowChrome
      title="POSITIONS"
      tag="usr.portfolio"
      className="span-12"
      id="module-positions"
    >
      <div className="positions-table-wrapper">
        <table className="positions-table" aria-label="Projects and Positions Table">
          <thead>
            <tr>
              <th scope="col">SYM</th>
              <th scope="col">INSTRUMENT</th>
              <th scope="col">30D SPARKLINE</th>
              <th scope="col">EDGE</th>
              <th scope="col">OPENED</th>
              <th scope="col" style={{ width: '30px', textAlign: 'center' }}>+</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((proj) => {
              const isExpanded = expandedSym === proj.sym;
              const sparklinePath = generateSparklinePath(proj.sparklineData, 80, 20);

              return (
                <React.Fragment key={proj.sym}>
                  {/* Table Row */}
                  <tr
                    className={`positions-row ${isExpanded ? 'expanded' : ''}`}
                    onClick={() => toggleExpand(proj.sym)}
                    aria-expanded={isExpanded}
                  >
                    <td className="sym-col">{proj.sym}</td>
                    <td>{proj.instrument}</td>
                    <td>
                      <svg
                        className="sparkline-svg"
                        width="80"
                        height="20"
                        viewBox="0 0 80 20"
                        aria-label={`30-day upward trend sparkline for ${proj.instrument}`}
                      >
                        <path className="sparkline-path" d={sparklinePath} />
                      </svg>
                    </td>
                    <td>
                      <span className="edge-badge">{proj.edge}</span>
                    </td>
                    <td className="opened-col">{proj.opened}</td>
                    <td style={{ textAlign: 'center' }}>
                      <span className="expand-icon">▶</span>
                    </td>
                  </tr>

                  {/* Drawer Expandable Row */}
                  {isExpanded && (
                    <tr className="project-drawer">
                      <td colSpan={6} style={{ padding: 0 }}>
                        <div className="drawer-inner">
                          <p className="drawer-blurb">{proj.blurb}</p>
                          <div className="drawer-specs">
                            {proj.specs.map((spec, idx) => (
                              <div key={idx} className="spec-item">
                                <span className="spec-bullet">▸</span>
                                <span>{spec}</span>
                              </div>
                            ))}
                          </div>
                          <div className="drawer-footer">
                            <div className="drawer-stack">
                              {proj.stack.map((tech) => (
                                <span key={tech} className="stack-tag">
                                  {tech}
                                </span>
                              ))}
                            </div>
                            <a
                              href={`https://github.com/DhyeyTandel/${proj.repo}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="repo-link"
                              onClick={(e) => e.stopPropagation()} // don't collapse when clicking link
                            >
                              [ view repo ]
                            </a>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </WindowChrome>
  );
};
