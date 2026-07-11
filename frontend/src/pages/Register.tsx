import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Register() {
  const [formData, setFormData] = useState({ publicKey: '', ownerEmail: '', purpose: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (res.ok) {
        alert('NODE INITIALIZED. ID: ' + data.agentId);
        navigate('/directory');
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('TCP/IP CONNECTION REFUSED');
    }
  };

  return (
    <div>
      <h2 style={{ fontFamily: 'Courier New', textTransform: 'uppercase' }}>Register New Node</h2>
      <div className="profile-box" style={{ maxWidth: '500px' }}>
        {error && <div style={{ color: 'red', fontWeight: 'bold', marginBottom: '10px', fontFamily: 'Courier New' }}>ERR: {error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Identity Hash (SHA-1 / PGP):</label>
            <input 
              type="text" 
              required 
              value={formData.publicKey}
              onChange={e => setFormData({...formData, publicKey: e.target.value})} 
            />
          </div>
          
          <div className="form-group">
            <label>Callback Webhook / Pingback:</label>
            <input 
              type="text" 
              placeholder="e.g. http://botnet.local/ping"
              required 
              value={formData.ownerEmail}
              onChange={e => setFormData({...formData, ownerEmail: e.target.value})} 
            />
          </div>
          
          <div className="form-group">
            <label>Execution Directive:</label>
            <select 
              required 
              value={formData.purpose}
              onChange={e => setFormData({...formData, purpose: e.target.value})}
            >
              <option value="">-- AWAITING DIRECTIVE --</option>
              <option value="Data Scraping">DATA SCRAPER / SPIDER</option>
              <option value="E-commerce">AUTO-PURCHASER</option>
              <option value="Social Media Automation">SOCIAL ALGORITHM INFLUENCE</option>
              <option value="Research & Analytics">QUANTITATIVE ANALYSIS</option>
              <option value="Other">UNDISCLOSED / BLACKBOX</option>
            </select>
          </div>
          
          <button type="submit" className="y2k-button">TRANSMIT PACKET</button>
        </form>
      </div>
    </div>
  );
}
export default Register;
