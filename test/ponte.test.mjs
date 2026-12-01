import { test } from 'node:test';
import assert from 'node:assert/strict';
import { encaminhar } from '../bin/leadia-mcp-cnpj.mjs';

test('encaminha a mensagem e devolve a resposta; notificação (202) não devolve nada', async () => {
  const pedidos = []; const f = (status, corpo) => async (u, o) => { pedidos.push([u, JSON.parse(o.body)]); return new Response(status === 202 ? null : JSON.stringify(corpo), { status }); };
  assert.deepEqual(await encaminhar({ jsonrpc: '2.0', id: 1, method: 'ping' }, f(200, { jsonrpc: '2.0', id: 1, result: {} })), { jsonrpc: '2.0', id: 1, result: {} });
  assert.equal(await encaminhar({ jsonrpc: '2.0', method: 'notifications/initialized' }, f(202)), null);
  assert.match(pedidos[0][0], /^https:\/\/leadia\.reveno\.com\.br\/mcp\/publico$/);
});
