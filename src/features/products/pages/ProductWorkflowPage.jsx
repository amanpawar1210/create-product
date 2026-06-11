import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ROUTES } from "../../../app/router/routePaths";
import Breadcrumb from "../../../shared/components/Breadcrumb";

/* ── Data ── */
const WORKFLOWS = [
  {
    id: "travel_v1",
    name: "Travel Flow v1",
    desc: "Quote → Proposal → Payment → Policy for travel insurance.",
  },
  {
    id: "health_v1",
    name: "Health Flow v1",
    desc: "Quote → KYC → Underwriting → Payment → Policy for health.",
  },
];

const ADDONS = {
  travel_v1: [
    { id: "medical",      label: "Medical Cover",     desc: "Emergency medical expenses abroad." },
    { id: "baggage",      label: "Baggage Loss",       desc: "Compensation for lost or delayed baggage." },
    { id: "cancellation", label: "Trip Cancellation",  desc: "Refund for cancelled trips." },
    { id: "adventure",    label: "Adventure Sports",   desc: "Cover for high-risk activities." },
  ],
  health_v1: [
    { id: "hospital_cash",    label: "Hospital Cash",     desc: "Daily cash benefit during hospitalisation." },
    { id: "critical_illness", label: "Critical Illness",  desc: "Lump sum on diagnosis of covered illnesses." },
    { id: "opd",              label: "OPD Cover",         desc: "Outpatient consultation and treatment." },
  ],
};

/* ── Shared UI pieces (same design system as WorkflowScreen) ── */

/* onChange is called without args — parent owns the logic */
function WfToggle({ on, onChange }) {
  return (
    <button
      type="button"
      onClick={onChange}
      className={`relative w-10 h-[22px] rounded-full border-0 cursor-pointer transition-colors duration-[160ms] flex-shrink-0 ${
        on ? "bg-[#009FBE]" : "bg-gray-300"
      }`}
    >
      <span
        className="absolute top-[2px] w-[18px] h-[18px] rounded-full bg-white shadow-sm transition-[left] duration-[160ms]"
        style={{ left: on ? 20 : 2 }}
      />
    </button>
  );
}

function SaveIcon({ color = "currentColor" }) {
  return (
    <svg
      width={16} height={16} viewBox="0 0 24 24"
      fill="none" stroke={color} strokeWidth={1.8}
      strokeLinecap="round" strokeLinejoin="round"
      style={{ flexShrink: 0 }}
    >
      <path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
      <path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" />
      <path d="M7 3v4a1 1 0 0 0 1 1h7" />
    </svg>
  );
}

/* ── Page ── */
const ProductWorkflowMappingPage = () => {
  const { productId } = useParams();
  const navigate = useNavigate();

  const [workflowId, setWorkflowId] = useState("");
  const [coverage, setCoverage] = useState({});
  const [saved, setSaved] = useState(false);

  const toggle = (key) =>
    setCoverage((p) => ({ ...p, [key]: !p[key] }));

  const handleSave = () => {
    console.log("MAPPING SAVED:", { productId, workflowId, coverage });
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      navigate(ROUTES.PRODUCTS);
    }, 1200);
  };

  const addons = workflowId ? ADDONS[workflowId] : [];
  const selectedCount = Object.values(coverage).filter(Boolean).length;

  return (
    <div className="space-y-6">
      <Breadcrumb />

      {/* ── Page header ── */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1 tracking-[-0.01em]">
            Map Workflow to Product
          </h1>
          <p className="text-sm text-gray-500 m-0">
            Select a workflow and configure coverage add-ons for this product.
          </p>
        </div>

        <button
          onClick={handleSave}
          disabled={!workflowId}
          className={`flex items-center gap-2 py-[9px] px-4 rounded-lg text-sm font-semibold transition-all whitespace-nowrap border
            disabled:opacity-40 disabled:cursor-not-allowed ${
            saved
              ? "bg-[#ECFDF5] border-green-600 text-green-700 cursor-default"
              : "bg-white border-gray-300 text-gray-700 cursor-pointer hover:border-gray-400"
          }`}
        >
          <SaveIcon color={saved ? "#15803D" : "#6B7280"} />
          {saved ? "Saved!" : "Save mapping"}
        </button>
      </div>

      {/* ── Two-column grid (mirrors WorkflowScreen bottom grid) ── */}
      <div className="grid grid-cols-[1.4fr_1fr] gap-5">

        {/* Workflow selection */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          <div className="px-5 py-[14px] border-b border-gray-100 font-bold text-gray-900 text-[14.5px]">
            Select workflow
          </div>

          {WORKFLOWS.map((w, i) => {
            const isSel = workflowId === w.id;
            return (
              <div
                key={w.id}
                onClick={() => setWorkflowId(w.id)}
                className="flex items-start gap-3 px-5 py-4 cursor-pointer transition-colors"
                style={{
                  borderTop: i ? "1px solid #F3F4F6" : "none",
                  background: isSel ? "rgba(0,159,190,0.04)" : "transparent",
                }}
              >
                {/* Radio dot */}
                <span
                  className="mt-0.5 w-[18px] h-[18px] rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors"
                  style={{
                    borderColor: isSel ? "#009FBE" : "#D1D5DB",
                    background: isSel ? "#009FBE" : "transparent",
                  }}
                >
                  {isSel && <span className="w-[7px] h-[7px] rounded-full bg-white" />}
                </span>

                <div className="flex-1">
                  <div className="font-semibold text-gray-900 text-sm">{w.name}</div>
                  <div className="text-xs text-gray-400 mt-0.5">{w.desc}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Coverage / Add-ons */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          <div className="px-5 py-[14px] border-b border-gray-100 flex justify-between items-center">
            <span className="font-bold text-gray-900 text-[14.5px]">
              Coverage / Add-ons
            </span>
            {selectedCount > 0 && (
              <span className="inline-flex items-center gap-[5px] text-xs font-semibold px-[9px] py-[3px] rounded-full text-[#009FBE] bg-[#E0F7FB]">
                {selectedCount} selected
              </span>
            )}
          </div>

          {!workflowId ? (
            <div className="px-5 py-10 text-center text-sm text-gray-400">
              Select a workflow first to see available add-ons.
            </div>
          ) : (
            addons.map((a, i) => (
              <div
                key={a.id}
                onClick={() => toggle(a.id)}
                className="flex items-center gap-3 px-5 py-[13px] cursor-pointer transition-colors"
                style={{
                  borderTop: i ? "1px solid #F3F4F6" : "none",
                  background: coverage[a.id] ? "rgba(0,159,190,0.04)" : "transparent",
                }}
              >
                <div className="flex-1">
                  <div className="font-semibold text-gray-900 text-sm">{a.label}</div>
                  <div className="text-xs text-gray-400 mt-0.5">{a.desc}</div>
                </div>
                <WfToggle on={!!coverage[a.id]} onChange={() => toggle(a.id)} />
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};

export default ProductWorkflowMappingPage;