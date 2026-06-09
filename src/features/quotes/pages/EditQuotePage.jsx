import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Breadcrumb from "../../../shared/components/Breadcrumb";
import Button from "../../../shared/components/Button";

const EditQuotePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // mock state (replace with API later)
  const [form, setForm] = useState({
    customer: "Aman Sharma",
    product: "Travel Insurance Basic",
    tripDuration: 10,
    coverage: "Standard",
    premium: 1200,
  });

  const [riskScore, setRiskScore] = useState(72);
  const [changed, setChanged] = useState(false);

  const handleChange = (key, value) => {
    setForm({ ...form, [key]: value });
    setChanged(true);

    // mock recalculation logic
    const newRisk = Math.min(
      100,
      50 + Number(value || 0)
    );

    setRiskScore(newRisk);
  };

  return (
    <div className="space-y-6">

      {/* Breadcrumb */}
      <Breadcrumb />

      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">

        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">
            Edit Quote #{id}
          </h1>

          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Modify quote parameters and trigger re-evaluation engine
          </p>
        </div>

        <div className="flex gap-2">
          <Button onClick={() => alert("Saved!")}>
            Save Changes
          </Button>

          <button
            onClick={() => navigate(`/quotes/${id}`)}
            className="px-4 py-2 text-sm rounded-xl border"
          >
            Cancel
          </button>
        </div>
      </div>

      {/* CHANGE ALERT */}
      {changed && (
        <div className="p-3 rounded-xl bg-yellow-500/10 text-yellow-400 text-sm">
          ⚠ Changes detected — Risk & Premium will be recalculated
        </div>
      )}

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* FORM SECTION */}
        <div className="lg:col-span-2 space-y-4">

          <div className="p-6 rounded-2xl border bg-[var(--card-bg)] space-y-4">

            <h2 className="font-semibold">Quote Configuration</h2>

            <div>
              <label className="text-sm text-[var(--text-secondary)]">
                Customer
              </label>
              <input
                value={form.customer}
                onChange={(e) => handleChange("customer", e.target.value)}
                className="w-full mt-1 p-2 rounded-lg border"
              />
            </div>

            <div>
              <label className="text-sm text-[var(--text-secondary)]">
                Trip Duration (days)
              </label>
              <input
                type="number"
                value={form.tripDuration}
                onChange={(e) => handleChange("tripDuration", e.target.value)}
                className="w-full mt-1 p-2 rounded-lg border"
              />
            </div>

            <div>
              <label className="text-sm text-[var(--text-secondary)]">
                Coverage Type
              </label>
              <select
                value={form.coverage}
                onChange={(e) => handleChange("coverage", e.target.value)}
                className="w-full mt-1 p-2 rounded-lg border"
              >
                <option>Basic</option>
                <option>Standard</option>
                <option>Premium</option>
              </select>
            </div>

          </div>

        </div>

        {/* LIVE ENGINE PANEL */}
        <div className="space-y-4">

          {/* Premium Card */}
          <div className="p-4 rounded-xl border bg-[var(--card-bg)]">
            <h2 className="text-sm text-[var(--text-secondary)]">
              Live Premium
            </h2>
            <h1 className="text-2xl font-bold">
              ₹{form.premium}
            </h1>
          </div>

          {/* Risk Score */}
          <div className="p-4 rounded-xl border bg-[var(--card-bg)]">
            <h2 className="text-sm text-[var(--text-secondary)]">
              Risk Score
            </h2>

            <h1 className="text-xl font-bold text-yellow-400">
              {riskScore}/100
            </h1>

            <div className="h-2 mt-2 bg-black/20 rounded">
              <div
                className="h-2 bg-yellow-400 rounded"
                style={{ width: `${riskScore}%` }}
              />
            </div>
          </div>

          {/* AI Suggestions */}
          <div className="p-4 rounded-xl border border-dashed">
            <h2 className="font-semibold">AI Suggestions</h2>
            <p className="text-sm text-[var(--text-secondary)] mt-2">
              • Increase premium due to high risk duration  
              • Recommend reducing coverage level  
              • Flag customer as medium-risk profile  
            </p>
          </div>

        </div>
      </div>

      {/* ACTION FOOTER */}
      <div className="flex justify-end gap-3 pt-4 border-t">
        <Button onClick={() => alert("Recalculated!")}>
          Recalculate
        </Button>

        <Button onClick={() => alert("Submitted!")}>
          Submit for Review
        </Button>
      </div>

    </div>
  );
};

export default EditQuotePage;