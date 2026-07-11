import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';

function App() {
  return (
    <Router>
      <div className="dream-bg">
        <div className="aero-window">
          {/* Title Bar */}
          <div className="aero-titlebar">
            <div className="aero-titlebar-title">
              <span style={{ fontSize: '14px', textShadow: '0 0 5px #00d4ff' }}>✨</span>
              AI-Pay 2006 — Dreamcore Payment Protocol
            </div>
            <div className="aero-buttons">
              <span className="aero-btn aero-min">_</span>
              <span className="aero-btn aero-max">□</span>
              <span className="aero-btn aero-close">X</span>
            </div>
          </div>

          {/* Menu Bar */}
          <div className="aero-menubar">
            <span>File</span>
            <span>Edit</span>
            <span>View</span>
            <span>Tools</span>
            <span>Help</span>
          </div>

          {/* Toolbar / Tabs */}
          <div className="aero-toolbar">
            <Link to="/" className="aero-tab">
              <span style={{ color: '#00d4ff', fontWeight: 'bold' }}>+</span> New Agent
            </Link>
            <Link to="/" className="aero-tab">
              <span>🤖</span> Agents
            </Link>
            <Link to="/" className="aero-tab">
              <span style={{ color: '#ff6eb4' }}>⭐</span> Trust
            </Link>
            <Link to="/" className="aero-tab">
              <span style={{ color: '#00ff88' }}>📊</span> Live Market
            </Link>
            <Link to="/" className="aero-tab">
              <span>📋</span> Ledger
            </Link>
          </div>

          {/* Main Content Area */}
          <div className="aero-content-area">
            <div style={{ padding: '20px', width: '100%', boxSizing: 'border-box' }}>
              <Routes>
                <Route path="/" element={<Home />} />
              </Routes>
            </div>
          </div>

          {/* Taskbar / Status */}
          <div className="aero-statusbar">
            <div className="aero-status-left">
              <div className="aero-status-item">
                <span className="status-active">●</span> System Online
              </div>
              <div className="aero-status-item">Active AI Agents: 4</div>
              <div className="aero-status-item">Payment Rule Engine: STRICT</div>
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
