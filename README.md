# @n8n-dev/n8n-nodes-codat-sync-for-expenses

![codat-sync-for-expenses Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-codat-sync-for-expenses.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-codat-sync-for-expenses)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing codat-sync-for-expenses API integrations by hand.**

Every time you connect n8n to codat-sync-for-expenses, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to codat-sync-for-expenses took 5 minutes, not half a day?**

This node gives you **7+ resources** out of the box: **Connections**, **Configuration**, **Mapping Options**, **Sync**, **Sync Status**, and 2 more: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-codat-sync-for-expenses
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-codat-sync-for-expenses`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **codat-sync-for-expenses API** → paste your API key
3. Drag the **codat-sync-for-expenses** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Expenses</b> (2 operations)</summary>

- Post Create expense transactions
- Post Upload attachment

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from codat-sync-for-expenses docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official codat-sync-for-expenses OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **codat-sync-for-expenses** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the codat-sync-for-expenses API updates, this node updates too.

---


## License

MIT © [kelvinzer0](https://github.com/n8n-code)
