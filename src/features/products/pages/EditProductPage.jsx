import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Breadcrumb from "../../../shared/components/Breadcrumb";
import Button from "../../../shared/components/Button";

const EditProductPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [activeTab, setActiveTab] = useState("basic");

  const [form, setForm] = useState({
    name: "Travel Insurance Basic",
    type: "Travel",
    status: "Active",
    description:
      "Basic travel insurance covering medical, baggage, cancellation.",
    maxTripDays: 90,
    ageMin: 18,
    ageMax: 60,
    basePremium: 120,
  });

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="space-y-6">

      {/* BREADCRUMB */}
      <Breadcrumb />

      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">
            Edit Product Configuration
          </h1>

          <p className="text-sm text-[var(--text-secondary)]">
            Product ID: {id || "P001"} • Configure rules, pricing & lifecycle
          </p>
        </div>

        <div className="flex gap-2">
          <Button onClick={() => navigate(-1)}>Cancel</Button>

          <button
            className="
              px-4 py-2 text-sm rounded-xl
              bg-emerald-500
              text-white
              hover:opacity-90
              transition
            "
          >
            Save Changes
          </button>
        </div>
      </div>

      {/* TAB NAVIGATION */}
      <div className="flex flex-wrap gap-2 text-sm">
        {["basic", "rules", "coverage", "pricing", "version"].map((tab) => (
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

      {/* CONTENT AREA */}
      <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] p-6">

        {/* BASIC INFO */}
        {activeTab === "basic" && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">Product Information</h2>

            <input
              className="w-full p-3 rounded-xl border bg-[var(--page-bg)]"
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              placeholder="Product Name"
            />

            <textarea
              className="w-full p-3 rounded-xl border bg-[var(--page-bg)]"
              rows={3}
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
              placeholder="Product Description"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                className="p-3 rounded-xl border bg-[var(--page-bg)]"
                value={form.type}
                onChange={(e) => update("type", e.target.value)}
                placeholder="Type"
              />

              <input
                className="p-3 rounded-xl border bg-[var(--page-bg)]"
                value={form.status}
                onChange={(e) => update("status", e.target.value)}
                placeholder="Status"
              />
            </div>
          </div>
        )}

        {/* RULES ENGINE */}
        {activeTab === "rules" && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">Rules Engine</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-xs text-[var(--text-secondary)]">
                  Min Age
                </label>
                <input
                  className="w-full p-3 rounded-xl border bg-[var(--page-bg)]"
                  value={form.ageMin}
                  onChange={(e) => update("ageMin", e.target.value)}
                />
              </div>

              <div>
                <label className="text-xs text-[var(--text-secondary)]">
                  Max Age
                </label>
                <input
                  className="w-full p-3 rounded-xl border bg-[var(--page-bg)]"
                  value={form.ageMax}
                  onChange={(e) => update("ageMax", e.target.value)}
                />
              </div>

              <div>
                <label className="text-xs text-[var(--text-secondary)]">
                  Max Trip Days
                </label>
                <input
                  className="w-full p-3 rounded-xl border bg-[var(--page-bg)]"
                  value={form.maxTripDays}
                  onChange={(e) => update("maxTripDays", e.target.value)}
                />
              </div>
            </div>

            <div className="p-4 rounded-xl border border-yellow-500/30 bg-yellow-500/10 text-sm">
              ⚠ Rule Engine Tip: Conflicting rules will be auto-detected in future AI engine
            </div>
          </div>
        )}

        {/* COVERAGE MATRIX */}
        {activeTab === "coverage" && (
          <div className="space-y-3">
            <h2 className="text-lg font-semibold">Coverage Matrix</h2>

            {[
              "Medical Emergency",
              "Baggage Loss",
              "Trip Cancellation",
              "Adventure Sports",
              "COVID Coverage",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center justify-between p-3 rounded-xl border hover:bg-black/10 transition"
              >
                <span>{item}</span>

                <input type="checkbox" defaultChecked />
              </div>
            ))}
          </div>
        )}

        {/* PRICING */}
        {activeTab === "pricing" && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">Pricing Engine</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border">
                <p className="text-sm text-[var(--text-secondary)]">
                  Base Premium
                </p>
                <input
                  className="w-full p-3 rounded-xl border bg-[var(--page-bg)] mt-2"
                  value={form.basePremium}
                  onChange={(e) => update("basePremium", e.target.value)}
                />
              </div>

              <div className="p-4 rounded-xl border">
                <p className="text-sm text-[var(--text-secondary)]">
                  Dynamic Load Factor
                </p>
                <p className="text-xl font-bold mt-2">1.2x</p>
              </div>
            </div>
          </div>
        )}

        {/* VERSIONING */}
        {activeTab === "version" && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">Version Control</h2>

            <div className="space-y-3 text-sm">
              <div className="p-3 rounded-xl border hover:bg-black/10">
                v1.0 — Initial release
              </div>

              <div className="p-3 rounded-xl border hover:bg-black/10">
                v1.1 — Updated coverage rules
              </div>

              <div className="p-3 rounded-xl border bg-[var(--primary-accent)]/10">
                v1.2 — Current version
              </div>
            </div>
          </div>
        )}
      </div>

      {/* AI FOOTER PANEL */}
      <div className="rounded-2xl border border-dashed border-[var(--border-color)] p-6 hover:border-[var(--primary-accent)] transition">
        <h2 className="text-lg font-semibold text-[var(--text-primary)]">
          AI Product Intelligence
        </h2>

        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          • Auto-generate rules from natural language  
          • Suggest pricing optimization  
          • Detect compliance issues  
          • Recommend product variants
        </p>
      </div>
    </div>
  );
};

export default EditProductPage;