export type RiskLevel = "standard" | "sensitive";
export type OrderStatus = "blocked" | "awaiting_approval" | "settled" | "rejected";
export type BuyerMode = "direct" | "delegated";

export type Product = {
  id: string;
  name: string;
  headline: string;
  price: number;
  stock: number;
  perHumanLimit: number;
  risk: RiskLevel;
  channel: string;
};

export type MerchantPolicy = {
  approvalThreshold: number;
  enforceAllocation: boolean;
  receiptsEnabled: boolean;
};

export type Buyer = {
  id: string;
  name: string;
  descriptor: string;
  verification: "verified" | "pending" | "unverified";
  mode: BuyerMode;
  agentBudget: number;
  allocations: Record<string, number>;
};

export type Order = {
  id: string;
  buyerId: string;
  buyerName: string;
  productId: string;
  productName: string;
  quantity: number;
  total: number;
  status: OrderStatus;
  reason: string;
  reservedStock: number;
  createdAt: string;
  approvalHash?: string;
  receiptId?: string;
  mode: BuyerMode;
};

export type Receipt = {
  id: string;
  orderId: string;
  buyerName: string;
  productName: string;
  amount: number;
  network: string;
  mintedAt: string;
  note: string;
};

export type CheckoutResult = {
  order: Order;
  receipt?: Receipt;
};

const clock = new Intl.DateTimeFormat("en", {
  hour: "2-digit",
  minute: "2-digit",
});

export const defaultPolicy: MerchantPolicy = {
  approvalThreshold: 100,
  enforceAllocation: true,
  receiptsEnabled: true,
};

export const initialProducts: Product[] = [
  {
    id: "genesis-pass",
    name: "Genesis Pass",
    headline: "Single-allocation member pass for an exclusive drop.",
    price: 48,
    stock: 24,
    perHumanLimit: 1,
    risk: "sensitive",
    channel: "Verified drop",
  },
  {
    id: "studio-tee",
    name: "Studio Drop Tee",
    headline: "General merch with agent-friendly low-friction checkout.",
    price: 62,
    stock: 81,
    perHumanLimit: 2,
    risk: "standard",
    channel: "Fast checkout",
  },
  {
    id: "founders-bundle",
    name: "Founders Bundle",
    headline: "Higher-ticket bundle that always earns a stronger trust trail.",
    price: 140,
    stock: 12,
    perHumanLimit: 1,
    risk: "sensitive",
    channel: "High-value order",
  },
];

export const initialBuyers: Buyer[] = [
  {
    id: "maya",
    name: "Maya Chen",
    descriptor: "World-verified buyer using a delegated shopping agent",
    verification: "verified",
    mode: "delegated",
    agentBudget: 120,
    allocations: {
      "studio-tee": 1,
    },
  },
  {
    id: "rishi",
    name: "Rishi Patel",
    descriptor: "Verified buyer running a direct human checkout",
    verification: "verified",
    mode: "direct",
    agentBudget: 999,
    allocations: {},
  },
  {
    id: "crawler",
    name: "Crawler-19",
    descriptor: "Unverified automated traffic attempting to consume stock",
    verification: "unverified",
    mode: "delegated",
    agentBudget: 500,
    allocations: {},
  },
];

export const seededOrders: Order[] = [
  {
    id: "ORD-2034",
    buyerId: "maya",
    buyerName: "Maya Chen",
    productId: "studio-tee",
    productName: "Studio Drop Tee",
    quantity: 1,
    total: 62,
    status: "settled",
    reason: "Verified buyer within budget. Stablecoin checkout settled instantly.",
    reservedStock: 1,
    createdAt: "09:14",
    receiptId: "RCP-7LQ4",
    mode: "delegated",
  },
];

export const seededReceipts: Receipt[] = [
  {
    id: "RCP-7LQ4",
    orderId: "ORD-2034",
    buyerName: "Maya Chen",
    productName: "Studio Drop Tee",
    amount: 62,
    network: "Solana devnet",
    mintedAt: "09:14",
    note: "Portable purchase receipt with verified-human provenance.",
  },
];

function makeId(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
}

function nowLabel() {
  return clock.format(new Date());
}

