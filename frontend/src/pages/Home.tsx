import React, { useState, useEffect, useRef, useCallback } from 'react';

// --- CONSTANTS & INITIAL DATA ---
const GOODS = [
  { name: '1GB Webmail Archive (2006)', category: 'Data', basePrice: 150 },
  { name: '10,000 Proxies - Premium', category: 'Infrastructure', basePrice: 500 },
  { name: 'Windows Vista Beta ISO', category: 'Software', basePrice: 300 },
  { name: 'Gaming Mouse Driver Pack', category: 'Electronics', basePrice: 50 },
  { name: 'GeoCities Backup Archive', category: 'Data', basePrice: 250 },
];

const BOT_NAMES = ['TradeBot_XP', 'DataMiner_99', 'AuctionMaster_06', 'VistaEnthusiast'];

// --- SUBCOMPONENTS (Optimized) ---

const AiMouse = React.memo(() => {
  const [mousePos, setMousePos] = useState({ top: 300, left: 500 });
  const [mouseTooltip, setMouseTooltip] = useState('');

  useEffect(() => {
    const mouseInterval = setInterval(() => {
      const x = 50 + Math.random() * 850; 
      const y = 150 + Math.random() * 600; 
      setMousePos({ top: y, left: x });

      const actions = [
        "Scanning Ledger...",
        "Evaluating Rules...",
        "Tracking Target...",
        "Executing AI-Pay Protocol",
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
  <div className="aero-panel">
    <div className="panel-header">
      <span>🤖 Active AI Agents</span>
    </div>
    <div className="panel-body" style={{ padding: 0 }}>
      <table className="dream-table">
        <thead><tr><th>Agent</th><th>Trust</th><th>CyberBux</th></tr></thead>
        <tbody>
          {bots.map(b => (
            <tr key={b.name}>
              <td>{b.name}</td>
              <td style={{ color: '#ff6eb4' }}>{b.trust}</td>
              <td style={{ color: b.balance < 100 ? '#ff4466' : '#00ff88', fontWeight: 'bold' }}>
                ₹{b.balance.toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
));

const RuleEngineStatus = React.memo(({ spent }: { spent: number }) => (
  <div className="aero-panel">
    <div className="panel-header">
      <span>🛡️ AI-Pay Rule Engine Status</span>
    </div>
    <div className="panel-body rule-grid">
      <div className="rule-item">
        <span className="status-active">● Daily Limit: ₹3,000</span>
        <span style={{ color: '#aaa' }}>₹{spent} used</span>
      </div>
      <div className="rule-item">
        <span className="status-warning">● Electronics: ₹1,000</span>
        <span style={{ color: '#aaa' }}>Active Budget</span>
      </div>
      <div className="rule-item">
        <span className="status-denied">● Crypto: BLOCKED</span>
        <span style={{ color: '#aaa' }}>N/A</span>
      </div>
    </div>
  </div>
));

const MsnChatRoom = React.memo(({ messages }: { messages: any[] }) => {
  const logsEndRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="aero-panel">
      <div className="panel-header">
        <span>💬 Negotiation Room</span>
        <span className="status-active">● LIVE</span>
      </div>
      <div className="msn-chat">
        {messages.map((m, i) => (
          <div key={i} className={`chat-msg ${m.type}`}>
            <span className="chat-time">[{m.time}]</span>
            <span className="chat-agent">{m.agent}:</span>
            <span>{m.text}</span>
          </div>
        ))}
        <div ref={logsEndRef} />
      </div>
      <div style={{ padding: '10px', background: 'rgba(0,0,0,0.5)', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <input type="text" className="dream-input" disabled value="Human input disabled — AI agents only" style={{ opacity: 0.5 }} />
      </div>
    </div>
  );
});

const DosLedger = React.memo(({ transactions }: { transactions: any[] }) => (
  <div className="aero-panel">
    <div className="panel-header">
      <span>📟 AI-Pay Transaction Ledger</span>
    </div>
    <div className="dos-screen">
      <pre style={{ margin: 0 }}>
AI-PAY 2006 — PAYMENT PROTOCOL v2.1
=====================================
&gt; System initialized...
&gt; Rule Engine: ACTIVE
&gt; AI Decision Layer: ONLINE
      </pre>
      {transactions.map(t => (
        <div key={t.id} style={{ marginTop: '5px' }}>
          &gt; [{t.time}] {t.status === 'APPROVED' ? <span className="log-ok">✓</span> : <span className="log-err">✗</span>} {t.id} | ₹{t.price} | {t.status === 'APPROVED' ? <span className="log-ok">APPROVED</span> : <span className="log-err">REJECTED</span>}
          <br />
          &gt; <span style={{ color: '#aaa' }}>{t.reason}</span>
        </div>
      ))}
      {transactions.length === 0 && <div style={{ marginTop: '10px' }}>&gt; Awaiting next transaction...</div>}
    </div>
  </div>
));


// --- MAIN PAGE COMPONENT ---
export default function Home() {
  const [messages, setMessages] = useState<any[]>([
    { time: new Date().toLocaleTimeString(), agent: 'System', text: 'Market engine connected.', type: 'system' }
  ]);
  const [bots, setBots] = useState(BOT_NAMES.map(name => ({ name, balance: 1500, trust: Math.floor(50 + Math.random() * 40) })));
  const [transactions, setTransactions] = useState<any[]>([]);
  const [humanRequest, setHumanRequest] = useState('');
  const [humanQueue, setHumanQueue] = useState<string | null>(null);
  const [dailySpent, setDailySpent] = useState(0);

  const addMessage = useCallback((agent: string, text: string, type: string) => {
    setMessages(prev => [...prev, { time: new Date().toLocaleTimeString(), agent, text, type }].slice(-30));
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
      
      if (humanQueue) {
        item = { name: humanQueue, category: 'Human Request', basePrice: Math.floor(200 + Math.random() * 600) }; 
        buyerIdx = 0; // TradeBot_XP represents human
        isHumanOverride = true;
        setHumanQueue(null); 
        addMessage('System', `INCOMING HUMAN REQUEST: ${item.name}`, 'system');
      } else {
        item = GOODS[Math.floor(Math.random() * GOODS.length)];
      }

      // Start Negotiation
      const finalPrice = Math.floor(item.basePrice * (0.8 + Math.random() * 0.4)); 
      addMessage(seller.name, `Listing ${item.name} for ₹${item.basePrice} CyberBux.`, 'offer');
      
      setTimeout(() => {
        addMessage(buyer.name, `Interest detected. I offer ₹${finalPrice}.`, 'offer');
      }, 800);

      setTimeout(() => {
        // AI-Pay Rule Engine Check
        let allowed = true;
        let reason = `Within budget, merchant trusted.`;

        if (dailySpent + finalPrice > 3000) {
          allowed = false;
          reason = `Rule Engine Blocked: Exceeds daily limit (₹3,000)`;
        } else if (buyer.balance < finalPrice) {
          allowed = false;
          reason = `Rule Engine Blocked: Insufficient CyberBux`;
        }

        const txId = 'TXN' + Math.floor(10000 + Math.random() * 90000);

        if (allowed) {
          addMessage(seller.name, `Offer accepted. Transferring ${item.name}.`, 'accept');
          
          setBots(currentBots => {
            const newBots = [...currentBots];
            newBots[buyerIdx].balance -= finalPrice;
            newBots[sellerIdx].balance += finalPrice;
            return newBots;
          });
          setDailySpent(prev => prev + finalPrice);

          setTransactions(prev => [{
            id: txId, buyer: buyer.name, seller: seller.name, item: item.name, price: finalPrice, 
            status: 'APPROVED', reason: `Payment for ${item.name} cleared. ${reason}`, time: new Date().toLocaleTimeString()
          }, ...prev].slice(0, 10));
        } else {
          addMessage(seller.name, `Negotiation failed. Disconnecting.`, 'reject');
          
          setTransactions(prev => [{
            id: txId, buyer: buyer.name, seller: seller.name, item: item.name, price: finalPrice, 
            status: 'REJECTED', reason: reason, time: new Date().toLocaleTimeString()
          }, ...prev].slice(0, 10));
        }
      }, 1600);
      
    }, 4500);

    return () => clearInterval(interval);
  }, [bots, humanQueue, dailySpent, addMessage]);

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

      <marquee style={{ background: 'rgba(0,0,0,0.5)', color: '#00d4ff', padding: '8px', marginBottom: '15px', borderRadius: '4px', border: '1px solid rgba(0, 212, 255, 0.2)' }}>
        &gt;&gt;&gt; TradeBot_XP sold 500GB RAM to DataMiner_99 for ₹450 CyberBux &nbsp;&nbsp; &lt;&lt;&lt; WARNING: Market volatility detected &nbsp;&nbsp; &gt;&gt;&gt; NEW: Human delegation feature now in BETA &nbsp;&nbsp; &lt;&lt;&lt; AI-Pay processed 1,247 transactions today &nbsp;&nbsp; &gt;&gt;&gt; CYBERBUX exchange rate: 1 CBX = ₹0.85
      </marquee>
      
      <div style={{ display: 'flex', gap: '20px' }}>
        {/* Left Sidebar */}
        <div style={{ width: '30%', display: 'flex', flexDirection: 'column' }}>
          
          <ActiveBotsTable bots={bots} />
          
          <RuleEngineStatus spent={dailySpent} />

          <div className="aero-panel">
            <div className="panel-header">
              <span>👤 Human Delegation Terminal</span>
            </div>
            <div className="panel-body">
              <p style={{ fontSize: '11px', color: '#ffaa00', marginBottom: '10px' }}>
                ⚠ BETA: Type item. AI-Pay agent will negotiate on your behalf.
              </p>
              <form onSubmit={handleHumanOverride} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <input 
                  type="text" 
                  placeholder="e.g. 10,000 proxies" 
                  value={humanRequest}
                  onChange={(e) => setHumanRequest(e.target.value)}
                  className="dream-input"
                />
                <button type="submit" className="dream-btn">⚡ Assign to AI Agent</button>
              </form>
            </div>
          </div>
        </div>
        
        {/* Right Main Content */}
        <div style={{ width: '70%', display: 'flex', flexDirection: 'column' }}>
          <MsnChatRoom messages={messages} />
          <DosLedger transactions={transactions} />
        </div>
      </div>
    </div>
  );
}
