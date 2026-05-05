# ProofCart

ProofCart is a bot-resistant agentic checkout toolkit for merchants. Verified humans can delegate shopping agents, merchants can enforce one-human-one-allocation, high-risk orders require explicit approval, and protected purchases can settle with portable Solana-native receipts.

![ProofCart demo](./output-playwright-proofcart.png)

## Why this exists

Agent commerce is arriving before merchant trust rails are ready.

If storefronts open directly to autonomous buyers without proof-of-human, allocation controls, or approval policies, the next generation of checkout will reproduce the same botting and abuse problems in a more automated form.

ProofCart focuses on the merchant-side control plane:

- verify that an agent acts on behalf of a real person
- enforce per-human purchase limits on scarce inventory
- require human approval for sensitive delegated orders
- issue portable purchase receipts that can later power claims, refunds, and loyalty

## What the current demo includes

- Merchant policy controls for approval thresholds and allocation protection
- A buyer-side checkout simulator with direct and delegated modes
- Verified, pending, and unverified buyer states
- Real order-state transitions: blocked, awaiting approval, settled, rejected
- Inventory reservation and release logic
- Portable receipt generation for approved or low-risk purchases
- A polished hackathon demo UI built in React and TypeScript

## Product wedge

The first wedge is scarce-commerce and limited-drop flows:

- exclusive merch drops
- collectibles
- ticketing
- membership passes
- high-demand launches where fairness matters

These are the places where merchants most urgently need agent-friendly checkout without surrendering inventory to bot swarms or synthetic identities.

## Why this is differentiated

ProofCart is not only an "agent payments" demo and not only a "proof-of-human" demo.

The core idea is the combination of:

- verified delegation
- merchant-set approval policies
- one-human-one-allocation enforcement
- portable onchain-style purchase receipts

That makes it feel more like a reusable commerce trust layer than a one-off sponsor integration.

## Frontier fit

This project is shaped for a startup-style Solana hackathon:

- Clear buyer: merchants running high-demand commerce flows
- Clear pain: bots, abuse, unclear user intent, and risky delegated checkout
- Clear business model: SaaS + transaction tooling for protected commerce
- Clear crypto angle: low-fee stablecoin settlement and composable receipts

## Tech

- React 19
- TypeScript
- Vite
- Product-side policy engine for checkout controls

Planned next integrations:

- Solana stablecoin settlement
- wallet and embedded signing flows
- verified-human / delegated-agent identity adapters
- merchant SDK and storefront integration APIs

## Local development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Repo structure

- `src/App.tsx`: merchant + buyer demo experience
- `src/lib/proofcart.ts`: core policy, checkout, approval, and receipt logic
- `STRATEGY.md`: product thesis and hackathon positioning

## Honest status

This repository currently demonstrates the product flow and core control logic in a polished vertical slice. Onchain settlement, verified-human integrations, and merchant SDK hooks are the next layer to wire into the same experience.