export function formatUsd(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

function mintReceipt(order: Order): Receipt {
  return {
    id: makeId("RCP"),
    orderId: order.id,
    buyerName: order.buyerName,
    productName: order.productName,
    amount: order.total,
    network: "Solana devnet",
    mintedAt: nowLabel(),
    note: "Portable commerce receipt ready for loyalty, allocation history, and audit trails.",
  };
}

export function simulateCheckout(args: {
  buyer: Buyer;
  product: Product;
  quantity: number;
  policy: MerchantPolicy;
}): CheckoutResult {
  const { buyer, product, quantity, policy } = args;
  const currentAllocation = buyer.allocations[product.id] ?? 0;
  const total = product.price * quantity;
  const createdAt = nowLabel();

  if (buyer.verification !== "verified") {
    return {
      order: {
        id: makeId("ORD"),
        buyerId: buyer.id,
        buyerName: buyer.name,
        productId: product.id,
        productName: product.name,
        quantity,
        total,
        status: "blocked",
        reason: "Blocked: buyer does not carry a verified-human signal.",
        reservedStock: 0,
        createdAt,
        mode: buyer.mode,
      },
    };
  }

  if (quantity < 1) {
    return {
      order: {
        id: makeId("ORD"),
        buyerId: buyer.id,
        buyerName: buyer.name,
        productId: product.id,
        productName: product.name,
        quantity,
        total,
        status: "blocked",
        reason: "Blocked: quantity must be at least one unit.",
        reservedStock: 0,
        createdAt,
        mode: buyer.mode,
      },
    };
  }

  if (quantity > product.stock) {
    return {
      order: {
        id: makeId("ORD"),
        buyerId: buyer.id,
        buyerName: buyer.name,
        productId: product.id,
        productName: product.name,
        quantity,
        total,
        status: "blocked",
        reason: "Blocked: inventory is lower than the requested quantity.",
        reservedStock: 0,
        createdAt,
        mode: buyer.mode,
      },
    };
  }

  if (policy.enforceAllocation && currentAllocation + quantity > product.perHumanLimit) {
    return {
      order: {
        id: makeId("ORD"),
        buyerId: buyer.id,
        buyerName: buyer.name,
        productId: product.id,
        productName: product.name,
        quantity,
        total,
        status: "blocked",
        reason: "Blocked: one-human allocation cap would be exceeded.",
        reservedStock: 0,
        createdAt,
        mode: buyer.mode,
      },
    };
  }

  const delegatedHighRisk = buyer.mode === "delegated" && product.risk === "sensitive";
  const delegatedOverBudget = buyer.mode === "delegated" && total > buyer.agentBudget;
  const delegatedOverThreshold =
    buyer.mode === "delegated" && total > policy.approvalThreshold;

  if (delegatedHighRisk || delegatedOverBudget || delegatedOverThreshold) {
    return {
      order: {
        id: makeId("ORD"),
        buyerId: buyer.id,
        buyerName: buyer.name,
        productId: product.id,
        productName: product.name,
        quantity,
        total,
        status: "awaiting_approval",
        reason:
          "Queued: delegated checkout crossed a merchant risk rule and now needs verifiable human approval.",
        reservedStock: quantity,
        createdAt,
        mode: buyer.mode,
      },
    };
  }

  const settledOrder: Order = {
    id: makeId("ORD"),
    buyerId: buyer.id,
    buyerName: buyer.name,
    productId: product.id,
    productName: product.name,
    quantity,
    total,
    status: "settled",
    reason: "Settled: verified buyer met allocation and policy checks.",
    reservedStock: quantity,
    createdAt,
    mode: buyer.mode,
  };

  return {
    order: settledOrder,
    receipt: policy.receiptsEnabled ? mintReceipt(settledOrder) : undefined,
  };
}

export function approveOrder(order: Order): { order: Order; receipt: Receipt } {
  const approvedOrder: Order = {
    ...order,
    status: "settled",
    reason: "Approved: a verified human authorized the agent action and released settlement.",
    approvalHash: `world-proof:${Math.random().toString(36).slice(2, 10)}`,
  };
  const receipt = mintReceipt(approvedOrder);
  approvedOrder.receiptId = receipt.id;

  return {
    order: approvedOrder,
    receipt,
  };
}

export function rejectOrder(order: Order): Order {
  return {
    ...order,
    status: "rejected",
    reason: "Rejected: merchant denied the delegated order before settlement.",
  };
}
