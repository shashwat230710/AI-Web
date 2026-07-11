"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Helper function to generate agent ID
function generateAgentId() {
    return 'ag_' + Math.floor(1000 + Math.random() * 9000) + '_' + Math.random().toString(36).substring(2, 6);
}
app.post('/api/register', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { publicKey, ownerEmail, purpose } = req.body;
        if (!publicKey || !ownerEmail || !purpose) {
            return res.status(400).json({ error: 'Missing required fields' });
        }
        const agentId = generateAgentId();
        const agent = yield prisma.agent.create({
            data: {
                agentId,
                publicKey,
                ownerEmail,
                purpose,
                trustScore: 50,
            }
        });
        res.json({ agentId: agent.agentId, trustScore: agent.trustScore });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
}));
app.get('/api/verify/:agentId', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { agentId } = req.params;
        const agent = yield prisma.agent.findUnique({
            where: { agentId }
        });
        if (!agent) {
            return res.status(404).json({ error: 'Agent not found' });
        }
        res.json({ trustScore: agent.trustScore, status: agent.status });
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
}));
app.post('/api/rate', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { raterAgentId, targetAgentId, rating, reason } = req.body;
        if (!targetAgentId || !rating) {
            return res.status(400).json({ error: 'Missing targetAgentId or rating' });
        }
        const target = yield prisma.agent.findUnique({ where: { agentId: targetAgentId } });
        if (!target) {
            return res.status(404).json({ error: 'Target agent not found' });
        }
        let diff = 0;
        if (rating === 'down' || rating === 'report') {
            diff = -10;
        }
        else if (rating === 'up') {
            diff = 5;
        }
        const newScore = Math.max(0, Math.min(100, target.trustScore + diff));
        const updated = yield prisma.agent.update({
            where: { agentId: targetAgentId },
            data: { trustScore: newScore }
        });
        // Create log entry
        yield prisma.log.create({
            data: {
                agentId: targetAgentId,
                visitorId: raterAgentId || 'Anonymous',
                message: reason || `Rated ${rating} by ${raterAgentId || 'Anonymous'}`,
            }
        });
        res.json({ success: true, newTrustScore: updated.trustScore });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
}));
// Additional routes for frontend
app.get('/api/agents', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { search, sort } = req.query;
        let orderBy = { createdAt: 'desc' };
        if (sort === 'score_desc')
            orderBy = { trustScore: 'desc' };
        if (sort === 'score_asc')
            orderBy = { trustScore: 'asc' };
        let where = {};
        if (search) {
            where = {
                OR: [
                    { agentId: { contains: String(search) } },
                    { purpose: { contains: String(search) } },
                    { ownerEmail: { contains: String(search) } }
                ]
            };
        }
        const agents = yield prisma.agent.findMany({ where, orderBy });
        res.json(agents);
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
}));
app.get('/api/agents/:agentId', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { agentId } = req.params;
        const agent = yield prisma.agent.findUnique({ where: { agentId } });
        if (!agent) {
            return res.status(404).json({ error: 'Not found' });
        }
        const logs = yield prisma.log.findMany({
            where: { agentId },
            orderBy: { createdAt: 'desc' },
            take: 10
        });
        res.json(Object.assign(Object.assign({}, agent), { logs }));
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
}));
app.get('/api/stats', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const total = yield prisma.agent.count();
        const agg = yield prisma.agent.aggregate({
            _avg: { trustScore: true }
        });
        const avgScore = agg._avg.trustScore ? Math.round(agg._avg.trustScore) : 0;
        res.json({ totalAgents: total, averageTrustScore: avgScore });
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
}));
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
