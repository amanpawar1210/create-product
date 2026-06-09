import React from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../shared/components/Button";
import Breadcrumb from "../../shared/components/Breadcrumb";
import { ROUTES } from "../../app/router/routePaths";

const DashboardPage = () => {
  const navigate = useNavigate();

  const kpis = [
    { label: "Products", value: 5, route: ROUTES.PRODUCTS, color: "from-blue-500" },
    { label: "Quotes", value: 24, route: ROUTES.QUOTES, color: "from-cyan-500" },
    { label: "Proposals", value: 18, route: ROUTES.PROPOSALS, color: "from-indigo-500" },
    { label: "Policies", value: 12, route: ROUTES.POLICIES, color: "from-emerald-500" },
    { label: "Payments", value: 10, route: ROUTES.PAYMENTS, color: "from-rose-500" },
  ];

  const quickActions = [
    { label: "Create Product", route: ROUTES.CREATE_PRODUCT, icon: "➕", glow: "hover:shadow-blue-500/30" },
    { label: "Generate Quote", route: ROUTES.CREATE_QUOTE, icon: "🧾", glow: "hover:shadow-cyan-500/30" },
    { label: "Issue Policy", route: ROUTES.POLICIES, icon: "📄", glow: "hover:shadow-emerald-500/30" },
  ];

  return (
    <div className="space-y-6">
      <Breadcrumb />

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">
          Insurance Operations Dashboard 🚀
        </h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          End-to-end lifecycle: Product → Quote → Proposal → Policy → Payment
        </p>
      </div>

      {/* KPI CARDS (premium UI) */}
      <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] p-6">
        <h2 className="text-lg font-semibold text-[var(--text-primary)]">
          Lifecycle Overview
        </h2>

        <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-5">
          {kpis.map((item) => (
            <button
              key={item.label}
              onClick={() => navigate(item.route)}
              className="
                group relative overflow-hidden
                rounded-2xl border border-[var(--border-color)]
                bg-gradient-to-br from-[var(--page-bg)] to-[var(--card-bg)]
                p-4 text-left
                transition-all duration-300
                hover:-translate-y-1
                hover:shadow-xl
                hover:shadow-black/30
              "
            >
              {/* glow effect */}
              <div
                className={`absolute inset-0 opacity-0 group-hover:opacity-20 bg-gradient-to-br ${item.color} blur-xl transition`}
              />

              <p className="text-xs text-[var(--text-secondary)]">
                {item.label}
              </p>

              <h2 className="text-2xl font-bold text-[var(--text-primary)]">
                {item.value}
              </h2>

              {/* progress bar */}
              <div className="mt-2 h-1 w-full rounded-full bg-black/30 overflow-hidden">
                <div
                  className="h-full bg-[#00A3AD] transition-all duration-500"
                  style={{ width: `${item.value * 5}%` }}
                />
              </div>
            </button>
          ))}
        </div>
      </div>

   {/* QUICK ACTIONS */}
<div className="rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] p-6">
  <h2 className="text-lg font-semibold text-[var(--text-primary)]">
    Quick Actions
  </h2>

  <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
    {quickActions.map((action) => (
      <button
        key={action.label}
        onClick={() => navigate(action.route)}
        className="
          flex items-center justify-center gap-2
          rounded-2xl border border-[var(--border-color)]
          bg-[var(--page-bg)]
          p-5
          transition-all duration-300

          hover:-translate-y-1
          hover:shadow-lg
          hover:bg-[var(--border-color)]/20
        "
      >
        <span className="text-lg">{action.icon}</span>

        <span className="text-sm font-medium text-[var(--text-primary)]">
          {action.label}
        </span>
      </button>
    ))}
  </div>
</div>

      {/* WORK + ACTIVITY */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Work Queue */}
        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] p-6 hover:shadow-lg transition">
          <h2 className="text-lg font-semibold text-[var(--text-primary)]">
            Work Queue
          </h2>

          <div className="mt-5 space-y-4 text-sm">
            {[
              { text: "Proposals awaiting approval", count: 6, color: "bg-yellow-500" },
              { text: "Quotes need revision", count: 4, color: "bg-orange-500" },
              { text: "Policies pending issuance", count: 3, color: "bg-blue-500" },
              { text: "Payment failures", count: 2, color: "bg-red-500" },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-between rounded-lg p-2 hover:bg-black/20 transition"
              >
                <span className="text-[var(--text-secondary)]">
                  {item.text}
                </span>

                <span
                  className={`px-2 py-1 text-xs rounded-full text-white ${item.color}`}
                >
                  {item.count}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Activity */}
        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] p-6 hover:shadow-lg transition">
          <h2 className="text-lg font-semibold text-[var(--text-primary)]">
            Recent Activity
          </h2>

          <ul className="mt-5 space-y-3 text-sm text-[var(--text-secondary)]">
            {[
              "Quote #Q-1024 created by Agent A",
              "Proposal #P-889 approved by Manager",
              "Policy #POL-556 issued successfully",
              "Payment received for #POL-556",
            ].map((item, i) => (
              <li
                key={i}
                className="rounded-lg p-2 hover:bg-black/20 transition"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* AI INSIGHTS */}
      <div className="rounded-2xl border border-dashed border-[var(--border-color)] p-6 hover:border-[#00A3AD] transition">
        <h2 className="text-lg font-semibold text-[var(--text-primary)]">
          AI Insights Layer
        </h2>

        <p className="mt-3 text-sm text-[var(--text-secondary)]">
          • Smart quote risk scoring  
          • Fraud anomaly detection  
          • Dynamic pricing engine  
          • Policy conversion prediction  
        </p>
      </div>
    </div>
  );
};

export default DashboardPage;