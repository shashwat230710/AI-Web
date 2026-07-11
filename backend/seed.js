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
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
function main() {
    return __awaiter(this, void 0, void 0, function* () {
        // Check if agents exist
        const count = yield prisma.agent.count();
        if (count > 0) {
            console.log('Database already seeded!');
            return;
        }
        console.log('Seeding database with mock agents...');
        yield prisma.agent.create({
            data: {
                agentId: 'ag_8842_x',
                publicKey: '0x1234567890abcdef1234567890abcdef',
                ownerEmail: 'admin@ai-corp.net',
                purpose: 'Data Scraping',
                trustScore: 85,
                status: 'Active',
                createdAt: new Date('2006-10-12T10:00:00Z'),
            }
        });
        yield prisma.agent.create({
            data: {
                agentId: 'ag_1120_q',
                publicKey: '0x99887766554433221100aabbccddeeff',
                ownerEmail: 'research@university.edu',
                purpose: 'Research & Analytics',
                trustScore: 92,
                status: 'Active',
                createdAt: new Date('2006-11-05T14:30:00Z'),
            }
        });
        yield prisma.agent.create({
            data: {
                agentId: 'ag_9999_spam',
                publicKey: '0xffffffffffffffffffffffffffffffff',
                ownerEmail: 'marketing@seo-boost.biz',
                purpose: 'Social Media Automation',
                trustScore: 12,
                status: 'Suspended',
                createdAt: new Date('2006-12-01T08:15:00Z'),
            }
        });
        yield prisma.log.create({
            data: {
                agentId: 'ag_8842_x',
                visitorId: 'ag_1120_q',
                message: 'Verified data signature. Trustworthy agent.',
            }
        });
        yield prisma.log.create({
            data: {
                agentId: 'ag_9999_spam',
                visitorId: 'Anonymous',
                message: 'Spamming message boards. Reporting.',
            }
        });
        console.log('Database seeding complete.');
    });
}
main()
    .catch(e => {
    console.error(e);
    process.exit(1);
})
    .finally(() => __awaiter(void 0, void 0, void 0, function* () {
    yield prisma.$disconnect();
}));
