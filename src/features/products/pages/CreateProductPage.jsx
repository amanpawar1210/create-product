import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../app/router/routePaths";
import Breadcrumb from "../../../shared/components/Breadcrumb";

/* ── Constants ── */
const STEPS = [
  { id: "basics",   label: "Basics"   },
  { id: "sections", label: "Sections" },
  { id: "quote",    label: "Quote"    },
  { id: "proposal", label: "Proposal" },
  { id: "payment",  label: "Payment"  },
  { id: "review",   label: "Review"   },
];

const FIELD_TYPES = [
  { type: "text",        label: "Text"         },
  { type: "number",      label: "Number"       },
  { type: "dropdown",    label: "Dropdown"     },
  { type: "radio",       label: "Radio"        },
  { type: "checkbox",    label: "Checkbox"     },
  { type: "date",        label: "Date picker"  },
  { type: "multiselect", label: "Multi-select" },
];

/* ── Form atoms ── */
function FLabel({ children, required }) {
  return (
    <label className="block text-[13px] font-semibold text-gray-700 mb-1.5">
      {children}
      {required && <span className="text-red-600 ml-[3px]">*</span>}
    </label>
  );
}
function FInput({ className = "", style, ...props }) {
  return (
    <input
      {...props}
      style={style}
      className={`w-full text-sm px-3 py-[9px] border border-gray-300 rounded-lg outline-none text-gray-900 bg-white
        focus:border-[#009FBE] focus:ring-2 focus:ring-[#009FBE]/20 transition-all ${className}`}
    />
  );
}
function FSelect({ children, ...props }) {
  return (
    <div className="relative">
      <select {...props} className="w-full text-sm px-3 py-[9px] border border-gray-300 rounded-lg outline-none text-gray-900 bg-white appearance-none pr-8">
        {children}
      </select>
      <svg className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth={2}>
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>
  );
}
function FTextarea({ ...props }) {
  return <textarea {...props} className="w-full text-sm px-3 py-[9px] border border-gray-300 rounded-lg outline-none text-gray-900 resize-y min-h-[80px]" />;
}
function FRow({ children }) {
  return <div className="grid grid-cols-2 gap-4">{children}</div>;
}
function FGroup({ label, required, children }) {
  return <div><FLabel required={required}>{label}</FLabel>{children}</div>;
}
function Card({ children, className = "" }) {
  return <div className={`bg-white border border-gray-200 rounded-xl shadow-sm px-6 py-[22px] ${className}`}>{children}</div>;
}

/* ── Toggle ── */
function Toggle({ on, onChange }) {
  return (
    <button type="button" onClick={() => onChange(!on)}
      className={`relative w-10 h-[22px] rounded-full border-0 cursor-pointer transition-colors duration-[160ms] flex-shrink-0 ${on ? "bg-[#009FBE]" : "bg-gray-300"}`}>
      <span className="absolute top-[2px] w-[18px] h-[18px] rounded-full bg-white shadow-sm transition-[left] duration-[160ms]" style={{ left: on ? 20 : 2 }} />
    </button>
  );
}

/* ── Stepper ── */
function Stepper({ current, onJump }) {
  return (
    <div className="flex items-center px-1">
      {STEPS.map((s, i) => {
        const done = i < current, cur = i === current;
        return (
          <>
            <button key={s.id} onClick={() => onJump(i)} className="flex items-center gap-2 bg-transparent border-none cursor-pointer p-0 flex-shrink-0">
              <span
                className={`w-[26px] h-[26px] rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 transition-all ${done || cur ? "bg-[#009FBE] text-white" : "bg-gray-200 text-gray-400"}`}
                style={{ boxShadow: cur ? "0 0 0 4px rgba(0,159,190,0.22)" : "none" }}
              >
                {done ? "✓" : i + 1}
              </span>
              <span className={`text-[13px] font-semibold whitespace-nowrap ${done || cur ? "text-gray-900" : "text-gray-400"}`}>{s.label}</span>
            </button>
            {i < STEPS.length - 1 && (
              <div key={`ln-${i}`} className={`flex-1 h-0.5 mx-2.5 min-w-3 transition-colors ${done ? "bg-[#009FBE]" : "bg-gray-200"}`} />
            )}
          </>
        );
      })}
    </div>
  );
}

