import React, { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Breadcrumb from "../../../shared/components/Breadcrumb";
import Button from "../../../shared/components/Button";
import { ROUTES } from "../../../app/router/routePaths";

const ProductDetailsPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("overview");

  const product = {
    id: id || "P001",
    name: "Travel Insurance Basic",
    type: "Travel",
    status: "Active",
    version: "v1.2",
    updated: "2 days ago",
    description:
      "Basic travel insurance covering medical emergencies, baggage loss, trip cancellation, and emergency evacuation.",
  };

  const stats = [
    { label: "Quotes", value: 24, trend: "+12%" },
    { label: "Conversion", value: "68%", trend: "+4%" },
    { label: "Policies", value: 12, trend: "+2" },
    { label: "Revenue", value: "$4.2K", trend: "+18%" },
  ];

  const lifecycle = [
    { name: "Product", done: true },
    { name: "Quote", done: true },
    { name: "Proposal", done: true },
    { name: "Policy", done: false },
    { name: "Payment", done: false },
  ];

  const statusUI = useMemo(() => {
    if (product.status === "Active") {
      return "bg-emerald-500/15 text-emerald-400 border-emerald-500/30";
    }
    return "bg-yellow-500/15 text-yellow-400 border-yellow-500/30";
  }, [product.status]);

  return (
    <div className="space-y-6">

      {/* BREADCRUMB */}
      <Breadcrumb />

      {/* HEADER */}
      <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] p-6 shadow-md">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">

          {/* LEFT */}
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-[var(--text-primary)]">
                {product.name}
              </h1>

              <span className={`px-3 py-1 text-xs rounded-full border ${statusUI}`}>
                {product.status}
              </span>
            </div>

            <p className="text-sm text-[var(--text-secondary)] mt-1">
              ID: {product.id} • Type: {product.type} • {product.version}
            </p>

            <p className="mt-3 text-sm text-[var(--text-secondary)] max-w-2xl">
              {product.description}
            </p>
          </div>

          {/* ACTIONS */}
          <div className="flex gap-2">
            <Button onClick={() => navigate(`/products/edit/${product.id}`)}>
              Edit Product
            </Button>

            <button
              onClick={() => navigate(ROUTES.CREATE_QUOTE)}
              className="
                px-4 py-2 text-sm rounded-xl
                bg-[var(--primary-accent)]
                text-white
                hover:scale-[1.03]
                transition
              "
            >
              + Generate Quote
            </button>
          </div>
        </div>
      </div>

      {/* KPI CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="
              rounded-2xl border border-[var(--border-color)]
              bg-[var(--card-bg)]
              p-4
              hover:shadow-lg hover:-translate-y-1
              transition
            "
          >
            <p className="text-xs text-[var(--text-secondary)]">
              {s.label}
            </p>

            <div className="flex items-end justify-between mt-2">
              <h2 className="text-xl font-bold text-[var(--text-primary)]">
                {s.value}
              </h2>
              <span className="text-xs text-emerald-400">{s.trend}</span>
            </div>

            <div className="mt-2 h-1 bg-black/20 rounded-full overflow-hidden">
              <div className="h-full bg-[var(--primary-accent)] w-[70%]" />
            </div>
          </div>
        ))}
      </div>

      {/* TAB NAV */}
      <div className="flex gap-2 text-sm">
        {["overview", "rules", "coverage", "ai"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`
              px-4 py-2 rounded-xl border transition
              ${
                activeTab === tab
                  ? "bg-[var(--primary-accent)] text-white"
                  : "border-[var(--border-color)] text-[var(--text-secondary)] hover:bg-[var(--card-bg)]"
              }
            `}
          >
            {tab.toUpperCase()}
          </button>
        ))}
      </div>

      {/* TAB CONTENT */}
      <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] p-6">

        {/* OVERVIEW */}
        {activeTab === "overview" && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">Lifecycle Progress</h2>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {lifecycle.map((step) => (
                <div
                  key={step.name}
                  className={`
                    p-3 rounded-xl border text-center transition
                    ${step.done ? "bg-emerald-500/10 border-emerald-500/30" : "bg-black/10"}
                  `}
                >
                  <p className="text-sm font-medium">{step.name}</p>
                  <p className="text-xs mt-1">
                    {step.done ? "Completed" : "Pending"}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* RULES */}
        {activeTab === "rules" && (
          <ul className="space-y-3 text-sm text-[var(--text-secondary)]">
            <li>✔ Age: 18 - 60</li>
            <li>✔ Max Trip: 90 Days</li>
            <li>✔ Global Coverage</li>
            <li>✔ Medical + Baggage + Cancellation</li>
            <li>✔ Auto underwriting enabled</li>
          </ul>
        )}

        {/* COVERAGE */}
        {activeTab === "coverage" && (
          <div className="space-y-3 text-sm">
            {[
              ["Medical Emergency", true],
              ["Baggage Loss", true],
              ["Trip Cancellation", true],
              ["Adventure Sports", false],
            ].map(([label, status]) => (
              <div key={label} className="flex justify-between">
                <span>{label}</span>
                <span className={status ? "text-emerald-400" : "text-red-400"}>
                  {status ? "Included" : "Excluded"}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* AI */}
        {activeTab === "ai" && (
          <div className="space-y-3 text-sm text-[var(--text-secondary)]">
            <p>🧠 AI Risk Score: 72/100 (Medium Risk)</p>
            <p>💡 Suggestion: Reduce premium by 5% for higher conversion</p>
            <p>⚠ Rule Conflict: Adventure sports exclusion impacts 12% users</p>
            <p>📈 Conversion prediction: 68%</p>
          </div>
        )}
      </div>

      {/* AI COPILOT PANEL */}
      <div className="rounded-2xl border border-dashed border-[var(--border-color)] p-6 hover:border-[var(--primary-accent)] transition">
        <h2 className="text-lg font-semibold text-[var(--text-primary)]">
          AI Copilot (Next Gen Intelligence)
        </h2>

        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          • Auto-generate pricing strategies  
          • Detect policy leakage risks  
          • Recommend new product variants  
          • Compare competitor insurance plans  
        </p>
      </div>
    </div>
  );
};

export default ProductDetailsPage;