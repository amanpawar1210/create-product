import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ROUTES } from "../../../app/router/routePaths";
import Breadcrumb from "../../../shared/components/Breadcrumb";

const WORKFLOWS = [
  { id: "travel_v1", name: "Travel Flow v1" },
  { id: "health_v1", name: "Health Flow v1" },
];

const ADDONS = {
  travel_v1: ["medical", "baggage", "cancellation", "adventure"],
  health_v1: ["hospital_cash", "critical_illness", "opd"],
};

const ProductWorkflowMappingPage = () => {
  const { productId } = useParams();
  const navigate = useNavigate();

  const [workflowId, setWorkflowId] = useState("");
  const [coverage, setCoverage] = useState({});

  const toggle = (key) => {
    setCoverage((p) => ({ ...p, [key]: !p[key] }));
  };

  const handleSave = () => {
    const mapping = {
      productId,
      workflowId,
      coverage,
    };

    console.log("MAPPING SAVED:", mapping);

    navigate(ROUTES.PRODUCTS);
  };

  return (
    <div className="space-y-6">

      <Breadcrumb />

      <h1 className="text-2xl font-bold">
        Map Workflow to Product
      </h1>

      {/* WORKFLOW SELECT */}
      <div className="grid gap-3">
        {WORKFLOWS.map((w) => (
          <div
            key={w.id}
            onClick={() => setWorkflowId(w.id)}
            className={`p-4 border rounded-xl cursor-pointer ${
              workflowId === w.id ? "border-green-500 bg-green-50" : ""
            }`}
          >
            {w.name}
          </div>
        ))}
      </div>

      {/* COVERAGE (DYNAMIC BASED ON WORKFLOW) */}
      {workflowId && (
        <div className="mt-6">
          <h2 className="font-semibold mb-3">Coverage / Add-ons</h2>

          {ADDONS[workflowId].map((a) => (
            <label
              key={a}
              className="flex justify-between p-3 border rounded-lg mb-2"
            >
              <span className="capitalize">{a}</span>
              <input
                type="checkbox"
                checked={coverage[a] || false}
                onChange={() => toggle(a)}
              />
            </label>
          ))}
        </div>
      )}

      {/* SAVE */}
      <button
        onClick={handleSave}
        className="mt-6 px-5 py-2 bg-green-600 text-white rounded-xl"
      >
        Save Mapping
      </button>
    </div>
  );
};

export default ProductWorkflowMappingPage;