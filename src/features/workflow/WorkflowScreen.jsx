import { useState } from "react";

/* ── Lucide icon paths ── */
const WF_ICONS = {
  "file-text":    `<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/>`,
  "credit-card":  `<rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/>`,
  "shield-check": `<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1Z"/><path d="m9 12 2 2 4-4"/>`,
  "arrow-right":  `<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>`,
  "grip":         `<circle cx="9" cy="12" r="1"/><circle cx="9" cy="5" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="19" r="1"/>`,
  "plus":         `<path d="M5 12h14"/><path d="M12 5v14"/>`,
  "save":         `<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"/><path d="M7 3v4a1 1 0 0 0 1 1h7"/>`,
};

/* size and color are dynamic — inline style stays here only */
function WfIcon({ name, size = 18, color = "currentColor" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ flexShrink: 0 }}
      dangerouslySetInnerHTML={{ __html: WF_ICONS[name] || "" }}
    />
  );
}

/* ── Toggle ── */
function WfToggle({ on, onChange }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!on)}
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

/* ── Status badge ── */
function WfBadge({ enabled }) {
  return (
    <span
      className={`inline-flex items-center gap-[5px] text-xs font-semibold px-[9px] py-[3px] rounded-full ${
        enabled ? "text-green-700 bg-[#ECFDF5]" : "text-gray-500 bg-gray-100"
      }`}
    >
      <span
        className={`w-[7px] h-[7px] rounded-full ${
          enabled ? "bg-green-600" : "bg-gray-400"
        }`}
      />
      {enabled ? "Enabled" : "Disabled"}
    </span>
  );
}

/* ── Rule row ── */
function RuleRow({ when, then }) {
  return (
    <div className="px-[14px] py-3 border border-gray-200 rounded-[9px] bg-gray-50">
      <div className="flex items-center gap-2 flex-wrap text-[13px]">
        <span className="font-bold text-gray-400 text-[10.5px] uppercase tracking-[.05em]">
          IF
        </span>
        <span className="font-mono text-xs bg-white border border-gray-200 rounded-md px-2 py-[2px] text-gray-700">
          {when}
        </span>
        <WfIcon name="arrow-right" size={14} color="#D1D5DB" />
        <span className="text-gray-700">{then}</span>
      </div>
    </div>
  );
}

/* ── Main component ── */
export default function WorkflowScreen() {
  const [stages, setStages] = useState([
    { id: "quote",    name: "Quote",           icon: "file-text",    enabled: true,  rules: 2, desc: "Capture risk inputs and price the product." },
    { id: "proposal", name: "Proposal",        icon: "file-text",    enabled: true,  rules: 4, desc: "Collect KYC, nominee and documents." },
    { id: "payment",  name: "Payment",         icon: "credit-card",  enabled: true,  rules: 1, desc: "Process premium via the chosen gateway." },
    { id: "policy",   name: "Policy issuance", icon: "shield-check", enabled: true,  rules: 1, desc: "Generate and deliver the policy document." },
  ]);
  const [selected, setSelected] = useState("quote");
  const [saved, setSaved] = useState(false);

  const toggle = (id) =>
    setStages(stages.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s)));

  const sel = stages.find((s) => s.id === selected);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div>
      {/* ── Page header ── */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1 tracking-[-0.01em]">
            Workflow builder
          </h1>
          <p className="text-sm text-gray-500 m-0">
            Arrange and configure the stages of the customer journey.
          </p>
        </div>

        <button
          onClick={handleSave}
          className={`flex items-center gap-2 py-[9px] px-4 rounded-lg cursor-pointer text-sm font-semibold transition-all whitespace-nowrap border ${
            saved
              ? "bg-[#ECFDF5] border-green-600 text-green-700"
              : "bg-white border-gray-300 text-gray-700"
          }`}
        >
          <WfIcon name="save" size={16} color={saved ? "#15803D" : "#6B7280"} />
          {saved ? "Saved!" : "Save workflow"}
        </button>
      </div>

      {/* ── Flow canvas ── */}
      <div className="bg-[#F3F6FB] border border-gray-200 rounded-xl p-5 mb-5 overflow-x-auto">
        <div className="flex items-stretch min-w-[640px]">
          {stages.map((s, i) => {
            const isSel = selected === s.id;
            return (
              <>
                <button
                  key={s.id}
                  onClick={() => setSelected(s.id)}
                  className="flex-1 min-w-[170px] text-left cursor-pointer bg-white rounded-xl p-[18px] transition-all"
                  style={{
                    border: `1.5px solid ${isSel ? "#009FBE" : "#E5E7EB"}`,
                    opacity: s.enabled ? 1 : 0.55,
                    boxShadow: isSel
                      ? "0 0 0 3px rgba(0,159,190,0.18), 0 1px 4px rgba(0,0,0,.07)"
                      : "0 1px 2px rgba(0,0,0,.05)",
                  }}
                >
                  <div className="flex justify-between items-center mb-3">
                    <span
                      className="w-[34px] h-[34px] rounded-[9px] flex items-center justify-center"
                      style={{
                        background: s.enabled ? "rgba(0,159,190,0.12)" : "#F3F4F6",
                      }}
                    >
                      <WfIcon
                        name={s.icon}
                        size={18}
                        color={s.enabled ? "#009FBE" : "#9CA3AF"}
                      />
                    </span>
                    <span className="text-[11px] font-bold text-gray-400 font-mono">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="font-bold text-gray-900 text-[14.5px] mb-[3px]">
                    {s.name}
                  </div>
                  <div className="text-xs text-gray-500 leading-[1.45]">{s.desc}</div>
                  <div className="mt-2.5">
                    <WfBadge enabled={s.enabled} />
                  </div>
                </button>

                {i < stages.length - 1 && (
                  <div key={`arrow-${i}`} className="flex items-center px-2 text-gray-300">
                    <WfIcon name="arrow-right" size={20} color="#D1D5DB" />
                  </div>
                )}
              </>
            );
          })}
        </div>
      </div>

      {/* ── Bottom grid ── */}
      <div className="grid grid-cols-[1.4fr_1fr] gap-5">

        {/* Stage controls */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          <div className="px-5 py-[14px] border-b border-gray-100 font-bold text-gray-900 text-[14.5px]">
            Stage controls
          </div>

          {stages.map((s, i) => (
            <div
              key={s.id}
              className="flex items-center gap-3 px-5 py-[13px] transition-colors cursor-pointer"
              style={{
                borderTop: i ? "1px solid #F3F4F6" : "none",
                background: selected === s.id ? "rgba(0,159,190,0.04)" : "transparent",
              }}
              onClick={() => setSelected(s.id)}
            >
              <WfIcon name="grip" size={16} color="#D1D5DB" />
              <span className="w-[30px] h-[30px] rounded-[7px] bg-gray-50 border border-gray-200 flex items-center justify-center">
                <WfIcon name={s.icon} size={15} color="#6B7280" />
              </span>
              <div className="flex-1">
                <div className="font-semibold text-gray-900 text-sm">{s.name}</div>
                <div className="text-xs text-gray-400">
                  {s.rules} navigation rule{s.rules !== 1 ? "s" : ""}
                </div>
              </div>
              <WfToggle on={s.enabled} onChange={() => toggle(s.id)} />
            </div>
          ))}
        </div>

        {/* Stage rules panel */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-[22px]">
          <div className="text-[11px] font-semibold tracking-[.06em] uppercase text-gray-400 mb-1.5">
            Stage rules · {sel.name}
          </div>
          <h3 className="text-lg font-bold text-gray-900 mt-0 mb-4">
            Conditional navigation
          </h3>
          <div className="flex flex-col gap-2.5">
            <RuleRow when="Quote premium > ₹50,000" then="Require medical underwriting" />
            <RuleRow when="Applicant age > 60"      then="Skip to agent review" />
            <RuleRow when="Payment fails 3×"        then="Save as abandoned cart" />
          </div>
          <button className="mt-3.5 flex items-center gap-2 bg-transparent border-[1.5px] border-dashed border-gray-300 hover:border-[#009FBE] rounded-[9px] px-[14px] py-2.5 w-full cursor-pointer text-[#009FBE] font-semibold text-[13.5px] justify-center transition-colors">
            <WfIcon name="plus" size={15} color="#009FBE" />
            Add navigation rule
          </button>
        </div>

      </div>
    </div>
  );
}