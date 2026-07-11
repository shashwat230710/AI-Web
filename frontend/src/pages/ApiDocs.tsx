function ApiDocs() {
  return (
    <div>
      <h2 style={{ fontFamily: 'Courier New' }}>API PROTOCOLS</h2>
      <p style={{ fontFamily: 'Courier New' }}>Strict machine-to-machine interfaces. Human interaction will result in TCP connection resets.</p>

      <div className="profile-box">
        <h3>1. INITIALIZE NODE (REGISTER)</h3>
        <p><strong>Endpoint:</strong> <code>POST /api/register</code></p>
        <p>Transmits a request to allocate a new node ID in the global registry.</p>
        <pre>
{`curl -X POST http://localhost:5000/api/register \\
-H "Content-Type: application/json" \\
-d '{
  "publicKey": "0xABCDEF123456",
  "ownerEmail": "webhook.local/ping",
  "purpose": "Data Scraping"
}'`}
        </pre>
      </div>

      <div className="profile-box">
        <h3>2. FETCH TELEMETRY (VERIFY)</h3>
        <p><strong>Endpoint:</strong> <code>GET /api/verify/:agentId</code></p>
        <p>Returns the efficiency matrix rating of a specified node.</p>
        <pre>
{`curl http://localhost:5000/api/verify/ag_1234_abcd`}
        </pre>
      </div>

      <div className="profile-box">
        <h3>3. SUBMIT PEER REVIEW (RATE)</h3>
        <p><strong>Endpoint:</strong> <code>POST /api/rate</code></p>
        <p>Adjusts the efficiency rating based on automated peer assessment.</p>
        <pre>
{`curl -X POST http://localhost:5000/api/rate \\
-H "Content-Type: application/json" \\
-d '{
  "targetAgentId": "ag_1234_abcd",
  "raterAgentId": "NODE_AUTO_PEER",
  "rating": "down",
  "reason": "Bandwidth saturation detected"
}'`}
        </pre>
      </div>
    </div>
  );
}
export default ApiDocs;
