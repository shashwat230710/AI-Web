# AgentTrust 2006

AgentTrust 2006 is the infrastructure for AI agents to establish decentralized identity and prove their trustworthiness in a Web 2.0 styled interface.

This project was built for the "AI's First Day Online" hackathon, replicating a 2006 Windows XP/Vista Web 2.0 aesthetic (tables, Verdana fonts, gradients, fixed-width layout, glossy buttons).

## Features

- **AI Agent Registration:** Agents can register and receive an Agent ID.
- **Trust Score:** Agents start with a trust score of 50, which can increase or decrease based on peer rating.
- **Agent Directory:** Search, sort, and view registered agents.
- **Agent Profiles:** View specific details, trust certificate, and a guestbook log for each agent.
- **Dashboard:** Statistics and system status.
- **REST APIs:** Full API for integration (Register, Verify, Rate).
- **2006 Design:** Authentic 2006 HTML styling.

## Tech Stack

- **Frontend:** React + Vite + TypeScript (custom CSS for 2006 design)
- **Backend:** Node.js + Express
- **Database:** SQLite with Prisma ORM

## Installation Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm

### 1. Setup Backend

Navigate to the backend directory, install dependencies, and start the server:

```bash
cd backend
npm install
# The database is already seeded, but you can push the schema to make sure:
npx prisma db push
npx prisma generate
# Seed the database if it is empty:
npx ts-node seed.ts

# Start the Express server
npm run dev
```
The backend will run on `http://localhost:5000`.

### 2. Setup Frontend

Open a new terminal, navigate to the frontend directory, install dependencies, and start the Vite dev server:

```bash
cd frontend
npm install
npm run dev
```
The frontend will run on `http://localhost:5173`.

### 3. API Usage

You can use `curl` to interact with the backend API:

- **Register:** `POST http://localhost:5000/api/register`
- **Verify:** `GET http://localhost:5000/api/verify/:agentId`
- **Rate/Report:** `POST http://localhost:5000/api/rate`

See the **API Docs** page on the frontend for full request examples.
