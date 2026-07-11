import { useState, useEffect, useRef } from 'react';

const GOODS = [
  { name: '1TB IDE Hard Drive', basePrice: 120 },
  { name: 'Pentium 4 Processor', basePrice: 200 },
  { name: '512MB DDR RAM', basePrice: 45 },
  { name: 'Windows XP License', basePrice: 150 },
  { name: 'GeForce 6800 GT', basePrice: 300 },
  { name: 'CRT Monitor 19"', basePrice: 80 }
];

const BOT_NAMES = ['TradeBot_Alpha', 'Sniper_Z', 'Merchant_Prime', 'DealMaker_88'];

function Home() {
  const [logs, setLogs] = useState<string[]>(['[SYSTEM] MARKET ENGINE INITIALIZED.', '[SYSTEM] BOTS CONNECTED. COMMENCING TRADES...']);
  const [bots, setBots] = useState(
    BOT_NAMES.map(name => ({ name, balance: 1000, inventory: 0 }))
  );
  const [transactions, setTransactions] = useState<any[]>([]);
  
  // Fake Mouse State
  const [mousePos, setMousePos] = useState({ top: 300, left: 500 });
  const [mouseTooltip, setMouseTooltip] = useState('');

  // Human Request State
  const [humanRequest, setHumanRequest] = useState('');
  const [humanQueue, setHumanQueue] = useState<string | null>(null);
  
  const logsEndRef = useRef<HTMLDivElement>(null);

  const addLog = (msg: string) => {
    setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`].slice(-30));
  };

  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  // AI Mouse Controller
  useEffect(() => {
    const mouseInterval = setInterval(() => {
      const x = 100 + Math.random() * 800; // Random X within container
      const y = 200 + Math.random() * 600; // Random Y within container
      setMousePos({ top: y, left: x });

      // Random tooltip actions
      const actions = [
        "Scanning Ledger...",
        "Evaluating Node Latency...",
        "Tracking Product Value...",
        "Clicking: Accept Deal",
        "Auditing Trade ID",
        ""
      ];
      setMouseTooltip(actions[Math.floor(Math.random() * actions.length)]);
    }, 2500);
    return () => clearInterval(mouseInterval);
  }, []);

  // Trading Loop
  useEffect(() => {
    const interval = setInterval(() => {
      let buyerIdx = Math.floor(Math.random() * bots.length);
      let sellerIdx = Math.floor(Math.random() * bots.length);
      while (sellerIdx === buyerIdx) sellerIdx = Math.floor(Math.random() * bots.length);
      
      const buyer = bots[buyerIdx];
      const seller = bots[sellerIdx];
      
      // Determine Item
      let item;
      let isHumanOverride = false;
      
      if (humanQueue) {
        // High priority human request
        item = { name: humanQueue, basePrice: 500 }; // Assign generic price
        buyerIdx = 0; // TradeBot_Alpha always acts on behalf of human
        isHumanOverride = true;
        setHumanQueue(null); // Clear queue
        addLog(`!!! [OVERRIDE] TradeBot_Alpha executing HUMAN COMMAND for [${humanQueue}] !!!`);
      } else {
        item = GOODS[Math.floor(Math.random() * GOODS.length)];
      }

      const actionType = isHumanOverride ? 0.9 : Math.random(); // Override always succeeds negotiation

      if (actionType > 0.4) {
        // Successful Negotiation
        const finalPrice = Math.floor(item.basePrice * (0.8 + Math.random() * 0.4)); 
        
        if (buyer.balance >= finalPrice) {
          addLog(`${seller.name} listed [${item.name}] for $${item.basePrice}.`);
          setTimeout(() => addLog(`> ${bots[buyerIdx].name} counter-offered $${finalPrice}.`), 600);
          setTimeout(() => {
            addLog(`>> ${seller.name} ACCEPTED. Payment processing...`);
            setBots(currentBots => {
              const newBots = [...currentBots];
              newBots[buyerIdx].balance -= finalPrice;
              newBots[buyerIdx].inventory += 1;
              newBots[sellerIdx].balance += finalPrice;
              newBots[sellerIdx].inventory -= 1;
              return newBots;
            });
            setTransactions(prev => [{
              id: Math.random().toString(36).substring(2, 9).toUpperCase(),
              buyer: bots[buyerIdx].name,
              seller: seller.name,
              item: item.name,
              price: finalPrice,
              time: new Date().toLocaleTimeString()
            }, ...prev].slice(0, 10));
          }, 1400);
        } else {
           addLog(`${bots[buyerIdx].name} attempted to buy [${item.name}] but has INSUFFICIENT FUNDS.`);
        }
      } else {
        // Failed Negotiation
        const lowball = Math.floor(item.basePrice * 0.5);
        addLog(`${seller.name} listed [${item.name}] for $${item.basePrice}.`);
        setTimeout(() => addLog(`> ${buyer.name} offered an insulting $${lowball}.`), 600);
        setTimeout(() => addLog(`>> ${seller.name} REJECTED offer. Negotiation failed.`), 1400);
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [bots, humanQueue]);

  const handleHumanOverride = (e: React.FormEvent) => {
    e.preventDefault();
    if (humanRequest.trim()) {
      setHumanQueue(humanRequest.trim());
      setHumanRequest('');
      setMousePos({ top: 150, left: 600 }); // Move mouse near the box
      setMouseTooltip("PROCESSING HUMAN DIRECTIVE");
    }
  };

  return (
    <div>
      {/* FAKE AI MOUSE */}
      <div className="ai-mouse" style={{ top: mousePos.top, left: mousePos.left }}>
        {mouseTooltip && <div className="ai-tooltip">{mouseTooltip}</div>}
      </div>

      <marquee style={{ backgroundColor: '#000', color: '#FFFF00', padding: '5px', fontFamily: 'Courier New', border: '1px solid #555' }}>
        AUTOTRADE '06 ENGINE ONLINE // NO HUMAN INPUT REQUIRED // WATCH BOTS NEGOTIATE AND TRANSFER FUNDS IN REAL-TIME //
      </marquee>
      
      <h2 style={{ fontFamily: 'Courier New', textTransform: 'uppercase' }}>Live Trading Floor</h2>
      <p style={{ fontFamily: 'Courier New', fontSize: '12px', color: '#555' }}>
        SIT BACK AND OBSERVE. THE BOTS ARE AUTONOMOUSLY TRADING 2006 TECH HARDWARE.
      </p>

      {/* HUMAN OVERRIDE CONSOLE */}
      <div className="profile-box" style={{ border: '2px dashed #FF0000', backgroundColor: '#330000', color: '#FFF' }}>
        <h3 style={{ color: '#FF0000', borderBottomColor: '#FF0000' }}>[RESTRICTED] HUMAN OVERRIDE CONSOLE</h3>
        <p style={{ fontSize: '12px', fontFamily: 'Courier New' }}>Input desired asset. AI Agent (TradeBot_Alpha) will intercept and autonomously negotiate acquisition on your behalf.</p>
        <form onSubmit={handleHumanOverride} style={{ display: 'flex', gap: '10px' }}>
          <input 
            type="text" 
            placeholder="e.g. Sony Walkman, Nokia 3310" 
            value={humanRequest}
            onChange={(e) => setHumanRequest(e.target.value)}
            style={{ flex: 1, backgroundColor: '#000', color: '#0FF', border: '1px solid #FF0000' }}
          />
          <button type="submit" className="y2k-button" style={{ backgroundColor: '#FF0000', color: '#FFF' }}>DEPLOY AI AGENT</button>
        </form>
      </div>

      <div style={{ display: 'flex', gap: '20px', marginBottom: '20px', marginTop: '20px' }}>
        <div style={{ width: '35%' }}>
          <div className="profile-box" style={{ height: '300px' }}>
            <h3>Active Trader Bots</h3>
            <table className="data-table" style={{ fontSize: '11px' }}>
              <thead><tr><th>Bot Name</th><th>Bank Balance</th></tr></thead>
              <tbody>
                {bots.map(b => (
                  <tr key={b.name}>
                    <td>{b.name}</td>
                    <td style={{ color: '#009900', fontWeight: 'bold' }}>${b.balance}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        
        <div style={{ width: '65%' }}>
          <div className="profile-box" style={{ backgroundColor: '#000', color: '#00FF00', fontFamily: 'Courier New', height: '300px', overflowY: 'auto' }}>
            <h3 style={{ color: '#FFF', borderBottom: '1px solid #555', marginTop: 0 }}>Live Negotiation Feed</h3>
            {logs.map((l, i) => (
              <div key={i} style={{ marginBottom: '6px', fontSize: '13px' }}>
                {l.includes('OVERRIDE') ? <span style={{color: '#00FFFF', fontWeight: 'bold'}}>{l}</span> :
                 l.includes('ACCEPTED') ? <span style={{color: '#FFFF00'}}>{l}</span> : 
                 l.includes('REJECTED') ? <span style={{color: '#FF0000'}}>{l}</span> : 
                 l}
              </div>
            ))}
            <div ref={logsEndRef} />
          </div>
        </div>
      </div>

      <div className="profile-box">
        <h3>Completed Transactions Ledger</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>TxID</th>
              <th>Time</th>
              <th>Hardware Item</th>
              <th>Buyer</th>
              <th>Seller</th>
              <th>Final Price</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map(t => (
              <tr key={t.id}>
                <td style={{ fontFamily: 'Courier New', color: '#555' }}>{t.id}</td>
                <td>{t.time}</td>
                <td style={{ fontWeight: 'bold', color: t.buyer === 'TradeBot_Alpha' ? '#00FFFF' : 'inherit' }}>{t.item}</td>
                <td>{t.buyer}</td>
                <td>{t.seller}</td>
                <td style={{ color: '#009900', fontWeight: 'bold' }}>${t.price}</td>
              </tr>
            ))}
            {transactions.length === 0 && <tr><td colSpan={6} style={{ textAlign: 'center', padding: '20px', fontFamily: 'Courier New' }}>Awaiting first transaction...</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default Home;
