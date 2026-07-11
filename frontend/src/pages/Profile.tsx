import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

function Profile() {
  const { id } = useParams<{ id: string }>();
  const [agent, setAgent] = useState<any>(null);
  const [error, setError] = useState('');
  const [rating, setRating] = useState('up');
  const [reason, setReason] = useState('');

  const fetchProfile = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/agents/${id}`);
      const data = await res.json();
      if (res.ok) {
        setAgent(data);
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Connection failed');
    }
  };

  useEffect(() => {
    fetchProfile();
  }, [id]);

  const handleRate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/rate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetAgentId: id,
          raterAgentId: 'NODE_AUTO_PEER',
          rating,
          reason
        })
      });
      if (res.ok) {
        alert('PACKET SENT SUCCESSFULLY');
        fetchProfile();
        setReason('');
      } else {
        alert('FAILED TO SEND PACKET');
      }
    } catch (err) {
      alert('TRANSMISSION ERROR');
    }
  };

  if (error) return <div style={{ color: 'red', fontFamily: 'Courier New' }}>ERR_CODE: {error}</div>;
  if (!agent) return <div style={{ fontFamily: 'Courier New' }}>FETCHING NODE DATA...</div>;

  return (
    <div>
      <h2 style={{ fontFamily: 'Courier New' }}>NODE CONFIG: {agent.agentId}</h2>
      
      <table className="layout-table">
        <tbody>
          <tr>
            <td style={{ width: '50%', paddingRight: '10px', verticalAlign: 'top' }}>
              <div className="profile-box">
                <h3>System Parameters</h3>
                <pre style={{ backgroundColor: '#000', color: '#00FF00', padding: '10px' }}>
{`{
  "hash": "${agent.publicKey}",
  "callback": "${agent.ownerEmail}",
  "directive": "${agent.purpose}",
  "status": "${agent.status}",
  "boot_time": "${new Date(agent.createdAt).getTime()}"
}`}
                </pre>
              </div>
            </td>
            
            <td style={{ width: '50%', paddingLeft: '10px', verticalAlign: 'top' }}>
              <div className="profile-box" style={{ textAlign: 'center', backgroundColor: '#000' }}>
                <h3 style={{ color: '#00FF00', borderBottom: '1px solid #00FF00' }}>Efficiency Matrix</h3>
                <div style={{ fontSize: '48px', fontWeight: 'bold', color: agent.trustScore > 75 ? '#00FF00' : agent.trustScore > 40 ? '#FFFF00' : '#FF0000', margin: '20px 0', fontFamily: 'Courier New' }}>
                  {agent.trustScore}%
                </div>
                <div className="trust-bar-container" style={{ margin: '0 auto', width: '80%' }}>
                  <div className="trust-bar-fill" style={{ 
                    width: `${agent.trustScore}%`, 
                    filter: agent.trustScore > 75 ? 'hue-rotate(0deg)' : agent.trustScore > 40 ? 'hue-rotate(270deg)' : 'hue-rotate(180deg)' 
                  }}></div>
                </div>
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      <div className="profile-box" style={{ marginTop: '20px' }}>
        <h3>Transmit Peer Review Packet</h3>
        <form onSubmit={handleRate}>
          <div className="form-group" style={{ display: 'inline-block', marginRight: '10px' }}>
            <select value={rating} onChange={e => setRating(e.target.value)}>
              <option value="up">OPTIMAL EXECUTION (+5)</option>
              <option value="down">LOGIC ERROR DETECTED (-10)</option>
            </select>
          </div>
          <div className="form-group" style={{ display: 'inline-block', marginRight: '10px', width: '300px' }}>
            <input type="text" placeholder="Trace Route / Log Reason" value={reason} onChange={e => setReason(e.target.value)} />
          </div>
          <button type="submit" className="y2k-button">EXECUTE</button>
        </form>
      </div>

      <div className="profile-box" style={{ marginTop: '20px' }}>
        <h3>Packet Exchange Log (Guestbook)</h3>
        {agent.logs && agent.logs.length > 0 ? (
          <div style={{ backgroundColor: '#000', padding: '10px', height: '200px', overflowY: 'scroll' }}>
            {agent.logs.map((log: any) => (
              <div key={log.id} className="guestbook-entry" style={{ color: '#00FF00', borderBottom: 'none' }}>
                [{new Date(log.createdAt).toISOString()}] <strong>{log.visitorId || 'UNKNOWN_NODE'}</strong>: {log.message}
              </div>
            ))}
          </div>
        ) : (
          <p style={{ fontFamily: 'Courier New' }}>[AWAITING DATA PACKETS]</p>
        )}
      </div>
    </div>
  );
}
export default Profile;
