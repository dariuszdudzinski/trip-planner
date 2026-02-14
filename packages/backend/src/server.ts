import { pipeAgentUIStreamToResponse, } from 'ai';
import 'dotenv/config';
import express, { Request, Response } from 'express';
import cors from 'cors';
import { theAgent } from "./agent/agent.js";

const app = express();
app.use(express.json());
app.use(cors({ origin: 'http://localhost:3000' }));

app.post('/api/chat', async (request: Request, response: Response) => {
  pipeAgentUIStreamToResponse({
      agent: theAgent,
      uiMessages: request.body.messages,
      response,
    }
  )
});

app.listen(8080, () => {
  console.log(`Example app listening on port ${8080}`);
});