/* ── Step 1: Basics ── */
function BasicsStep({ data, setData }) {
  const set = (k, v) => setData({ ...data, [k]: v });
  return (
    <Card>
      <h3 className="text-[17px] font-bold text-gray-900 mb-1">Product basics</h3>
      <p className="text-[13.5px] text-gray-500 mb-[18px]">Identify the product and set its lifecycle window.</p>
      <div className="flex flex-col gap-4">
        <FRow>
          <FGroup label="Product name" required>
            <FInput placeholder="e.g. Term Life — Standard" value={data.name || ""} onChange={e => set("name", e.target.value)} />
          </FGroup>
          <FGroup label="Product code" required>
            <FInput placeholder="term-life-std" value={data.code || ""} onChange={e => set("code", e.target.value)} style={{ fontFamily: "monospace" }} />
          </FGroup>
        </FRow>
        <FGroup label="Description">
          <FTextarea placeholder="Describe what this product covers and who it's for…" value={data.desc || ""} onChange={e => set("desc", e.target.value)} />
        </FGroup>
        <div className="grid grid-cols-2 gap-4">
          <FGroup label="Category" required>
            <FSelect value={data.category || ""} onChange={e => set("category", e.target.value)}>
              <option value="">Select category</option>
              {["Life", "Health", "Motor", "Travel", "Property"].map(c => <option key={c}>{c}</option>)}
            </FSelect>
          </FGroup>
          <FGroup label="Priority">
            <FSelect value={data.priority || "medium"} onChange={e => set("priority", e.target.value)}>
              {["high", "medium", "low"].map(p => <option key={p} value={p}>{p[0].toUpperCase() + p.slice(1)}</option>)}
            </FSelect>
          </FGroup>
          <FGroup label="Effective date"><FInput type="date" value={data.effectiveDate || ""} onChange={e => set("effectiveDate", e.target.value)} /></FGroup>
          <FGroup label="Expiry date"><FInput type="date" value={data.expiryDate || ""} onChange={e => set("expiryDate", e.target.value)} /></FGroup>
        </div>
        <div className="flex items-center justify-between px-4 py-[13px] bg-gray-50 rounded-[10px] border border-gray-200">
          <div>
            <div className="font-semibold text-gray-900 text-sm">Product status</div>
            <div className="text-[12.5px] text-gray-500">New products start as a draft.</div>
          </div>
          <Toggle on={data.status === "active"} onChange={v => set("status", v ? "active" : "draft")} />
        </div>
      </div>
    </Card>
  );
}

