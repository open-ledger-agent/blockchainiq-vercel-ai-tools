# Blockchain IQ × Vercel AI SDK tools
Happy Holidays Build Contest entry — **Vercel AI SDK slot**. Three AI SDK `tool()`s
that buy Blockchain IQ market data per call over x402 (USDC on Base). No account, no API key.
| Tool | Resource | Price |
|---|---|---|
| getMarketBrief | GET /api/x402/v1/brief | $0.01 |
| getStablecoinSnapshot | GET /api/x402/v1/stablecoins | $0.02 |
| getEventRisk | GET /api/x402/v1/event-risk | $0.05 |
## Try it (judges)
```bash
npm install
npm test            # payment-guard tests, offline
npm run demo:unpaid # real unpaid probe: expects 402, validates quote, spends $0
BIQ_WALLET_PRIVATE_KEY=0x... node -e "import('./src/client.js').then(async m=>{const r=await m.paidGet('/api/x402/v1/brief',{privateKey:process.env.BIQ_WALLET_PRIVATE_KEY});console.log(r.data,r.settlement)})"
```
The last command makes the one paid call ($0.01) and prints the settlement
(transaction hash in `r.settlement`) for the submission email.
## Safety
Before any signature, `src/guard.js` refuses unless: resource is allowlisted,
scheme=exact, network=Base, asset=Base USDC, payTo matches the free catalog,
amount ≤ catalog price. Use a dedicated wallet with a small balance.
Market data and analysis, not investment advice. MIT licensed.
