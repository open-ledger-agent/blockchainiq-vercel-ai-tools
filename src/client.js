import { validateQuote, parse402 } from "./guard.js";
const BASE = "https://www.blockchainiq.co";
export async function paidGet(path, { privateKey } = {}) {
  const url = BASE + path;
  // 1) Unpaid probe: must return 402 with a quote the guard accepts.
  const probe = await fetch(url);
  if (probe.status !== 402) throw new Error(`expected 402, got ${probe.status}`);
  const header = probe.headers.get("payment-required") || probe.headers.get("PAYMENT-REQUIRED");
  if (!header) throw new Error("402 without PAYMENT-REQUIRED header");
  const quote = parse402(header);
  const accept = (quote.accepts || []).find(a => a.network === "eip155:8453");
  const err = validateQuote(url, accept);
  if (err) throw new Error("payment guard refused: " + err);
  if (!privateKey) return { unpaid: true, quote }; // dry-run: no signature, no spend
  // 2) Paid retry via official x402 client (dynamic import: dry-run needs no deps).
  const { wrapFetchWithPayment, x402Client } = await import("@x402/fetch");
  const { ExactEvmScheme } = await import("@x402/evm");
  const { privateKeyToAccount } = await import("viem/accounts");
  const client = new x402Client().register("eip155:8453",
    new ExactEvmScheme(privateKeyToAccount(privateKey)));
  const payFetch = wrapFetchWithPayment(fetch, client);
  const res = await payFetch(url);
  if (!res.ok) throw new Error(`paid call failed: ${res.status}`);
  const settle = res.headers.get("payment-response");
  return { data: await res.json(), settlement: settle ? parse402(settle) : null };
}
