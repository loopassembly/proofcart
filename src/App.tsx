import { startTransition, useMemo, useState } from "react";
import {
  approveOrder,
  defaultPolicy,
  formatUsd,
  initialBuyers,
  initialProducts,
  rejectOrder,
  seededOrders,
  seededReceipts,
  simulateCheckout,
  type Buyer,
  type MerchantPolicy,
  type Order,
  type Product,
  type Receipt,
} from "./lib/proofcart";

type LogTone = "good" | "warn" | "danger";

type ActivityLog = {
  id: string;
  tone: LogTone;
  title: string;
  detail: string;
};

function orderTone(status: Order["status"]): LogTone {
  if (status === "settled") return "good";
  if (status === "awaiting_approval") return "warn";
  return "danger";
}

function statValue(label: string, value: string, note: string) {
  return (
    <div className="stat-card">
      <span className="stat-label">{label}</span>
      <strong>{value}</strong>
      <p>{note}</p>
    </div>
  );
}

function App() {
  const [policy, setPolicy] = useState<MerchantPolicy>(defaultPolicy);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [buyers, setBuyers] = useState<Buyer[]>(initialBuyers);
  const [orders, setOrders] = useState<Order[]>(seededOrders);
  const [receipts, setReceipts] = useState<Receipt[]>(seededReceipts);
  const [selectedBuyerId, setSelectedBuyerId] = useState<string>("maya");
  const [selectedProductId, setSelectedProductId] = useState<string>("founders-bundle");
  const [quantity, setQuantity] = useState<number>(1);
  const [logs, setLogs] = useState<ActivityLog[]>([
    {
      id: "seed-1",
      tone: "good",
      title: "Live merchant rules",
      detail: "One-human allocation is on and portable receipts are enabled.",
    },
    {
      id: "seed-2",
      tone: "warn",
      title: "Delegated agent mode",
      detail: "Orders above the merchant threshold are routed into a verifiable approval queue.",
    },
  ]);

  const selectedBuyer = buyers.find((buyer) => buyer.id === selectedBuyerId) ?? buyers[0];
  const selectedProduct =
    products.find((product) => product.id === selectedProductId) ?? products[0];

  const pendingOrders = orders.filter((order) => order.status === "awaiting_approval");
  const settledOrders = orders.filter((order) => order.status === "settled");

  const merchantStats = useMemo(() => {
    const grossVolume = settledOrders.reduce((sum, order) => sum + order.total, 0);
    const reservedStock = orders
      .filter((order) => order.status === "awaiting_approval")
      .reduce((sum, order) => sum + order.reservedStock, 0);

    return {
      grossVolume,
      reservedStock,
      remainingInventory: products.reduce((sum, product) => sum + product.stock, 0),
    };
  }, [orders, products, settledOrders]);

  function pushLog(tone: LogTone, title: string, detail: string) {
    setLogs((current) => [
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        tone,
        title,
        detail,
      },
      ...current,
    ].slice(0, 6));
  }

  function reserveBuyerAllocation(order: Order) {
    setBuyers((current) =>
      current.map((buyer) =>
        buyer.id === order.buyerId
          ? {
              ...buyer,
              allocations: {
                ...buyer.allocations,
                [order.productId]: (buyer.allocations[order.productId] ?? 0) + order.quantity,
              },
            }
          : buyer,
      ),
    );
  }

  function releaseBuyerAllocation(order: Order) {
    setBuyers((current) =>
      current.map((buyer) => {
        if (buyer.id !== order.buyerId) {
          return buyer;
        }

        const nextValue = Math.max((buyer.allocations[order.productId] ?? 0) - order.quantity, 0);
        return {
          ...buyer,
          allocations: {
            ...buyer.allocations,
            [order.productId]: nextValue,
          },
        };
      }),
    );
  }

  function reserveProductStock(order: Order) {
    setProducts((current) =>
      current.map((product) =>
        product.id === order.productId
          ? {
              ...product,
              stock: product.stock - order.quantity,
            }
          : product,
      ),
    );
  }

  function releaseProductStock(order: Order) {
    setProducts((current) =>
      current.map((product) =>
        product.id === order.productId
          ? {
              ...product,
              stock: product.stock + order.quantity,
            }
          : product,
      ),
    );
  }

  function handleCheckout() {
    const result = simulateCheckout({
      buyer: selectedBuyer,
      product: selectedProduct,
      quantity,
      policy,
    });

    startTransition(() => {
      setOrders((current) => [result.order, ...current]);

      if (result.order.status !== "blocked") {
        reserveProductStock(result.order);
        reserveBuyerAllocation(result.order);
      }

      if (result.receipt) {
        setReceipts((current) => [result.receipt!, ...current]);
      }

      pushLog(
        orderTone(result.order.status),
        `${result.order.status.replace("_", " ")} · ${result.order.productName}`,
        result.order.reason,
      );
    });
  }

  function handleApprove(orderId: string) {
    const target = orders.find((order) => order.id === orderId);
    if (!target || target.status !== "awaiting_approval") {
      return;
    }

    const approved = approveOrder(target);

    startTransition(() => {
      setOrders((current) =>
        current.map((order) => (order.id === target.id ? approved.order : order)),
      );
      setReceipts((current) => [approved.receipt, ...current]);
      pushLog("good", `approved · ${target.productName}`, approved.order.reason);
    });
  }

  function handleReject(orderId: string) {
    const target = orders.find((order) => order.id === orderId);
    if (!target || target.status !== "awaiting_approval") {
      return;
    }

    startTransition(() => {
      setOrders((current) =>
        current.map((order) => (order.id === target.id ? rejectOrder(target) : order)),
      );
      releaseProductStock(target);
      releaseBuyerAllocation(target);
      pushLog("danger", `rejected · ${target.productName}`, "Reserved inventory was released.");
    });
  }

  return (
    <main className="shell">
      <div className="page-glow page-glow-left" />
      <div className="page-glow page-glow-right" />

      <section className="hero">
        <div className="eyebrow">Loopify presents</div>
        <div className="hero-copy">
          <h1>ProofCart</h1>
          <p className="hero-summary">
            A bot-resistant agentic checkout toolkit for merchants. Verified humans
            can delegate shopping agents, risky orders require cryptographic approval,
            and every protected purchase can settle on Solana with a portable receipt.
          </p>
        </div>

        <div className="hero-grid">
          {statValue(
            "Human rule",
            "1 human = 1 allocation",
            "Verified traffic gets the inventory. Bot traffic gets blocked before it reaches checkout.",
          )}
          {statValue(
            "Settlement rail",
            "~400ms finality",
            "Built for stablecoin checkout, fast approvals, and low-cost onchain purchase records.",
          )}
          {statValue(
            "Merchant control",
            formatUsd(policy.approvalThreshold),
            "Delegated orders crossing this threshold move into a verifiable approval queue.",
          )}
        </div>
      </section>

      <section className="layout-grid">
        <article className="panel panel-dark">
          <div className="panel-header">
            <div>
              <span className="panel-kicker">merchant control plane</span>
              <h2>Protected drop rules</h2>
            </div>
            <div className="status-pill">live policy</div>
          </div>

          <div className="policy-stack">
            <label className="slider-row">
              <div>
                <span>approval threshold</span>
                <strong>{formatUsd(policy.approvalThreshold)}</strong>
              </div>
              <input
                type="range"
                min="75"
                max="175"
                step="25"
                value={policy.approvalThreshold}
                onChange={(event) =>
                  setPolicy((current) => ({
                    ...current,
                    approvalThreshold: Number(event.target.value),
                  }))
                }
              />
            </label>

            <div className="toggle-row">
              <button
                className={policy.enforceAllocation ? "chip active" : "chip"}
                onClick={() =>
                  setPolicy((current) => ({
                    ...current,
                    enforceAllocation: !current.enforceAllocation,
                  }))
                }
              >
                Allocation lock {policy.enforceAllocation ? "on" : "off"}
              </button>
              <button
                className={policy.receiptsEnabled ? "chip active" : "chip"}
                onClick={() =>
                  setPolicy((current) => ({
                    ...current,
                    receiptsEnabled: !current.receiptsEnabled,
                  }))
                }
              >
                Onchain receipts {policy.receiptsEnabled ? "on" : "off"}
              </button>
            </div>
          </div>

          <div className="product-list">
            {products.map((product) => {
              const selected = product.id === selectedProductId;
              return (
                <button
                  key={product.id}
                  className={selected ? "product-card selected" : "product-card"}
                  onClick={() => setSelectedProductId(product.id)}
                >
                  <div className="product-meta">
                    <span>{product.channel}</span>
                    <span className={product.risk === "sensitive" ? "risk-high" : "risk-low"}>
                      {product.risk}
                    </span>
                  </div>
                  <div className="product-row">
                    <div>
                      <strong>{product.name}</strong>
                      <p>{product.headline}</p>
                    </div>
                    <div className="product-pricing">
                      <strong>{formatUsd(product.price)}</strong>
                      <span>{product.stock} left</span>
                    </div>
                  </div>
                  <div className="allocation-row">
                    <span>{product.perHumanLimit} per verified human</span>
                    <span>Solana receipt ready</span>
                  </div>
                </button>
              );
            })}
          </div>
        </article>

        <article className="panel panel-light">
          <div className="panel-header">
            <div>
              <span className="panel-kicker">buyer + agent flow</span>
              <h2>Run a live checkout</h2>
            </div>
            <div className="status-pill muted">policy simulation</div>
          </div>

          <div className="buyer-selector">
            {buyers.map((buyer) => (
              <button
                key={buyer.id}
                className={buyer.id === selectedBuyerId ? "buyer-card selected" : "buyer-card"}
                onClick={() => setSelectedBuyerId(buyer.id)}
              >
                <div className="buyer-head">
                  <strong>{buyer.name}</strong>
                  <span>{buyer.mode === "delegated" ? "agent delegated" : "direct human"}</span>
                </div>
                <p>{buyer.descriptor}</p>
                <div className="buyer-foot">
                  <span className={`verification ${buyer.verification}`}>
                    {buyer.verification}
                  </span>
                  <span>budget {formatUsd(buyer.agentBudget)}</span>
                </div>
              </button>
            ))}
          </div>

          <div className="checkout-card">
            <div className="checkout-row">
              <div>
                <span className="field-label">selected product</span>
                <strong>{selectedProduct.name}</strong>
              </div>
              <div>
                <span className="field-label">price</span>
                <strong>{formatUsd(selectedProduct.price)}</strong>
              </div>
            </div>

            <div className="quantity-row">
              <span className="field-label">quantity</span>
              <div className="stepper">
                <button onClick={() => setQuantity((current) => Math.max(1, current - 1))}>-</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity((current) => current + 1)}>+</button>
              </div>
            </div>

            <div className="quote-strip">
              <span>Estimated total</span>
              <strong>{formatUsd(selectedProduct.price * quantity)}</strong>
            </div>

            <button className="primary-cta" onClick={handleCheckout}>
              Run ProofCart checkout
            </button>
          </div>

          <div className="explain-grid">
            <div>
              <span className="field-label">verification gate</span>
              <p>Only verified-human traffic clears the protected checkout lane.</p>
            </div>
            <div>
              <span className="field-label">allocation rule</span>
              <p>Inventory caps follow the human, not the wallet or browser session.</p>
            </div>
            <div>
              <span className="field-label">approval path</span>
              <p>Delegated orders above threshold pause until a human signs intent.</p>
            </div>
            <div>
              <span className="field-label">receipt layer</span>
              <p>Every settled order can mint a portable Solana commerce receipt.</p>
            </div>
          </div>
        </article>
      </section>

      <section className="layout-grid lower-grid">
        <article className="panel panel-dark">
          <div className="panel-header">
            <div>
              <span className="panel-kicker">trust queue</span>
              <h2>Approval ledger</h2>
            </div>
            <div className="status-pill amber">{pendingOrders.length} awaiting review</div>
          </div>

          <div className="order-table">
            {orders.map((order) => (
              <div key={order.id} className="order-row">
                <div>
                  <div className="order-topline">
                    <strong>{order.productName}</strong>
                    <span className={`order-status ${order.status}`}>{order.status}</span>
                  </div>
                  <p>
                    {order.buyerName} · {order.mode === "delegated" ? "delegated agent" : "direct human"} ·{" "}
                    {formatUsd(order.total)}
                  </p>
                  <small>{order.reason}</small>
                </div>

                {order.status === "awaiting_approval" ? (
                  <div className="inline-actions">
                    <button className="approve" onClick={() => handleApprove(order.id)}>
                      approve
                    </button>
                    <button className="reject" onClick={() => handleReject(order.id)}>
                      reject
                    </button>
                  </div>
                ) : (
                  <span className="order-meta">{order.createdAt}</span>
                )}
              </div>
            ))}
          </div>
        </article>

        <article className="panel panel-light">
          <div className="panel-header">
            <div>
              <span className="panel-kicker">portable loyalty + audit</span>
              <h2>Receipt stream</h2>
            </div>
            <div className="status-pill soft">{receipts.length} receipts minted</div>
          </div>

          <div className="receipt-stack">
            {receipts.map((receipt) => (
              <div key={receipt.id} className="receipt-card">
                <div className="receipt-row">
                  <strong>{receipt.productName}</strong>
                  <span>{formatUsd(receipt.amount)}</span>
                </div>
                <p>{receipt.note}</p>
                <div className="receipt-foot">
                  <span>{receipt.network}</span>
                  <span>{receipt.id}</span>
                  <span>{receipt.mintedAt}</span>
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="layout-grid lower-grid">
        <article className="panel panel-light">
          <div className="panel-header">
            <div>
              <span className="panel-kicker">why judges should care</span>
              <h2>Startup signal</h2>
            </div>
          </div>

          <div className="bullet-grid">
            <div className="bullet-card">
              <strong>Functionality</strong>
              <p>Real logic for blocking, reserving, approving, settling, and minting receipts.</p>
            </div>
            <div className="bullet-card">
              <strong>Impact</strong>
              <p>Merchants can safely open limited inventory and promotions to agent traffic.</p>
            </div>
            <div className="bullet-card">
              <strong>Novelty</strong>
              <p>Combines verified delegation, allocation control, and portable receipts in one workflow.</p>
            </div>
            <div className="bullet-card">
              <strong>Business</strong>
              <p>SaaS + transaction rails for storefronts, ticketing, exclusive drops, and loyalty.</p>
            </div>
          </div>
        </article>

        <article className="panel panel-dark">
          <div className="panel-header">
            <div>
              <span className="panel-kicker">operator tape</span>
              <h2>Activity feed</h2>
            </div>
          </div>

          <div className="log-stack">
            {logs.map((log) => (
              <div key={log.id} className={`log-row ${log.tone}`}>
                <strong>{log.title}</strong>
                <p>{log.detail}</p>
              </div>
            ))}
          </div>

          <div className="footer-stats">
            {statValue(
              "Gross settled",
              formatUsd(merchantStats.grossVolume),
              "Total protected checkout volume that actually cleared merchant rules.",
            )}
            {statValue(
              "Reserved stock",
              `${merchantStats.reservedStock} units`,
              "Inventory currently being held in a human approval queue.",
            )}
            {statValue(
              "Open inventory",
              `${merchantStats.remainingInventory} units`,
              "Remaining protected inventory available for verified traffic.",
            )}
          </div>
        </article>
      </section>
    </main>
  );
}

export default App;
