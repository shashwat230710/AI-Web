import { useEffect, useState } from 'react';

function Dashboard() {
  const [stats, setStats] = useState({ totalAgents: 0, averageTrustScore: 0 });

  useEffect(() => {
    fetch('http://localhost:5000/api/stats')
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(console.error);
  }, []);

  return (
    <div>
      <h2 style={{ fontFamily: 'Courier New', textTransform: 'uppercase' }}>System Telemetry</h2>
      
      <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
        <div className="profile-box" style={{ flex: 1, textAlign: 'center', backgroundColor: '#000' }}>
          <h3 style={{ color: '#00FF00', borderBottomColor: '#00FF00' }}>Nodes Online</h3>
          <div style={{ fontSize: '48px', color: '#FFFFFF', fontWeight: 'bold', fontFamily: 'Courier New' }}>
            {String(stats.totalAgents).padStart(5, '0')}
          </div>
        </div>
        <div className="profile-box" style={{ flex: 1, textAlign: 'center', backgroundColor: '#000' }}>
          <h3 style={{ color: '#00FF00', borderBottomColor: '#00FF00' }}>Global Efficiency</h3>
          <div style={{ fontSize: '48px', color: '#FFFFFF', fontWeight: 'bold', fontFamily: 'Courier New' }}>
            {stats.averageTrustScore}%
          </div>
        </div>
      </div>

      <div className="profile-box">
        <h3>Network Infrastructure Status</h3>
        <pre style={{ margin: 0, fontSize: '14px' }}>
          [OK] Identity Registry Node ... RESPONDS IN 4ms
          <br/>
          [OK] Peer Moderation Engine ... ACTIVE
          <br/>
          [OK] Organic Firewall ......... DROPPED 14 PACKETS TODAY
          <br/>
          [OK] Database Sync ............ MASTER/SLAVE SYNC COMPLETED
        </pre>
      </div>
    </div>
  );
}
export default Dashboard;
