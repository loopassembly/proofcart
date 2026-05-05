# ProofCart Strategy

## Project

- Team name: Loopify
- Working project name: ProofCart
- Category: Payments + Commerce

## One-line thesis

ProofCart is a bot-resistant agentic checkout and limited-drop toolkit for merchants. A verified human can delegate a shopping agent, merchants can enforce one-human-one-allocation, risky orders require cryptographic human approval, and checkout settles in Solana stablecoins with portable onchain purchase receipts.

## Why this is worth building

### Real problem

Merchants want to open storefronts to AI agents, but scarce inventory, coupon abuse, fake accounts, and unverified automated traffic make that risky. Existing checkouts were built for humans, not for agents acting on behalf of humans.

### Why now

- World launched updated World ID flows for agents, including agent delegation and human-in-the-loop approval.
- x402 is now a credible payment standard for internet-native agent payments.
- APP is pushing the market from simple agent payments toward full agent commerce.
- Solana has become a strong stablecoin and merchant-payments rail with low fees and fast settlement.

### Why Solana

- Near-instant stablecoin settlement.
- Fees low enough for commerce and frequent approvals.
- Good fit for embedded wallets and fee sponsorship.
- Onchain receipts and allocation records are composable across merchants.

## Official signals this idea fits the moment

- Colosseum judges on functionality, impact, novelty, UX, open-source composability, and business viability.
- Frontier removed tracks and bounties; it is explicitly a startup-style product competition.
- World is actively promoting proof-of-human for agents, human-in-the-loop approval, and one-human-one-allocation commerce.
- x402 and APP show that agent payments and agent commerce are moving from theory into live standards.

## Why this is stronger than other directions

### Compared with generic agent payment tools

Those are getting crowded. ProofCart is not just "agents can pay." It focuses on the merchant trust problem: who is behind the agent, how allocation is enforced, and how high-risk actions get verified.

### Compared with human task marketplaces

That space already has visible products. Merchant-side trust tooling for agentic commerce feels less saturated and more startup-shaped.

### Compared with pure public-good infrastructure

Public goods can win, but Frontier is optimized for products that can become companies. ProofCart has a clear buyer, budget, and revenue model.

## Judge-fit scorecard

### Functionality

- Very demoable.
- Merchant creates a protected drop.
- Buyer logs in, verifies as human, and checks out.
- High-value order triggers human approval.
- Receipt is recorded onchain.

### Potential impact

- Addresses a broad commerce problem: opening storefronts to agent traffic safely.
- Extends to tickets, merch drops, exclusive releases, collectibles, and loyalty.

### Novelty

- Not just proof-of-human.
- Not just checkout.
- Not just agent payment.
- The novelty is combining verified delegation, allocation control, approval thresholds, and onchain purchase receipts into one merchant workflow.

### UX

- Huge opportunity for a polished dual-surface product:
- Merchant dashboard.
- Buyer checkout flow.
- Clear approval state and trust indicators.

### Open-source composability

- Merchant SDK / API layer can be open source.
- Receipt standard can compose with wallets, loyalty, and future commerce flows.

### Business viability

- SaaS fee for merchants.
- Optional transaction fee on protected checkouts.
- Future enterprise plan for analytics, policy controls, and custom approvals.

## MVP scope

### Merchant dashboard

- Create a protected drop or product.
- Set price, quantity, per-human allocation, and approval threshold.
- View inventory, orders, approval queue, and receipt activity.

### Buyer flow

- Sign in / connect wallet.
- Simulated or real "verified human" state in the UI.
- Delegate checkout to an agent profile.
- Purchase with Solana stablecoin or demo SOL rail.

### Approval flow

- Orders above threshold enter a "needs human approval" state.
- Merchant or buyer can approve with a visible audit trail.
- UI emphasizes verifiable intent and allocation protection.

### Onchain receipt layer

- Record a purchase receipt object tied to the order.
- Surface it in the UI as a portable commerce credential / loyalty seed.

## Stretch goals

- Non-transferable loyalty badge or receipt NFT.
- Multiple merchant storefronts.
- Agent spending policies by product or budget.
- World ID or Privy integration hooks behind clean interfaces.

## Risks

### Risk: feels too close to sponsor demos

Mitigation: position it as a merchant control plane and reusable toolkit, not a one-off demo.

### Risk: too much integration work for a fresh repo

Mitigation: build a beautiful, end-to-end vertical slice first, with provider adapters mocked behind real product flows.

### Risk: abstract story

Mitigation: demo a concrete limited-drop flow with clear fraud-prevention and approval moments.

## Draft Colosseum copy

### Project name

ProofCart

### Brief description

ProofCart is a bot-resistant agentic checkout toolkit for merchants. Verified humans can delegate shopping agents, merchants can enforce one-human-one-allocation, high-risk orders require cryptographic human approval, and checkout settles in Solana stablecoins with portable onchain purchase receipts.