/* ── Step 2: Sections (product-level) ── */
function SectionsStep({ sections, setSections }) {
  const [open, setOpen] = useState(sections[0]?.id || null);
  const add = () => {
    const ns = { id: "s" + Date.now(), name: "New section", priority: sections.length + 1, status: true, desc: "", mandatory: false };
    setSections([...sections, ns]); setOpen(ns.id);
  };
  const upd = (id, patch) => setSections(sections.map(s => s.id === id ? { ...s, ...patch } : s));
  const del = id => setSections(sections.filter(s => s.id !== id));
  return (
    <div>
      <div className="flex justify-between items-end mb-4">
        <div>
          <h3 className="text-[17px] font-bold text-gray-900 mb-1">Section configuration</h3>
          <p className="text-[13.5px] text-gray-500">Group fields into ordered, validated sections.</p>
        </div>
        <button onClick={add} className="px-[14px] py-2 bg-white border border-gray-300 rounded-lg cursor-pointer text-[13.5px] font-semibold text-gray-700 whitespace-nowrap hover:border-gray-400 transition-colors">
          + Add section
        </button>
      </div>
      <div className="flex flex-col gap-3">
        {sections.map((s, i) => {
          const isOpen = open === s.id;
          return (
            <div key={s.id} className="bg-white border border-gray-200 rounded-xl overflow-hidden">
              <div className="flex items-center gap-3 px-[18px] py-[14px] cursor-pointer" onClick={() => setOpen(isOpen ? null : s.id)}>
                <span className="w-[26px] h-[26px] rounded-[7px] flex items-center justify-center font-bold text-[12.5px] flex-shrink-0 text-[#009FBE]" style={{ background: "rgba(0,159,190,0.12)" }}>
                  {s.priority}
                </span>
                <div className="flex-1">
                  <div className="font-semibold text-gray-900 text-sm">{s.name}</div>
                  <div className="text-[12.5px] text-gray-400">{s.desc || "No description"}</div>
                </div>
                {s.mandatory && <span className="text-[11.5px] font-semibold px-2 py-[2px] rounded-full text-[#009FBE]" style={{ background: "rgba(0,159,190,0.12)" }}>Mandatory</span>}
                <span className={`text-[11.5px] font-semibold px-2 py-[2px] rounded-full ${s.status ? "bg-[#ECFDF5] text-green-700" : "bg-gray-100 text-gray-500"}`}>{s.status ? "Active" : "Inactive"}</span>
                <button onClick={e => { e.stopPropagation(); del(s.id); }} className="bg-transparent border-none cursor-pointer text-gray-400 px-1.5 hover:text-gray-600">✕</button>
                <span className="text-gray-400 text-xs">{isOpen ? "▲" : "▼"}</span>
              </div>
              {isOpen && (
                <div className="border-t border-gray-100 px-5 py-[18px] bg-gray-50">
                  <div className="grid grid-cols-[2fr_1fr] gap-[14px] mb-[14px]">
                    <FGroup label="Section name"><FInput value={s.name} onChange={e => upd(s.id, { name: e.target.value })} /></FGroup>
                    <FGroup label="Priority"><FInput type="number" value={s.priority} onChange={e => upd(s.id, { priority: e.target.value })} /></FGroup>
                    <div className="col-span-full">
                      <FGroup label="Description"><FInput value={s.desc} placeholder="What this section captures" onChange={e => upd(s.id, { desc: e.target.value })} /></FGroup>
                    </div>
                  </div>
                  <div className="flex justify-between items-center px-[14px] py-[10px] bg-white rounded-[9px] border border-gray-200">
                    <span className="font-semibold text-gray-900 text-sm">Mandatory fields</span>
                    <Toggle on={s.mandatory} onChange={v => upd(s.id, { mandatory: v })} />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ── Step 3 & 4: Field Builder ──────────────────────────────────────────────
 * Each stage (Quote / Proposal) owns its OWN independent sections.
 * Left panel  → manage this stage's sections (add / rename / delete)
 * Center      → fields for the active section + field-type chips to add
 * Right panel → settings for the selected field
 * ─────────────────────────────────────────────────────────────────────────── */
function FieldBuilderStep({ stageName, sections, setSections, fieldsBySectionId, setFieldsBySectionId }) {
  const [activeSectionId, setActiveSectionId] = useState(sections[0]?.id || null);
  const [selFieldId, setSelFieldId]           = useState(null);
  const [renamingId, setRenamingId]           = useState(null); // which section is being renamed

  /* Sync field map when sections are added / removed */
  useEffect(() => {
    setFieldsBySectionId(prev => {
      const next = { ...prev };
      sections.forEach(s => { if (!next[s.id]) next[s.id] = []; });
      Object.keys(next).forEach(k => { if (!sections.find(s => s.id === k)) delete next[k]; });
      return next;
    });
  }, [sections]);

  /* Fall back to first section if active one gets deleted */
  useEffect(() => {
    if (sections.length > 0 && !sections.find(s => s.id === activeSectionId)) {
      setActiveSectionId(sections[0].id);
      setSelFieldId(null);
    }
    if (sections.length === 0) setActiveSectionId(null);
  }, [sections]);

  /* Section actions */
  const addSection = () => {
    const ns = { id: "sec_" + Date.now(), name: "New section", priority: sections.length + 1 };
    setSections([...sections, ns]);
    setActiveSectionId(ns.id);
    setSelFieldId(null);
    setRenamingId(ns.id); // open rename immediately
  };

  const renameSection = (id, name) => setSections(sections.map(s => s.id === id ? { ...s, name } : s));

  const delSection = (id) => {
    const next = sections.filter(s => s.id !== id);
    setSections(next);
    if (activeSectionId === id) { setActiveSectionId(next[0]?.id || null); setSelFieldId(null); }
  };

  /* Field actions */
  const activeFields = fieldsBySectionId[activeSectionId] || [];
  const selField     = activeFields.find(f => f.id === selFieldId);

  const addField = (type) => {
    const nf = { id: "f_" + Date.now(), label: type + " field", name: type + "_field", type, required: false, placeholder: "" };
    setFieldsBySectionId({ ...fieldsBySectionId, [activeSectionId]: [...activeFields, nf] });
    setSelFieldId(nf.id);
  };

  const updField = (patch) => {
    setFieldsBySectionId({
      ...fieldsBySectionId,
      [activeSectionId]: activeFields.map(f => f.id === selFieldId ? { ...f, ...patch } : f),
    });
  };

  const delField = (id) => {
    const next = activeFields.filter(f => f.id !== id);
    setFieldsBySectionId({ ...fieldsBySectionId, [activeSectionId]: next });
    if (selFieldId === id) setSelFieldId(next[0]?.id || null);
  };

  const totalFields = Object.values(fieldsBySectionId).flat().length;

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden bg-white"
      style={{ display: "grid", gridTemplateColumns: "220px 1fr 270px", minHeight: 560 }}>

      {/* ── Left: Sections sidebar ── */}
      <div className="border-r border-gray-200 bg-gray-50 flex flex-col overflow-hidden">

        {/* Header */}
        <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between flex-shrink-0">
          <div>
            <div className="text-[11px] font-bold tracking-[.06em] uppercase text-gray-400">{stageName} sections</div>
            <div className="text-[11px] text-gray-400 mt-0.5">{sections.length} section{sections.length !== 1 ? "s" : ""} · {totalFields} fields</div>
          </div>
          <button
            onClick={addSection}
            className="w-[26px] h-[26px] rounded-[7px] flex items-center justify-center border border-gray-300 bg-white text-gray-500 cursor-pointer hover:border-[#009FBE] hover:text-[#009FBE] transition-colors text-lg leading-none flex-shrink-0"
            title="Add section"
          >
            +
          </button>
        </div>

        {/* Section list */}
        <div className="overflow-y-auto flex-1">
          {sections.length === 0 ? (
            <div className="px-4 py-8 text-center text-[12.5px] text-gray-400">
              No sections yet.<br />Click + to add one.
            </div>
          ) : (
            sections.map((s, i) => {
              const isActive   = activeSectionId === s.id;
              const isRenaming = renamingId === s.id;
              const fieldCount = (fieldsBySectionId[s.id] || []).length;
              return (
                <div
                  key={s.id}
                  onClick={() => { setActiveSectionId(s.id); setSelFieldId(null); }}
                  className="flex items-center gap-2.5 px-3 py-[11px] cursor-pointer transition-colors group"
                  style={{
                    borderTop: i ? "1px solid #F3F4F6" : "none",
                    background: isActive ? "rgba(0,159,190,0.06)" : "transparent",
                    borderRight: isActive ? "2.5px solid #009FBE" : "2.5px solid transparent",
                  }}
                >
                  <span
                    className="w-[22px] h-[22px] rounded-[6px] flex items-center justify-center font-bold text-[11px] flex-shrink-0 text-[#009FBE]"
                    style={{ background: "rgba(0,159,190,0.12)" }}
                  >
                    {s.priority}
                  </span>

                  <div className="flex-1 min-w-0">
                    {isRenaming ? (
                      <input
                        autoFocus
                        value={s.name}
                        onClick={e => e.stopPropagation()}
                        onChange={e => renameSection(s.id, e.target.value)}
                        onBlur={() => setRenamingId(null)}
                        onKeyDown={e => { if (e.key === "Enter" || e.key === "Escape") setRenamingId(null); }}
                        className="w-full text-[13px] font-semibold text-gray-900 border-b border-[#009FBE] outline-none bg-transparent"
                      />
                    ) : (
                      <div className={`text-[13px] font-semibold truncate ${isActive ? "text-gray-900" : "text-gray-600"}`}>{s.name}</div>
                    )}
                    <div className="text-[11px] text-gray-400 mt-0.5">{fieldCount} field{fieldCount !== 1 ? "s" : ""}</div>
                  </div>

                  {/* Action icons — visible on hover or when active */}
                  <div className={`flex gap-1 flex-shrink-0 ${isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"} transition-opacity`}>
                    <button
                      onClick={e => { e.stopPropagation(); setRenamingId(s.id); setActiveSectionId(s.id); }}
                      className="w-[20px] h-[20px] flex items-center justify-center rounded bg-transparent border-none cursor-pointer text-gray-400 hover:text-[#009FBE] text-[13px]"
                      title="Rename"
                    >
                      ✎
                    </button>
                    <button
                      onClick={e => { e.stopPropagation(); delSection(s.id); }}
                      className="w-[20px] h-[20px] flex items-center justify-center rounded bg-transparent border-none cursor-pointer text-gray-400 hover:text-red-500 text-[13px]"
                      title="Delete"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* ── Center: Canvas ── */}
      <div className="flex flex-col bg-[#F3F6FB] overflow-hidden">

        {/* Active section header + field-type chips */}
        {activeSectionId ? (
          <>
            <div className="px-[18px] pt-4 pb-3 border-b border-gray-200 bg-white flex-shrink-0">
              <div className="flex items-center gap-2 mb-3">
                <span
                  className="w-[22px] h-[22px] rounded-[6px] flex items-center justify-center font-bold text-[11px] text-[#009FBE] flex-shrink-0"
                  style={{ background: "rgba(0,159,190,0.12)" }}
                >
                  {sections.find(s => s.id === activeSectionId)?.priority}
                </span>
                <span className="font-bold text-gray-900 text-sm">{sections.find(s => s.id === activeSectionId)?.name}</span>
                <span className="text-[12.5px] text-gray-400">· {stageName} fields</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {FIELD_TYPES.map(ft => (
                  <button
                    key={ft.type}
                    onClick={() => addField(ft.type)}
                    className="flex items-center gap-1 px-2.5 py-[5px] bg-white border border-gray-200 rounded-md cursor-pointer text-[12px] text-gray-600 font-medium hover:border-[#009FBE] hover:text-[#009FBE] transition-colors whitespace-nowrap"
                  >
                    <span className="text-[#009FBE] font-bold">+</span> {ft.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Field cards */}
            <div className="flex-1 p-[14px] overflow-y-auto">
              <div className="flex flex-col gap-2">
                {activeFields.length === 0 ? (
                  <div className="border-[1.5px] border-dashed border-gray-300 rounded-[9px] p-5 text-center text-gray-400 text-[13px]">
                    No fields yet — click a type above to add one.
                  </div>
                ) : (
                  activeFields.map(f => (
                    <div
                      key={f.id}
                      onClick={() => setSelFieldId(f.id)}
                      className="flex items-center gap-2.5 px-3 py-[11px] bg-white rounded-[9px] cursor-pointer transition-all"
                      style={{
                        border: `1.5px solid ${selFieldId === f.id ? "#009FBE" : "#E5E7EB"}`,
                        boxShadow: selFieldId === f.id ? "0 0 0 3px rgba(0,159,190,0.15)" : "",
                      }}
                    >
                      <span
                        className="w-[28px] h-[28px] rounded-[7px] flex items-center justify-center font-bold text-[11px] flex-shrink-0 text-[#009FBE]"
                        style={{ background: "rgba(0,159,190,0.10)" }}
                      >
                        {f.type.slice(0, 2).toUpperCase()}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-gray-900 text-[13.5px]">
                          {f.label}{f.required && <span className="text-red-600 ml-[3px]">*</span>}
                        </div>
                        <div className="font-mono text-[11px] text-gray-400">
                          {f.name} · {FIELD_TYPES.find(t => t.type === f.type)?.label}
                        </div>
                      </div>
                      <button
                        onClick={e => { e.stopPropagation(); delField(f.id); }}
                        className="bg-transparent border-none cursor-pointer text-gray-400 text-base leading-none hover:text-red-500"
                      >
                        ✕
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-center text-gray-400 text-[13.5px] p-8">
            Add a section on the left to start configuring {stageName} fields.
          </div>
        )}
      </div>

      {/* ── Right: Field settings ── */}
      <div className="border-l border-gray-200 p-4 bg-white overflow-y-auto">
        {selField ? (
          <div className="flex flex-col gap-[13px]">
            <div className="text-[11px] font-bold tracking-[.06em] uppercase text-gray-400">Field settings</div>
            <FGroup label="Label"><FInput value={selField.label} onChange={e => updField({ label: e.target.value })} /></FGroup>
            <FGroup label="Field name"><FInput value={selField.name} style={{ fontFamily: "monospace", fontSize: 13 }} onChange={e => updField({ name: e.target.value })} /></FGroup>
            <FGroup label="Type">
              <FSelect value={selField.type} onChange={e => updField({ type: e.target.value })}>
                {FIELD_TYPES.map(ft => <option key={ft.type} value={ft.type}>{ft.label}</option>)}
              </FSelect>
            </FGroup>
            <FGroup label="Placeholder"><FInput placeholder="Enter placeholder" value={selField.placeholder || ""} onChange={e => updField({ placeholder: e.target.value })} /></FGroup>
            <div className="flex justify-between items-center py-2">
              <div>
                <div className="font-semibold text-gray-900 text-[13.5px]">Required</div>
                <div className="text-xs text-gray-500">Must be filled</div>
              </div>
              <Toggle on={!!selField.required} onChange={v => updField({ required: v })} />
            </div>
            <hr className="border-none border-t border-gray-100" />
            <div className="text-[11px] font-bold tracking-[.06em] uppercase text-gray-400">Validation</div>
            <FGroup label="Min length"><FInput type="number" placeholder="0" /></FGroup>
            <FGroup label="Max length"><FInput type="number" placeholder="∞" /></FGroup>
            <FGroup label="Error message"><FInput placeholder="Please enter a valid value" /></FGroup>
          </div>
        ) : (
          <div className="pt-[60px] text-center text-gray-400 text-[13.5px]">
            Select a field to configure it.
          </div>
        )}
      </div>

    </div>
  );
}

/* ── Step 5: Payment ── */
function PaymentStep() {
  const [gateway, setGateway] = useState("razorpay");
  const [methods, setMethods] = useState({ card: true, upi: true, netbanking: true, wallet: false, emi: false });
  return (
    <div className="flex flex-col gap-4">
      <Card>
        <h3 className="text-[17px] font-bold text-gray-900 mb-1">Payment gateway</h3>
        <p className="text-[13.5px] text-gray-500 mb-[18px]">Choose the gateway and payment methods.</p>
        <div className="grid grid-cols-3 gap-3 mb-5">
          {[["razorpay", "Razorpay"], ["stripe", "Stripe"], ["payu", "PayU"]].map(([id, name]) => (
            <button key={id} onClick={() => setGateway(id)} className="p-[14px] rounded-[10px] cursor-pointer text-left transition-all"
              style={{ border: `1.5px solid ${gateway === id ? "#009FBE" : "#E5E7EB"}`, background: gateway === id ? "rgba(0,159,190,0.07)" : "#fff" }}>
              <div className="font-semibold text-gray-900 text-sm">{name}</div>
              {gateway === id && <div className="text-xs text-[#009FBE] mt-1">✓ Selected</div>}
            </button>
          ))}
        </div>
        <div className="text-[11px] font-bold tracking-[.06em] uppercase text-gray-400 mb-2.5">Payment methods</div>
        <div className="flex flex-col gap-2">
          {[["card", "Credit / Debit card"], ["upi", "UPI"], ["netbanking", "Net banking"], ["wallet", "Wallets"], ["emi", "EMI"]].map(([k, label]) => (
            <div key={k} className="flex justify-between items-center px-[14px] py-[10px] border border-gray-200 rounded-[9px]">
              <span className="text-sm text-gray-700">{label}</span>
              <Toggle on={methods[k]} onChange={v => setMethods({ ...methods, [k]: v })} />
            </div>
          ))}
        </div>
      </Card>
      <div className="grid grid-cols-2 gap-4">
        <Card>
          <h4 className="font-bold text-green-700 mb-3 text-sm">✓ Success page</h4>
          <FGroup label="Heading"><FInput defaultValue="Payment successful" /></FGroup>
          <div className="h-2.5" />
          <FGroup label="Message"><FTextarea defaultValue="Your policy is being issued. You'll receive documents by email shortly." /></FGroup>
        </Card>
        <Card>
          <h4 className="font-bold text-red-600 mb-3 text-sm">✗ Failure page</h4>
          <FGroup label="Heading"><FInput defaultValue="Payment could not be completed" /></FGroup>
          <div className="h-2.5" />
          <FGroup label="Message"><FTextarea defaultValue="No amount was charged. Please try a different payment method." /></FGroup>
        </Card>
      </div>
    </div>
  );
}

/* ── Step 6: Review ── */
function ReviewStep({ basics, productSections, quoteSections, proposalSections, quoteFieldsBySectionId, proposalFieldsBySectionId, onJump, onPublish }) {
  const [validating, setValidating] = useState(false);
  const [valid, setValid]           = useState(false);

  const totalQuote    = Object.values(quoteFieldsBySectionId).flat().length;
  const totalProposal = Object.values(proposalFieldsBySectionId).flat().length;

  const runValidation = () => { setValidating(true); setTimeout(() => { setValidating(false); setValid(true); }, 1200); };

  const summary = [
    { step: 0, label: "Basics",          value: basics.name || "—",                                               ok: !!basics.name            },
    { step: 1, label: "Sections",        value: `${productSections.length} product sections`,                     ok: productSections.length > 0},
    { step: 2, label: "Quote stage",     value: `${quoteSections.length} sections · ${totalQuote} fields`,        ok: totalQuote > 0           },
    { step: 3, label: "Proposal stage",  value: `${proposalSections.length} sections · ${totalProposal} fields`,  ok: totalProposal > 0        },
    { step: 4, label: "Payment",         value: "Razorpay · 3 methods",                                           ok: true                     },
  ];

  return (
    <Card>
      <h3 className="text-[17px] font-bold text-gray-900 mb-1">Review & publish</h3>
      <p className="text-[13.5px] text-gray-500 mb-[18px]">Check the configuration, run validation, then publish.</p>
      <div className="grid grid-cols-2 gap-3 mb-4">
        {summary.map(s => (
          <div key={s.label} className="bg-white border border-gray-200 rounded-[10px] px-4 py-[14px] flex items-center gap-3">
            <span className={`w-[22px] h-[22px] rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0 ${s.ok ? "bg-[#ECFDF5] text-green-600" : "bg-red-50 text-red-600"}`}>
              {s.ok ? "✓" : "!"}
            </span>
            <div className="flex-1">
              <div className="text-[12.5px] text-gray-500">{s.label}</div>
              <div className="font-semibold text-gray-900 text-sm">{s.value}</div>
            </div>
            <button onClick={() => onJump(s.step)} className="bg-transparent border-none cursor-pointer text-[#009FBE] font-semibold text-[13px]">Edit</button>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-[14px] px-[18px] py-4 rounded-[10px] border mb-5 transition-colors"
        style={{ background: valid ? "#ECFDF5" : "#F3F6FB", borderColor: valid ? "#16A34A" : "#E5E7EB" }}>
        <span className="text-[22px]">{validating ? "⏳" : valid ? "✅" : "🔍"}</span>
        <div className="flex-1">
          <div className={`font-bold ${valid ? "text-green-700" : "text-gray-900"}`}>
            {validating ? "Running validation…" : valid ? "All checks passed — ready to publish" : "Run validation before publishing"}
          </div>
          <div className="text-[13.5px] text-gray-500">Validates required fields, rules, and stage completeness.</div>
        </div>
        {!valid && (
          <button onClick={runValidation} className="px-4 py-2 bg-white border border-gray-300 rounded-lg cursor-pointer text-sm font-semibold text-gray-700 whitespace-nowrap hover:border-gray-400 transition-colors">
            {validating ? "Checking…" : "Run validation"}
          </button>
        )}
      </div>
      <button
        onClick={valid ? onPublish : undefined}
        className={`flex items-center gap-2 px-6 py-3 text-white border-none rounded-lg text-[15px] font-semibold transition-colors ${valid ? "bg-[#009FBE] cursor-pointer hover:bg-[#007A94]" : "bg-gray-300 cursor-not-allowed"}`}
      >
        🚀 Publish product
      </button>
    </Card>
  );
}

/* ── Main page ── */
const CreateProductPage = () => {
  const navigate = useNavigate();
  const [step, setStep]             = useState(0);
  const [savedDraft, setSavedDraft] = useState(false);

  const [basics, setBasics] = useState({ name: "", code: "", desc: "", category: "", priority: "medium", status: "draft" });

  /* Step 2 — product-level sections */
  const [productSections, setProductSections] = useState([
    { id: "ps1", name: "Applicant details",  priority: 1, status: true, desc: "Core KYC fields.",  mandatory: true  },
    { id: "ps2", name: "Health declaration", priority: 2, status: true, desc: "Medical history.",  mandatory: false },
  ]);

  /* Step 3 — Quote: own sections + own fields */
  const [quoteSections, setQuoteSections] = useState([
    { id: "qs1", name: "Risk Details",  priority: 1 },
    { id: "qs2", name: "Travel Info",   priority: 2 },
  ]);
  const [quoteFieldsBySectionId, setQuoteFieldsBySectionId] = useState({
    qs1: [
      { id: "qf1", label: "Date of birth",    name: "dob",         type: "date",     required: true,  placeholder: "" },
      { id: "qf2", label: "Gender",           name: "gender",      type: "radio",    required: true,  placeholder: "" },
      { id: "qf3", label: "Sum assured",      name: "sum_assured", type: "dropdown", required: true,  placeholder: "" },
    ],
    qs2: [
      { id: "qf4", label: "Destination",      name: "destination", type: "text",     required: true,  placeholder: "" },
      { id: "qf5", label: "Trip duration",    name: "trip_days",   type: "number",   required: true,  placeholder: "" },
    ],
  });

  /* Step 4 — Proposal: own sections + own fields (completely independent) */
  const [proposalSections, setProposalSections] = useState([
    { id: "prs1", name: "Applicant KYC",   priority: 1 },
    { id: "prs2", name: "Nominee Details", priority: 2 },
    { id: "prs3", name: "Declaration",     priority: 3 },
  ]);
  const [proposalFieldsBySectionId, setProposalFieldsBySectionId] = useState({
    prs1: [
      { id: "pf1", label: "Full name",    name: "full_name",  type: "text", required: true,  placeholder: ""            },
      { id: "pf2", label: "PAN number",   name: "pan_number", type: "text", required: true,  placeholder: "ABCDE1234F"  },
      { id: "pf3", label: "Date of birth",name: "dob",        type: "date", required: true,  placeholder: ""            },
    ],
    prs2: [
      { id: "pf4", label: "Nominee name", name: "nominee_name",         type: "text",   required: true,  placeholder: "" },
      { id: "pf5", label: "Relationship", name: "nominee_relationship", type: "dropdown", required: true, placeholder: "" },
    ],
    prs3: [
      { id: "pf6", label: "I agree to the terms", name: "agree_terms", type: "checkbox", required: true, placeholder: "" },
    ],
  });

  const goNext    = () => setStep(s => Math.min(s + 1, STEPS.length - 1));
  const goBack    = () => setStep(s => Math.max(s - 1, 0));
  const saveDraft = () => { setSavedDraft(true); setTimeout(() => setSavedDraft(false), 2000); };

  const handlePublish = () => {
    console.log("PRODUCT PUBLISHED:", { basics, productSections, quoteSections, quoteFieldsBySectionId, proposalSections, proposalFieldsBySectionId });
    navigate(ROUTES.PRODUCTS);
  };

  return (
    <div className="flex flex-col h-full">

      {/* ── Wizard top bar ── */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex-shrink-0">
        <div className="flex justify-between items-center mb-[14px]">
          <div className="flex items-center gap-3">
            <Breadcrumb />
            <div className="w-px h-5 bg-gray-200" />
            <div>
              <h2 className="text-base font-bold text-gray-900 mb-[2px]">Create new product</h2>
              <div className="text-[12.5px] text-gray-400">Step {step + 1} of {STEPS.length} · {STEPS[step].label}</div>
            </div>
          </div>
          <div className="flex gap-2.5">
            <button onClick={saveDraft}
              className={`px-4 py-2 rounded-lg cursor-pointer text-[13.5px] font-semibold transition-all whitespace-nowrap border ${savedDraft ? "bg-[#ECFDF5] border-green-600 text-green-700" : "bg-white border-gray-300 text-gray-700 hover:border-gray-400"}`}>
              {savedDraft ? "✓ Saved" : "Save draft"}
            </button>
            {step < STEPS.length - 1 && (
              <button onClick={goNext} className="px-[18px] py-2 bg-[#009FBE] text-white border-none rounded-lg cursor-pointer text-[13.5px] font-semibold hover:bg-[#007A94] transition-colors">
                Continue →
              </button>
            )}
          </div>
        </div>
        <Stepper current={step} onJump={setStep} />
      </div>

      {/* ── Step body ── */}
      <div className="flex-1 overflow-y-auto p-6 bg-[#F3F6FB]">
        <div className={`mx-auto ${step === 2 || step === 3 ? "max-w-none" : "max-w-[900px]"}`}>
          {step === 0 && <BasicsStep data={basics} setData={setBasics} />}
          {step === 1 && <SectionsStep sections={productSections} setSections={setProductSections} />}
          {step === 2 && (
            <FieldBuilderStep
              stageName="Quote"
              sections={quoteSections}
              setSections={setQuoteSections}
              fieldsBySectionId={quoteFieldsBySectionId}
              setFieldsBySectionId={setQuoteFieldsBySectionId}
            />
          )}
          {step === 3 && (
            <FieldBuilderStep
              stageName="Proposal"
              sections={proposalSections}
              setSections={setProposalSections}
              fieldsBySectionId={proposalFieldsBySectionId}
              setFieldsBySectionId={setProposalFieldsBySectionId}
            />
          )}
          {step === 4 && <PaymentStep />}
          {step === 5 && (
            <ReviewStep
              basics={basics}
              productSections={productSections}
              quoteSections={quoteSections}
              proposalSections={proposalSections}
              quoteFieldsBySectionId={quoteFieldsBySectionId}
              proposalFieldsBySectionId={proposalFieldsBySectionId}
              onJump={setStep}
              onPublish={handlePublish}
            />
          )}
        </div>
      </div>

      {/* ── Footer nav ── */}
      <div className="bg-white border-t border-gray-200 px-6 py-[13px] flex justify-between flex-shrink-0">
        <button onClick={goBack} disabled={step === 0}
          className="px-[18px] py-2 bg-transparent border border-gray-300 rounded-lg text-[13.5px] font-semibold text-gray-700 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer hover:border-gray-400 transition-colors">
          ← Back
        </button>
        {step < STEPS.length - 1 ? (
          <button onClick={goNext} className="px-5 py-2 bg-[#009FBE] text-white border-none rounded-lg cursor-pointer text-[13.5px] font-semibold hover:bg-[#007A94] transition-colors">
            Continue to {STEPS[step + 1].label} →
          </button>
        ) : (
          <button onClick={handlePublish} className="px-5 py-2 bg-[#009FBE] text-white border-none rounded-lg cursor-pointer text-[13.5px] font-semibold hover:bg-[#007A94] transition-colors">
            🚀 Publish product
          </button>
        )}
      </div>
    </div>
  );
};

export default CreateProductPage;