import { useState } from 'react';
import DashboardMode from './components/DashboardMode.jsx';
import TerminalMode from './components/TerminalMode.jsx';

export default function App() {
  const [mode, setMode] = useState('terminal');

  return (
    <div className={`app-shell ${mode}`}>
      <div className="page-noise" />
      <div className="top-intro">
        <div>
          <p className="kicker">cv interactif</p>
          <h1>{mode === 'terminal' ? 'Mode terminal' : 'Mode dashboard admin '}</h1>
          <p>
            {mode === 'terminal'
              ? 'Terminal interactif avec commandes, historique, pseudo-fichiers et rendu plus réaliste.'
              : 'Dashboard admin avec cartes, alertes, timeline, KPIs et widgets de profil.'}
          </p>
        </div>
        <div className="mode-switch">
          <button className={mode === 'terminal' ? 'active' : ''} onClick={() => setMode('terminal')}>terminal</button>
          <button className={mode === 'dashboard' ? 'active' : ''} onClick={() => setMode('dashboard')}>dashboard</button>
        </div>
      </div>

      {mode === 'terminal' ? <TerminalMode onSwitchMode={setMode} /> : <DashboardMode onSwitchMode={setMode} />}
    </div>
  );
}
