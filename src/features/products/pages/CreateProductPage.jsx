import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../app/router/routePaths";
import Breadcrumb from "../../../shared/components/Breadcrumb";

const steps = ["Basic Info", "Rules Engine", "Review"];

const CreateProductPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);

  const [form, setForm] = useState({
    name: "",
    type: "",
    description: "",
    ageMin: 18,
    ageMax: 60,
    tripDuration: 90,
  });

  const update = (key, value) =>
    setForm((p) => ({ ...p, [key]: value }));

  const productSchema = {
    id: `prod_${Date.now()}`,
    ...form,
    rules: {
      ageMin: form.ageMin,
      ageMax: form.ageMax,
      tripDuration: form.tripDuration,
    },
    createdAt: new Date().toISOString(),
  };

  const handleSave = () => {
    console.log("PRODUCT CREATED:", productSchema);

    // API call later
    navigate(ROUTES.PRODUCTS);
  };

  return (
    <div className="space-y-6">

      <Breadcrumb />

      <div>
        <h1 className="text-2xl font-bold">
          Create Product
        </h1>
        <p className="text-sm text-gray-500">
          Define product → save → map workflow later
        </p>
      </div>

      {/* PROGRESS */}
      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-[#00A3AD]"
          style={{ width: `${((step + 1) / steps.length) * 100}%` }}
        />
      </div>

      {/* STEPS */}
      <div className="grid grid-cols-3 gap-2">
        {steps.map((s, i) => (
          <button
            key={s}
            onClick={() => setStep(i)}
            className={`p-2 text-xs rounded-lg border ${
              i === step
                ? "bg-[#00A3AD] text-white"
                : "bg-white"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* MAIN */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        <div className="lg:col-span-2 space-y-4">

          {/* STEP 1 */}
          {step === 0 && (
            <div className="p-6 border rounded-2xl bg-white space-y-3">
              <h2 className="font-semibold">Basic Info</h2>

              <input
                className="w-full p-3 border rounded-lg"
                placeholder="Product Name"
                onChange={(e) => update("name", e.target.value)}
              />

              <input
                className="w-full p-3 border rounded-lg"
                placeholder="Product Type"
                onChange={(e) => update("type", e.target.value)}
              />

              <textarea
                className="w-full p-3 border rounded-lg"
                placeholder="Description"
                onChange={(e) => update("description", e.target.value)}
              />
            </div>
          )}

          {/* STEP 2 */}
          {step === 1 && (
            <div className="p-6 border rounded-2xl bg-white space-y-3">
              <h2 className="font-semibold">Rules Engine</h2>

              <div className="grid grid-cols-2 gap-3">
                <input
                  type="number"
                  value={form.ageMin}
                  onChange={(e) => update("ageMin", +e.target.value)}
                  className="p-3 border rounded-lg"
                  placeholder="Min Age"
                />

                <input
                  type="number"
                  value={form.ageMax}
                  onChange={(e) => update("ageMax", +e.target.value)}
                  className="p-3 border rounded-lg"
                  placeholder="Max Age"
                />
              </div>

              <input
                type="number"
                value={form.tripDuration}
                onChange={(e) => update("tripDuration", +e.target.value)}
                className="p-3 border rounded-lg w-full"
                placeholder="Trip Duration"
              />
            </div>
          )}

          {/* STEP 3 */}
          {step === 2 && (
            <div className="p-6 border rounded-2xl bg-white">
              <h2 className="font-semibold mb-3">Review</h2>

              <pre className="text-xs bg-gray-100 p-4 rounded-lg overflow-auto">
                {JSON.stringify(productSchema, null, 2)}
              </pre>
            </div>
          )}

          {/* ACTIONS */}
          <div className="flex justify-between">
            <button
              disabled={step === 0}
              onClick={() => setStep(step - 1)}
              className="px-4 py-2 border rounded-lg disabled:opacity-40"
            >
              Back
            </button>

            {step < steps.length - 1 ? (
              <button
                onClick={() => setStep(step + 1)}
                className="px-5 py-2 bg-[#00A3AD] text-white rounded-lg"
              >
                Next →
              </button>
            ) : (
              <button
                onClick={handleSave}
                className="px-5 py-2 bg-green-600 text-white rounded-lg"
              >
                Save Product
              </button>
            )}
          </div>
        </div>

        {/* PREVIEW */}
        <div className="border rounded-2xl p-5 bg-white">
          <h2 className="font-semibold mb-3">Preview</h2>

          <p><b>Name:</b> {form.name || "—"}</p>
          <p><b>Type:</b> {form.type || "—"}</p>
        </div>
      </div>
    </div>
  );
};

export default CreateProductPage;