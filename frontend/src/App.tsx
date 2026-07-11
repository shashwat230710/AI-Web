import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';

function App() {
  return (
    <Router>
      <div className="desktop-bg">
        <div className="xp-window">
          {/* Title Bar */}
          <div className="xp-titlebar">
            <div className="xp-titlebar-title">
              <span style={{ fontSize: '14px' }}>🛡️</span>
              AutoTrade 2006 v2.1.4 — AI Agent Trading Gateway
            </div>
            <div className="xp-buttons">
              <span className="xp-btn xp-min">_</span>
              <span className="xp-btn xp-max">□</span>
              <span className="xp-btn xp-close">X</span>
            </div>
          </div>

          {/* Menu Bar */}
          <div className="xp-menubar">
            <span>File</span>
            <span>Edit</span>
            <span>View</span>
            <span>Tools</span>
            <span>Help</span>
          </div>

          {/* Toolbar / Tabs (Styled like the reference image) */}
          <div className="xp-toolbar">
            <Link to="/" className="xp-tab">
              <span style={{ color: 'blue', fontWeight: 'bold' }}>+</span> New Agent
            </Link>
            <Link to="/" className="xp-tab">
              <span>🤖</span> Agents
            </Link>
            <Link to="/" className="xp-tab">
              <span style={{ color: 'gold' }}>⭐</span> Trust
            </Link>
            <Link to="/" className="xp-tab">
              <span style={{ color: 'green' }}>📊</span> Live
            </Link>
            <Link to="/" className="xp-tab">
              <span>📋</span> Log
            </Link>
            <span style={{ color: 'blue', marginLeft: '10px', cursor: 'pointer', fontWeight: 'bold' }}>↻</span>
            <span style={{ color: 'blue', cursor: 'pointer', fontWeight: 'bold' }}>?</span>
          </div>

          {/* Main Content Area (Dark Theme Botnet Simulation) */}
          <div className="xp-content-area">
            <div style={{ padding: '20px', width: '100%', boxSizing: 'border-box' }}>
              <Routes>
                <Route path="/" element={<Home />} />
              </Routes>
            </div>
          </div>

          {/* Status Bar */}
          <div className="xp-statusbar">
            <div className="xp-status-left">
              <div className="xp-status-item">
                <span style={{ color: 'green' }}>●</span> Connected
              </div>
              <div className="xp-status-item">Agents: 4</div>
              <div className="xp-status-item">Queue: 0</div>
              <div className="xp-status-item">Ready</div>
            </div>
            <div>
              {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;
