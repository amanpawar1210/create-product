import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Breadcrumb from "../../../shared/components/Breadcrumb";
import { ROUTES } from "../../../app/router/routePaths";

const CreateQuotePage = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    product: "",
    age: 25,
    country: "India",
    tripDays: 10,
    travelers: 1,
  });

  // 🧠 simple mock pricing engine (replace with backend later)
  const calculatePremium = () => {
    let base = 100;

    if (form.product === "Travel") base += 50;
    if (form.age > 40) base += 40;
    if (form.tripDays > 15) base += 60;
    if (form.country !== "India") base += 80;
    if (form.travelers > 1) base += form.travelers * 30;

    return base;
  };

  const premium = calculatePremium();

  const riskLevel =
    premium > 250 ? "High" : premium > 150 ? "Medium" : "Low";

  const riskColor =
    riskLevel === "High"
      ? "text-red-400"
      : riskLevel === "Medium"
      ? "text-yellow-400"
      : "text-green-400";

  return (
    <div className="space-y-6">

      {/* Breadcrumb */}
      <Breadcrumb />

      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">
          Quote Engine 🧾
        </h1>
        <p className="text-sm text-[var(--text-secondary)] mt-1">
          Generate real-time insurance pricing based on product rules
        </p>
      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* LEFT INPUT PANEL */}
        <div className="lg:col-span-2 space-y-4">

          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] p-6 space-y-4">

            <h2 className="font-semibold">Customer & Product Details</h2>

            {/* PRODUCT */}
            <select
              className="w-full p-3 rounded-xl border bg-[var(--page-bg)]"
              onChange={(e) =>
                setForm({ ...form, product: e.target.value })
              }
            >
              <option>Select Product</option>
              <option>Travel</option>
              <option>Health</option>
              <option>Student</option>
            </select>

            {/* AGE */}
            <input
              type="number"
              placeholder="Age"
              className="w-full p-3 rounded-xl border bg-[var(--page-bg)]"
              onChange={(e) =>
                setForm({ ...form, age: Number(e.target.value) })
              }
            />

            {/* COUNTRY */}
            <input
              placeholder="Country"
              className="w-full p-3 rounded-xl border bg-[var(--page-bg)]"
              onChange={(e) =>
                setForm({ ...form, country: e.target.value })
              }
            />

            {/* TRIP DAYS */}
            <input
              type="number"
              placeholder="Trip Days"
              className="w-full p-3 rounded-xl border bg-[var(--page-bg)]"
              onChange={(e) =>
                setForm({ ...form, tripDays: Number(e.target.value) })
              }
            />

            {/* TRAVELERS */}
            <input
              type="number"
              placeholder="No. of Travelers"
              className="w-full p-3 rounded-xl border bg-[var(--page-bg)]"
              onChange={(e) =>
                setForm({ ...form, travelers: Number(e.target.value) })
              }
            />
          </div>

          {/* ACTIONS */}
          <div className="flex gap-3">
            <button className="px-4 py-2 rounded-xl border">
              Save Draft
            </button>

            <button
              onClick={() => navigate(ROUTES.PROPOSALS)}
              className="px-4 py-2 rounded-xl bg-[#00A3AD] text-white"
            >
              Convert to Proposal →
            </button>
          </div>
        </div>

        {/* RIGHT LIVE QUOTE PANEL */}
        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] p-6 h-fit sticky top-4">

          <h2 className="font-semibold">Live Quote Preview</h2>

          <div className="mt-4 space-y-2 text-sm">

            <p>
              <b>Product:</b> {form.product || "—"}
            </p>

            <p>
              <b>Age:</b> {form.age}
            </p>

            <p>
              <b>Country:</b> {form.country}
            </p>

            <p>
              <b>Trip Days:</b> {form.tripDays}
            </p>

            <p>
              <b>Travelers:</b> {form.travelers}
            </p>
          </div>

          {/* PREMIUM */}
          <div className="mt-5 p-4 rounded-xl bg-[var(--page-bg)]">
            <p className="text-sm text-[var(--text-secondary)]">
              Estimated Premium
            </p>

            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              ₹ {premium}
            </h2>

            <p className={`text-sm mt-1 ${riskColor}`}>
              Risk Level: {riskLevel}
            </p>
          </div>

          {/* ENGINE INSIGHT */}
          <div className="mt-4 text-xs text-[var(--text-secondary)]">
            AI Insight: pricing adjusted dynamically based on risk factors
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateQuotePage;