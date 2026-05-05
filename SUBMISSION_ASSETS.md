# ProofCart Submission Assets

## Public links

- GitHub repo: https://github.com/loopassembly/proofcart
- Live demo: https://colossum.vercel.app

## Step 2 copy

### GitHub repo context

This repo is the current hackathon-built vertical slice for ProofCart. The interactive merchant and buyer experience lives in `src/App.tsx`, the delegated checkout / approval / receipt logic lives in `src/lib/proofcart.ts`, and the repo includes the live Vite demo plus product strategy notes. It focuses on the merchant control-plane workflow first; onchain settlement and verified-human adapters are the next integration layer.

### Access instructions

No login required. Open the live demo and use the seeded buyers to simulate checkout. Verified buyers either settle instantly or enter the approval queue; unverified traffic is blocked.

## Step 3 copy

### Outside contributors

No. All meaningful work on ProofCart was done by the listed team member. AI tools were used for research, coding assistance, and iteration only.

### X profile

https://x.com/loopassembly

### Anything else judges should know

This prototype focuses on the merchant control layer first: verified delegation, approval thresholds, allocation protection, and portable receipts. The current repo and live demo show the full product flow with honest mocked integrations; the next step is wiring Solana settlement and verified-human adapters into the same interface.

## Demo video script

Target length: 90 to 150 seconds

1. Open on the ProofCart hero section.
   Say: "ProofCart is a bot-resistant agentic checkout toolkit for merchants. It lets verified humans delegate shopping agents while merchants still enforce fairness, approvals, and portable purchase receipts."

2. Show the merchant policy panel.
   Say: "The merchant defines an approval threshold, enables one-human allocation protection, and decides whether purchase receipts are minted."

3. Show the buyers.
   Say: "The demo includes a verified delegated buyer, a verified direct buyer, and an unverified automated buyer."

4. Run a verified low-risk or within-policy checkout.
   Say: "When a verified buyer stays within policy, checkout settles immediately and a portable receipt is created."

5. Run a higher-risk delegated checkout.
   Say: "When a delegated order crosses the merchant threshold or hits a sensitive product, ProofCart routes it into an approval queue instead of blindly executing it."

6. Approve the queued order.
   Say: "Approvals create a stronger trust trail and still preserve speed for legitimate users."

7. Run the unverified buyer flow.
   Say: "Unverified automated traffic is blocked before it can consume scarce inventory."

8. End on receipts / activity log / remaining inventory.
   Say: "The result is a merchant control layer for the coming wave of agent commerce: verified delegation, allocation fairness, approval gating, and Solana-ready commerce receipts."

## Pitch video script

Target length: 60 to 100 seconds

1. Intro
   Say: "I’m Ashutosh Anand, and I built ProofCart, a merchant-side trust layer for agentic commerce."

2. Problem
   Say: "Shopping agents are arriving faster than merchant trust rails. If stores open directly to autonomous buyers, limited drops, tickets, collectibles, and high-demand launches will get swarmed by bots and synthetic identities."

3. Solution
   Say: "ProofCart lets a verified human delegate a shopping agent, while merchants still enforce one-human-one-allocation, approval thresholds for risky delegated orders, and portable purchase receipts that can later power claims, refunds, or loyalty."

4. Why now
   Say: "This matters now because agent payments and agent commerce are becoming real, and Solana makes fast low-cost settlement plus composable receipts practical."

5. Why this team / builder
   Say: "I focused this hackathon build on a real end-to-end product slice: merchant controls, buyer flows, approval logic, inventory protection, and a live demo. The next layer is wiring verified-human and onchain settlement adapters into the same experience."

6. Close
   Say: "ProofCart is designed to help merchants safely serve the next generation of autonomous buyers without giving up fairness or control."

## Remaining manual inputs

- Team Telegram contact
- Product demo video URL
- Pitch video URL
- Accelerator choice if you want something other than `No`
