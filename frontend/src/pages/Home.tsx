import React, { useState, useEffect, useRef, useCallback } from 'react';

// --- CONSTANTS & INITIAL DATA ---
const GOODS = [
  { name: '1TB IDE Hard Drive', basePrice: 120 },
  { name: 'Pentium 4 Processor', basePrice: 200 },
  { name: '512MB DDR RAM', basePrice: 45 },
  { name: 'Windows XP License', basePrice: 150 },
  { name: 'GeForce 6800 GT', basePrice: 300 },
  { name: 'CRT Monitor 19"', basePrice: 80 }
];

const BOT_NAMES = ['TradeBot_Alpha', 'Sniper_Z', 'Merchant_Prime', 'DealMaker_88'];

// --- SUBCOMPONENTS (Optimized with React.memo) ---

const AiMouse = React.memo(() => {
  const [mousePos, setMousePos] = useState({ top: 300, left: 500 });
  const [mouseTooltip, setMouseTooltip] = useState('');

  useEffect(() => {
    const mouseInterval = setInterval(() => {
      // Keep mouse within standard viewable bounds
      const x = 50 + Math.random() * 850; 
      const y = 150 + Math.random() * 600; 
      setMousePos({ top: y, left: x });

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

  return (
    <div className="ai-mouse" style={{ top: mousePos.top, left: mousePos.left, transform: 'translate(-50%, -50%)' }}>
      {mouseTooltip && <div className="ai-tooltip">{mouseTooltip}</div>}
    </div>
  );
});

const ActiveBotsTable = React.memo(({ bots }: { bots: any[] }) => (
  <div className="profile-box" style={{ height: '300px' }}>
    <h3>Active Trader Bots</h3>
    <table className="data-table" style={{ fontSize: '11px' }}>
      <thead><tr><th>Bot Name</th><th>Bank Balance</th></tr></thead>
      <tbody>
        {bots.map(b => (
          <tr key={b.name}>
            <td>{b.name}</td>
            <td style={{ color: b.balance < 100 ? '#FF0000' : '#009900', fontWeight: 'bold' }}>
              ${b.balance.toLocaleString()}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
));

const NegotiationLog = React.memo(({ logs }: { logs: string[] }) => {
  const logsEndRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div className="profile-box" style={{ backgroundColor: '#000', color: '#00FF00', fontFamily: 'Courier New', height: '300px', overflowY: 'auto' }}>
      <h3 style={{ color: '#FFF', borderBottom: '1px solid #555', marginTop: 0 }}>Live Negotiation Feed</h3>
      {logs.map((l, i) => (
        <div key={i} style={{ marginBottom: '6px', fontSize: '13px' }}>
          {l.includes('OVERRIDE') ? <span style={{color: '#00FFFF', fontWeight: 'bold'}}>{l}</span> :
           l.includes('ACCEPTED') ? <span style={{color: '#FFFF00'}}>{l}</span> : 
           l.includes('REJECTED') ? <span style={{color: '#FF0000'}}>{l}</span> : 
           l.includes('MINING') ? <span style={{color: '#FF9900'}}>{l}</span> : 
           l}
        </div>
      ))}
      <div ref={logsEndRef} />
    </div>
  );
});

const TransactionsLedger = React.memo(({ transactions }: { transactions: any[] }) => (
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
            <td style={{ color: '#009900', fontWeight: 'bold' }}>${t.price.toLocaleString()}</td>
          </tr>
        ))}
        {transactions.length === 0 && <tr><td colSpan={6} style={{ textAlign: 'center', padding: '20px', fontFamily: 'Courier New' }}>Awaiting first transaction...</td></tr>}
      </tbody>
    </table>
  </div>
));


// --- MAIN PAGE COMPONENT ---
export default function Home() {
  const [logs, setLogs] = useState<string[]>(['[SYSTEM] MARKET ENGINE INITIALIZED.', '[SYSTEM] BOTS CONNECTED. COMMENCING TRADES...']);
  const [bots, setBots] = useState(BOT_NAMES.map(name => ({ name, balance: 1000, inventory: 0 })));
  const [transactions, setTransactions] = useState<any[]>([]);
  const [humanRequest, setHumanRequest] = useState('');
  const [humanQueue, setHumanQueue] = useState<string | null>(null);

  const addLog = useCallback((msg: string) => {
    setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`].slice(-40));
  }, []);

  // Trading Loop Engine
  useEffect(() => {
    const interval = setInterval(() => {
      let buyerIdx = Math.floor(Math.random() * bots.length);
      let sellerIdx = Math.floor(Math.random() * bots.length);
      while (sellerIdx === buyerIdx) sellerIdx = Math.floor(Math.random() * bots.length);
      
      const buyer = bots[buyerIdx];
      const seller = bots[sellerIdx];
      
      let item;
      let isHumanOverride = false;
      
      // 1. Process Human Override Queue
      if (humanQueue) {
        item = { name: humanQueue, basePrice: Math.floor(200 + Math.random() * 800) }; 
        buyerIdx = 0; // TradeBot_Alpha represents human
        isHumanOverride = true;
        setHumanQueue(null); 
        addLog(`!!! [OVERRIDE] TradeBot_Alpha executing HUMAN COMMAND for [${item.name}] !!!`);
      } else {
        item = GOODS[Math.floor(Math.random() * GOODS.length)];
      }

      // 2. Automated "Mining Reward" Bailout to prevent permanent bankruptcy
      if (!isHumanOverride && Math.random() > 0.85) {
        const brokeBotIdx = bots.findIndex(b => b.balance < 200);
        if (brokeBotIdx !== -1) {
          const reward = 500;
          addLog(`[SYSTEM MINING] ${bots[brokeBotIdx].name} generated cryptographic block. Rewarded $${reward}.`);
          setBots(currentBots => {
            const newBots = [...currentBots];
            newBots[brokeBotIdx].balance += reward;
            return newBots;
          });
          return; // Skip trade this cycle
        }
      }

      // 3. Trade Execution Logic
      const actionType = isHumanOverride ? 0.9 : Math.random(); 

      if (actionType > 0.4) {
        // Successful Negotiation path
        const finalPrice = Math.floor(item.basePrice * (0.8 + Math.random() * 0.4)); 
        
        if (bots[buyerIdx].balance >= finalPrice) {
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
              id: Math.random().toString(36).substring(2, 10).toUpperCase(),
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
        // Failed Negotiation path
        const lowball = Math.floor(item.basePrice * 0.5);
        addLog(`${seller.name} listed [${item.name}] for $${item.basePrice}.`);
        setTimeout(() => addLog(`> ${bots[buyerIdx].name} offered an insulting $${lowball}.`), 600);
        setTimeout(() => addLog(`>> ${seller.name} REJECTED offer. Negotiation failed.`), 1400);
      }
    }, 4500); // Slightly slower for readability

    return () => clearInterval(interval);
  }, [bots, humanQueue, addLog]);

  const handleHumanOverride = (e: React.FormEvent) => {
    e.preventDefault();
    if (humanRequest.trim()) {
      setHumanQueue(humanRequest.trim().toUpperCase());
      setHumanRequest('');
    }
  };

  return (
    <div>
      <AiMouse />

      <marquee style={{ backgroundColor: '#000', color: '#FFFF00', padding: '5px', fontFamily: 'Courier New', border: '1px solid #555' }}>
        AUTOTRADE '06 ENGINE ONLINE // NO HUMAN INPUT REQUIRED // WATCH BOTS NEGOTIATE AND TRANSFER FUNDS IN REAL-TIME //
      </marquee>
      
      <h2 style={{ fontFamily: 'Courier New', textTransform: 'uppercase' }}>Live Trading Floor</h2>
      <p style={{ fontFamily: 'Courier New', fontSize: '12px', color: '#555', marginBottom: '20px' }}>
        SIT BACK AND OBSERVE. THE BOTS ARE AUTONOMOUSLY TRADING 2006 TECH HARDWARE.
      </p>

      {/* HUMAN OVERRIDE CONSOLE */}
      <div className="profile-box" style={{ border: '2px dashed #FF0000', backgroundColor: '#220000', color: '#FFF' }}>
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
          <ActiveBotsTable bots={bots} />
        </div>
        <div style={{ width: '65%' }}>
          <NegotiationLog logs={logs} />
        </div>
      </div>

      <TransactionsLedger transactions={transactions} />
    </div>
  );
}
