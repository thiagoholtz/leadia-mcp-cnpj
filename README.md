# LeadIA MCP: CNPJ e empresas do Brasil na sua IA

Servidor [MCP](https://modelcontextprotocol.io) com empresas brasileiras do cadastro público de CNPJ da Receita Federal. Sem conta, sem chave, só leitura.

*English: a read-only, no-account MCP server for Brazilian companies (CNPJ, Receita Federal open data). Count companies by activity (CNAE), state, city and opening date, and look up a company. [Jump to English](#english).*

## Usar

Servidor remoto (Streamable HTTP), sem instalar nada:

```
https://leadia.reveno.com.br/mcp/publico
```

Cursor, VS Code e outros clientes que aceitam URL:

```json
{ "mcpServers": { "leadia-publico": { "url": "https://leadia.reveno.com.br/mcp/publico" } } }
```

Clientes que só falam stdio: clone este repositório e use a ponte, que não tem dependências (Node 18 ou mais novo).

```json
{ "mcpServers": { "leadia-publico": { "command": "node", "args": ["/caminho/leadia-mcp-cnpj/bin/leadia-mcp-cnpj.mjs"] } } }
```

Com Docker: `docker build -t leadia-mcp-cnpj . && docker run -i --rm leadia-mcp-cnpj`

## Ferramentas

| Ferramenta | O que faz | Entrada |
|---|---|---|
| `cotar_lista_de_empresas` | Conta sociedades ativas (sem MEI) e devolve o preço e a página da planilha, caso a pessoa queira comprar | `cnae`, `uf`, `cidade`, `abertas` (30, 90, 180, 365), `site` |
| `consultar_cnpj` | Cadastro público de uma sociedade: situação, abertura, atividade, porte, Simples e cidade | `cnpj` |

## O que pedir

- Quantos restaurantes existem em Campinas e quantos abriram nos últimos 30 dias?
- Quantas clínicas odontológicas há em Minas Gerais com site próprio?
- Qual a situação deste CNPJ na Receita?

## Testar no terminal

```bash
curl -s https://leadia.reveno.com.br/mcp/publico -H 'content-type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"cotar_lista_de_empresas","arguments":{"cnae":"5611201","uf":"SP","cidade":"Campinas"}}}'
```

## Limites

- Edição mensal da Receita Federal; a ficha traz a referência. Não é tempo real.
- Só sociedades. Sem sócio pessoa física, telefone ou e-mail. Situação cadastral não é regularidade fiscal.
- 40 chamadas por minuto por endereço.
- Este repositório tem a ponte e a documentação. O serviço hospedado é do [LeadIA](https://leadia.reveno.com.br), produto da [Reveno](https://reveno.com.br). A contagem é grátis; a planilha completa é paga.

Documentação: [MCP de CNPJ](https://leadia.reveno.com.br/mcp-cnpj), [API de CNPJ em JSON](https://leadia.reveno.com.br/api-cnpj), [Índice de Aberturas](https://leadia.reveno.com.br/indice-de-aberturas).

## English

Remote MCP endpoint (Streamable HTTP, no auth, read-only): `https://leadia.reveno.com.br/mcp/publico`

- `cotar_lista_de_empresas`: counts active Brazilian companies (excluding sole entrepreneurs) by CNAE activity code, state, city and opening date. It also returns the price and page of the paid spreadsheet, if the user wants it.
- `consultar_cnpj`: public registry record of a company. No personal data.

Data: Receita Federal CNPJ open data, monthly edition. Rate limit: 40 calls per minute per address. This repo holds a dependency-free stdio bridge and docs; the hosted service is LeadIA by Reveno.

## Licença

Código MIT. Dados: Receita Federal (dados abertos).
