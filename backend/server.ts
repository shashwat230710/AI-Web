import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const app = express();
app.use(cors());
app.use(express.json());

// Helper function to generate agent ID
function generateAgentId() {
  return 'ag_' + Math.floor(1000 + Math.random() * 9000) + '_' + Math.random().toString(36).substring(2, 6);
}

app.post('/api/register', async (req, res) => {
  try {
    const { publicKey, ownerEmail, purpose } = req.body;
    if (!publicKey || !ownerEmail || !purpose) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const agentId = generateAgentId();
    const agent = await prisma.agent.create({
      data: {
        agentId,
        publicKey,
        ownerEmail,
        purpose,
        trustScore: 50,
      }
    });

    res.json({ agentId: agent.agentId, trustScore: agent.trustScore });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/api/verify/:agentId', async (req, res) => {
  try {
    const { agentId } = req.params;
    const agent = await prisma.agent.findUnique({
      where: { agentId }
    });

    if (!agent) {
      return res.status(404).json({ error: 'Agent not found' });
    }

    res.json({ trustScore: agent.trustScore, status: agent.status });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/api/rate', async (req, res) => {
  try {
    const { raterAgentId, targetAgentId, rating, reason } = req.body;
    
    if (!targetAgentId || !rating) {
      return res.status(400).json({ error: 'Missing targetAgentId or rating' });
    }

    const target = await prisma.agent.findUnique({ where: { agentId: targetAgentId } });
    if (!target) {
      return res.status(404).json({ error: 'Target agent not found' });
    }

    let diff = 0;
    if (rating === 'down' || rating === 'report') {
      diff = -10;
    } else if (rating === 'up') {
      diff = 5;
    }

    const newScore = Math.max(0, Math.min(100, target.trustScore + diff));

    const updated = await prisma.agent.update({
      where: { agentId: targetAgentId },
      data: { trustScore: newScore }
    });

    // Create log entry
    await prisma.log.create({
      data: {
        agentId: targetAgentId,
        visitorId: raterAgentId || 'Anonymous',
        message: reason || `Rated ${rating} by ${raterAgentId || 'Anonymous'}`,
      }
    });

    res.json({ success: true, newTrustScore: updated.trustScore });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Additional routes for frontend
app.get('/api/agents', async (req, res) => {
  try {
    const { search, sort } = req.query;
    let orderBy: any = { createdAt: 'desc' };
    
    if (sort === 'score_desc') orderBy = { trustScore: 'desc' };
    if (sort === 'score_asc') orderBy = { trustScore: 'asc' };
    
    let where: any = {};
    if (search) {
      where = {
        OR: [
          { agentId: { contains: String(search) } },
          { purpose: { contains: String(search) } },
          { ownerEmail: { contains: String(search) } }
        ]
      };
    }

    const agents = await prisma.agent.findMany({ where, orderBy });
    res.json(agents);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/api/agents/:agentId', async (req, res) => {
  try {
    const { agentId } = req.params;
    const agent = await prisma.agent.findUnique({ where: { agentId } });
    if (!agent) {
      return res.status(404).json({ error: 'Not found' });
    }
    const logs = await prisma.log.findMany({
      where: { agentId },
      orderBy: { createdAt: 'desc' },
      take: 10
    });
    res.json({ ...agent, logs });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/api/stats', async (req, res) => {
  try {
    const total = await prisma.agent.count();
    const agg = await prisma.agent.aggregate({
      _avg: { trustScore: true }
    });
    const avgScore = agg._avg.trustScore ? Math.round(agg._avg.trustScore) : 0;
    res.json({ totalAgents: total, averageTrustScore: avgScore });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
