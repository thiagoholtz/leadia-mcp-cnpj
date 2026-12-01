#!/usr/bin/env node
// Ponte stdio para o servidor MCP público do LeadIA (https://leadia.reveno.com.br/mcp-cnpj).
// Sem dependências, sem conta, sem arquivo local: cada linha JSON-RPC da entrada vira um POST, e a resposta sai em uma linha.
import { realpathSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';

const URL_MCP = process.env.LEADIA_MCP_URL || 'https://leadia.reveno.com.br/mcp/publico';
const escrever = (o) => process.stdout.write(`${JSON.stringify(o)}\n`);
const erro = (id, code, message) => escrever({ jsonrpc: '2.0', id: id ?? null, error: { code, message } });

export async function encaminhar(msg, fetchImpl = fetch) {
  const r = await fetchImpl(URL_MCP, { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream' }, body: JSON.stringify(msg), signal: AbortSignal.timeout(30_000) });
  if (r.status === 202) return null;
  return JSON.parse(await r.text());
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  let fila = Promise.resolve();
  createInterface({ input: process.stdin }).on('line', (linha) => {
    if (!linha.trim()) return;
    let msg; try { msg = JSON.parse(linha); } catch { erro(null, -32700, 'Parse error'); return; }
    fila = fila.then(async () => {
      try { const r = await encaminhar(msg); if (r) escrever(r); } catch (e) { if (msg.id !== undefined) erro(msg.id, -32000, `LeadIA: ${String(e?.message ?? e).slice(0, 120)}`); }
    });
  }).on('close', () => fila.then(() => process.exit(0)));
}
