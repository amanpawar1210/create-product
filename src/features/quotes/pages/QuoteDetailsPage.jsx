import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import Breadcrumb from "../../../shared/components/Breadcrumb";
import Button from "../../../shared/components/Button";

const QuoteDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // mock data (replace API later)
  const quote = {
    id: id || "Q-1001",
    customer: "Aman Sharma",
    product: "Travel Insurance Basic",
    premium: "₹1,200",
    status: "UNDER_REVIEW",
    riskScore: 72,
    stage: "Risk Evaluation",
    createdAt: "2 days ago",
  };

  const steps = [
    "Product Selected",
    "Quote Generated",
    "Risk Evaluation",
    "Proposal Pending",
    "Policy Issuance",
  ];

  const statusColor =
    quote.status === "APPROVED"
      ? "bg-green-500/20 text-green-400"
      : quote.status === "UNDER_REVIEW"
      ? "bg-blue-500/20 text-blue-400"
      : "bg-yellow-500/20 text-yellow-400";

  return (
    <div className="space-y-6">

      {/* Breadcrumb */}
      <Breadcrumb />

      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">

        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">
            Quote {quote.id}
          </h1>

          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Customer: {quote.customer} • Product: {quote.product}
          </p>

          <div className="mt-2 flex gap-2 items-center">
            <span className={`px-3 py-1 text-xs rounded-full ${statusColor}`}>
              {quote.status}
            </span>

            <span className="text-xs text-[var(--text-secondary)]">
              Created {quote.createdAt}
            </span>
          </div>
        </div>

        {/* ACTIONS */}
        <div className="flex gap-2">
          <Button onClick={() => alert("Approved!")}>
            Approve Quote
          </Button>

          <button
            onClick={() => navigate("/quotes/edit/" + quote.id)}
            className="px-4 py-2 text-sm rounded-xl bg-[var(--primary-accent)] text-white"
          >
            Edit Quote
          </button>
        </div>
      </div>

      {/* KPI CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <div className="p-4 rounded-xl border bg-[var(--card-bg)]">
          <p className="text-sm text-[var(--text-secondary)]">Premium</p>
          <h2 className="text-xl font-bold">{quote.premium}</h2>
        </div>

        <div className="p-4 rounded-xl border bg-[var(--card-bg)]">
          <p className="text-sm text-[var(--text-secondary)]">Risk Score</p>
          <h2 className="text-xl font-bold text-yellow-400">
            {quote.riskScore}/100
          </h2>

          <div className="h-1 mt-2 bg-black/20 rounded">
            <div
              className="h-1 bg-yellow-400 rounded"
              style={{ width: `${quote.riskScore}%` }}
            />
          </div>
        </div>

        <div className="p-4 rounded-xl border bg-[var(--card-bg)]">
          <p className="text-sm text-[var(--text-secondary)]">Current Stage</p>
          <h2 className="text-xl font-bold">{quote.stage}</h2>
        </div>

      </div>

      {/* LIFECYCLE STEPPER */}
      <div className="rounded-2xl border p-6 bg-[var(--card-bg)]">
        <h2 className="text-lg font-semibold mb-4">Lifecycle Progress</h2>

        <div className="flex justify-between text-xs md:text-sm">
          {steps.map((step, i) => (
            <div key={step} className="flex flex-col items-center flex-1">
              <div className="w-4 h-4 rounded-full bg-[var(--primary-accent)] mb-2"></div>
              <p className="text-center text-[var(--text-secondary)]">
                {step}
              </p>

              {i !== steps.length - 1 && (
                <div className="h-1 w-full bg-[var(--border-color)] mt-2"></div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* DETAILS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Quote Info */}
        <div className="rounded-2xl border p-6 bg-[var(--card-bg)]">
          <h2 className="font-semibold mb-3">Quote Information</h2>

          <ul className="space-y-3 text-sm text-[var(--text-secondary)]">
            <li>Quote ID: {quote.id}</li>
            <li>Customer: {quote.customer}</li>
            <li>Product: {quote.product}</li>
            <li>Status: {quote.status}</li>
          </ul>
        </div>

        {/* Risk Engine */}
        <div className="rounded-2xl border p-6 bg-[var(--card-bg)]">
          <h2 className="font-semibold mb-3">Risk Intelligence</h2>

          <p className="text-sm text-[var(--text-secondary)]">
            AI-based risk evaluation engine analyzing customer profile,
            travel history, and policy selection.
          </p>

          <div className="mt-4 text-sm">
            <p>• Fraud probability: Low</p>
            <p>• Risk category: Medium</p>
            <p>• Recommendation: Approve with conditions</p>
          </div>
        </div>

      </div>

      {/* ACTIVITY TIMELINE */}
      <div className="rounded-2xl border p-6 bg-[var(--card-bg)]">
        <h2 className="font-semibold mb-4">Activity Timeline</h2>

        <ul className="space-y-3 text-sm text-[var(--text-secondary)]">
          <li>✔ Quote created by agent</li>
          <li>✔ Pricing engine executed</li>
          <li>✔ Risk score generated</li>
          <li>⏳ Awaiting approval</li>
        </ul>
      </div>

      {/* AI PANEL */}
      <div className="rounded-2xl border border-dashed p-6">
        <h2 className="font-semibold">AI Insights Layer</h2>
        <p className="text-sm text-[var(--text-secondary)] mt-2">
          • Suggest premium optimization  
          • Detect anomalies in customer data  
          • Predict conversion probability  
        </p>
      </div>

    </div>
  );
};

export default QuoteDetailsPage;