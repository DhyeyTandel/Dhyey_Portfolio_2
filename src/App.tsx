import { useState, useEffect } from 'react';
import { IdModule } from './components/IdModule';
import { MarketModule } from './components/MarketModule';
import { PositionsModule } from './components/PositionsModule';
import { LogModule } from './components/LogModule';
import { ReadmeModule } from './components/ReadmeModule';
import { NewOrderModule } from './components/NewOrderModule';
import { CommandPalette } from './components/CommandPalette';
import { StatusBar } from './components/StatusBar';

function App() {
  const [theme, setTheme] = useState<'terminal' | 'printout'>(() => {
    const saved = localStorage.getItem('dhyey-portfolio-theme');
    if (saved === 'printout' || saved === 'terminal') return saved;
    return 'terminal';
  });
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('dhyey-portfolio-theme', theme);
  }, [theme]);

  // Listen for keyboard shortcuts (Cmd+K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'terminal' ? 'printout' : 'terminal'));
  };

  return (
    <div className="crt-flicker-wrapper">
      <div className="crt-vignette" aria-hidden="true" />
      
      <div className="workspace-container">
        <main className="workspace-grid">
          <IdModule onToggleTheme={toggleTheme} theme={theme} />
          <MarketModule />
          <PositionsModule />
          <LogModule />
          <ReadmeModule />
          <NewOrderModule />
        </main>
      </div>

      <CommandPalette
        isOpen={isPaletteOpen}
        onClose={() => setIsPaletteOpen(false)}
        onToggleTheme={toggleTheme}
      />

      <StatusBar onOpenPalette={() => setIsPaletteOpen(true)} />
    </div>
  );
}

export default App;

