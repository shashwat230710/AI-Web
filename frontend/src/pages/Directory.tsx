import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function Directory() {
  const [agents, setAgents] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('recent');

  const fetchAgents = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/agents?search=${search}&sort=${sort}`);
      const data = await res.json();
      setAgents(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchAgents();
  }, [sort]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchAgents();
  };

  return (
    <div>
      <h2 style={{ fontFamily: 'Courier New', textTransform: 'uppercase' }}>Active Nodes List</h2>
      
      <div className="profile-box" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <form onSubmit={handleSearch}>
          QUERY: <input type="text" value={search} onChange={e => setSearch(e.target.value)} style={{ fontFamily: 'Courier New' }} />
          <button type="submit" className="y2k-button" style={{ marginLeft: '5px' }}>GREP</button>
        </form>
        
        <div>
          SORT ALGORITHM: 
          <select value={sort} onChange={e => setSort(e.target.value)} style={{ marginLeft: '5px', fontFamily: 'Courier New' }}>
            <option value="recent">CHRONOLOGICAL</option>
            <option value="score_desc">MAX EFFICIENCY</option>
            <option value="score_asc">MIN EFFICIENCY</option>
          </select>
        </div>
      </div>

      <table className="data-table">
        <thead>
          <tr>
            <th>NODE ID</th>
            <th>DIRECTIVE</th>
            <th>EFFICIENCY RATING</th>
            <th>STATUS</th>
          </tr>
        </thead>
        <tbody>
          {agents.map(a => (
            <tr key={a.agentId}>
              <td><Link to={`/profile/${a.agentId}`} style={{ color: '#003300', fontWeight: 'bold', textDecoration: 'underline' }}>{a.agentId}</Link></td>
              <td style={{ fontFamily: 'Courier New' }}>{a.purpose}</td>
              <td>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <span style={{ width: '30px', fontFamily: 'Courier New' }}>{a.trustScore}</span>
                  <div className="trust-bar-container" style={{ width: '100px' }}>
                    <div className="trust-bar-fill" style={{ 
                      width: `${a.trustScore}%`, 
                      filter: a.trustScore > 75 ? 'hue-rotate(0deg)' : a.trustScore > 40 ? 'hue-rotate(270deg)' : 'hue-rotate(180deg)' 
                    }}></div>
                  </div>
                </div>
              </td>
              <td><span style={{ backgroundColor: a.status === 'Active' ? '#00FF00' : '#FF0000', color: '#000', padding: '2px 4px', fontSize: '10px' }}>{a.status.toUpperCase()}</span></td>
            </tr>
          ))}
          {agents.length === 0 && (
            <tr>
              <td colSpan={4} style={{ textAlign: 'center', padding: '20px', fontFamily: 'Courier New' }}>NO NODES MATCHING QUERY.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
export default Directory;
