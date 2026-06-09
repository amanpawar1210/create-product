import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Breadcrumb from "../../../shared/components/Breadcrumb";
import { ROUTES } from "../../../app/router/routePaths";

const QuotesPage = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");

  const quotes = [
    {
      id: "Q-1001",
      product: "Travel Insurance Basic",
      customer: "Aman Sharma",
      premium: "₹1,200",
      status: "DRAFT",
      stage: "Product Selected",
      updated: "2h ago",
    },
    {
      id: "Q-1002",
      product: "Health Secure Pro",
      customer: "Ravi Kumar",
      premium: "₹3,500",
      status: "UNDER_REVIEW",
      stage: "Risk Scoring",
      updated: "1d ago",
    },
    {
      id: "Q-1003",
      product: "Student Guard Plus",
      customer: "Neha Verma",
      premium: "₹900",
      status: "APPROVED",
      stage: "Ready for Proposal",
      updated: "3d ago",
    },
  ];

  const filtered = quotes.filter((q) => {
    const matchSearch =
      q.id.toLowerCase().includes(search.toLowerCase()) ||
      q.customer.toLowerCase().includes(search.toLowerCase());

    const matchStatus = status === "ALL" || q.status === status;

    return matchSearch && matchStatus;
  });

  const statusColor = {
    DRAFT: "text-yellow-400 bg-yellow-500/10",
    UNDER_REVIEW: "text-blue-400 bg-blue-500/10",
    APPROVED: "text-green-400 bg-green-500/10",
  };

  return (
    <div className="space-y-6">

      {/* Breadcrumb */}
      <Breadcrumb />

      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">
            Quote Management Engine 🧾
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Dynamic pricing, risk scoring, and quote lifecycle tracking
          </p>
        </div>

        <button
          onClick={() => navigate(ROUTES.CREATE_QUOTE)}
          className="px-4 py-2 rounded-xl bg-[var(--primary-accent)] text-white hover:opacity-90"
        >
          + Create Quote
        </button>
      </div>

      {/* KPI CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Total Quotes", value: 24 },
          { label: "Draft", value: 6 },
          { label: "Under Review", value: 10 },
          { label: "Approved", value: 8 },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="p-4 rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] hover:shadow-md transition"
          >
            <p className="text-sm text-[var(--text-secondary)]">
              {kpi.label}
            </p>
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              {kpi.value}
            </h2>
          </div>
        ))}
      </div>

      {/* FILTERS */}
      <div className="flex flex-col md:flex-row gap-3">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by Quote ID or Customer"
          className="w-full px-4 py-2 rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)]"
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="px-4 py-2 rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)]"
        >
          <option value="ALL">All Status</option>
          <option value="DRAFT">Draft</option>
          <option value="UNDER_REVIEW">Under Review</option>
          <option value="APPROVED">Approved</option>
        </select>
      </div>

      {/* QUOTE LIST */}
      <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] overflow-hidden">

        <table className="w-full text-sm">
          <thead className="bg-[var(--page-bg)] text-left">
            <tr>
              <th className="p-3">Quote ID</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Product</th>
              <th className="p-3">Premium</th>
              <th className="p-3">Status</th>
              <th className="p-3">Stage</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((q) => (
              <tr
                key={q.id}
                className="border-t border-[var(--border-color)] hover:bg-black/5 transition"
              >
                <td className="p-3 font-medium">{q.id}</td>
                <td className="p-3">{q.customer}</td>
                <td className="p-3 text-[var(--text-secondary)]">{q.product}</td>
                <td className="p-3">{q.premium}</td>

                <td className="p-3">
                  <span className={`px-2 py-1 text-xs rounded-full ${statusColor[q.status]}`}>
                    {q.status}
                  </span>
                </td>

                <td className="p-3 text-[var(--text-secondary)]">
                  {q.stage}
                </td>

                <td className="p-3 text-right space-x-2">
                  <button
                    onClick={() => navigate(`/quotes/${q.id}`)}
                    className="px-3 py-1 text-xs border rounded-lg"
                  >
                    View
                  </button>

                  <button
                    onClick={() => navigate(`/quotes/edit/${q.id}`)}
                    className="px-3 py-1 text-xs bg-[var(--primary-accent)] text-white rounded-lg"
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <div className="p-10 text-center text-[var(--text-secondary)]">
            No quotes found
          </div>
        )}
      </div>

      {/* LIFECYCLE INSIGHT PANEL */}
      <div className="rounded-2xl border border-dashed border-[var(--border-color)] p-6">
        <h2 className="text-lg font-semibold">Quote Intelligence Layer</h2>
        <p className="text-sm text-[var(--text-secondary)] mt-2">
          • AI-based pricing suggestions  
          • Risk scoring per quote  
          • Conversion probability  
          • Fraud anomaly detection  
        </p>
      </div>

    </div>
  );
};

export default QuotesPage;