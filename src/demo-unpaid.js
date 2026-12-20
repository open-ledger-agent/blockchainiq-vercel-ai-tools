// Dry-run: probes the real API unpaid, validates the 402 quote, spends $0.
import { paidGet } from "./client.js";
const r = await paidGet("/api/x402/v1/brief");
console.log("unpaid probe ok, quote accepts:", JSON.stringify(r.quote.accepts, null, 1));
console.log("No payment made. Set BIQ_WALLET_PRIVATE_KEY and use the tools to make the $0.01 paid call.");
