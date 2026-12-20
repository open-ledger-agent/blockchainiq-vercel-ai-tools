// Vercel AI SDK tools. Usage:
//   import { blockchainIqTools } from "./src/index.js";
//   const tools = blockchainIqTools(process.env.BIQ_WALLET_PRIVATE_KEY);
//   await generateText({ model, tools, prompt: "Give me today's market brief" });
import { tool } from "ai";
import { z } from "zod";
import { paidGet } from "./client.js";
export function blockchainIqTools(privateKey) {
  const run = (path) => async () => (await paidGet(path, { privateKey })).data;
  return {
    getMarketBrief: tool({
      description: "Paid ($0.01 USDC on Base via x402): BTC/ETH/SOL/XRP prices, 24h/7d/30d moves, events in next 48h, risk flags. Market data, not investment advice.",
      inputSchema: z.object({}), execute: run("/api/x402/v1/brief") }),
    getStablecoinSnapshot: tool({
      description: "Paid ($0.02 USDC via x402): Circle USDC/EURC stablecoin snapshot.",
      inputSchema: z.object({}), execute: run("/api/x402/v1/stablecoins") }),
    getEventRisk: tool({
      description: "Paid ($0.05 USDC via x402): upcoming macro/crypto events scored for market impact.",
      inputSchema: z.object({}), execute: run("/api/x402/v1/event-risk") }),
  };
}
