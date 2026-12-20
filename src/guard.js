// Payment guard: runs BEFORE any signature. Refuses anything unexpected.
export const ALLOWED = {
  "https://www.blockchainiq.co/api/x402/v1/brief": 10000n,       // $0.01
  "https://www.blockchainiq.co/api/x402/v1/stablecoins": 20000n, // $0.02
  "https://www.blockchainiq.co/api/x402/v1/event-risk": 50000n,  // $0.05
};
export const BASE_USDC = "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913";
export const BIQ_PAY_TO = "0x617dA9383fbA67e86137BC4924b8b7E400fB7C9e"; // from free catalog 2026-12-19
export function validateQuote(url, accept) {
  const cap = ALLOWED[url];
  if (cap === undefined) return `resource not allowlisted: ${url}`;
  if (!accept || accept.scheme !== "exact") return "scheme must be exact";
  if (accept.network !== "eip155:8453") return "network must be Base (eip155:8453)";
  if ((accept.asset||"").toLowerCase() !== BASE_USDC.toLowerCase()) return "asset must be Base USDC";
  if ((accept.payTo||"").toLowerCase() !== BIQ_PAY_TO.toLowerCase()) return "payTo mismatch";
  let amt; try { amt = BigInt(accept.amount); } catch { return "amount not an integer"; }
  if (amt <= 0n || amt > cap) return `amount ${amt} exceeds cap ${cap} for ${url}`;
  return null; // ok
}
export function parse402(headerB64) {
  const payload = JSON.parse(Buffer.from(headerB64, "base64").toString("utf8"));
  return payload;
}
