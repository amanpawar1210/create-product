import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../app/router/routePaths";
import Breadcrumb from "../../../shared/components/Breadcrumb";

const ProductListPage = () => {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const products = [
    { id: "P001", name: "Travel Insurance Basic", status: "Active", type: "Travel", updated: "2 days ago" },
    { id: "P002", name: "Student Guard Plus", status: "Draft", type: "Education", updated: "5 days ago" },
    { id: "P003", name: "Health Secure Pro", status: "Active", type: "Health", updated: "1 day ago" },
    { id: "P004", name: "Corporate Shield", status: "Inactive", type: "Business", updated: "10 days ago" },
  ];

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === "ALL" ? true : p.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [search, statusFilter]);

  const stats = [
    { label: "Total Products", value: products.length },
    { label: "Active", value: products.filter(p => p.status === "Active").length },
    { label: "Draft", value: products.filter(p => p.status === "Draft").length },
    { label: "Inactive", value: products.filter(p => p.status === "Inactive").length },
  ];

  return (
    <div className="space-y-6">

      <Breadcrumb />

      {/* HEADER */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">
            Product Configuration Engine
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Manage insurance products, rules, and workflow mapping
          </p>
        </div>

        <button
          onClick={() => navigate(ROUTES.CREATE_PRODUCT)}
          className="rounded-xl bg-[var(--primary-accent)] px-4 py-2 text-white text-sm hover:scale-[1.03] transition"
        >
          + Create Product
        </button>
      </div>

      {/* KPI SECTION */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border bg-[var(--card-bg)] p-4 hover:shadow-md transition"
          >
            <p className="text-xs text-[var(--text-secondary)]">{s.label}</p>
            <h2 className="text-xl font-bold text-[var(--text-primary)] mt-1">
              {s.value}
            </h2>
          </div>
        ))}
      </div>

      {/* FILTER */}
      <div className="flex flex-col md:flex-row gap-3">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          className="w-full rounded-xl border bg-[var(--card-bg)] px-4 py-2 text-sm outline-none"
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border bg-[var(--card-bg)] px-3 py-2 text-sm"
        >
          <option value="ALL">All Status</option>
          <option value="Active">Active</option>
          <option value="Draft">Draft</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      {/* TABLE */}
      <div className="rounded-2xl border bg-[var(--card-bg)] overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-[var(--page-bg)] text-left">
            <tr>
              <th className="p-4">Product</th>
              <th className="p-4">Type</th>
              <th className="p-4">Status</th>
              <th className="p-4">Updated</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} className="border-t hover:bg-black/5 transition">

                {/* PRODUCT */}
                <td className="p-4">
                  <p className="font-medium">{p.name}</p>
                  <p className="text-xs text-gray-500">{p.id}</p>
                </td>

                <td className="p-4">{p.type}</td>

                <td className="p-4">
                  <span className={`px-3 py-1 text-xs rounded-full ${
                    p.status === "Active"
                      ? "bg-green-500/15 text-green-400"
                      : p.status === "Draft"
                      ? "bg-yellow-500/15 text-yellow-400"
                      : "bg-red-500/15 text-red-400"
                  }`}>
                    {p.status}
                  </span>
                </td>

                <td className="p-4 text-gray-500">{p.updated}</td>

                {/* ACTIONS */}
                <td className="p-4 text-right space-x-2">

                  {/* VIEW */}
                  <button
                    onClick={() => navigate(ROUTES.PRODUCT_DETAILS.replace(":id", p.id))}
                    className="text-xs px-3 py-1 rounded-lg border hover:bg-[var(--page-bg)] transition"
                  >
                    View
                  </button>

                  {/* EDIT */}
                  <button
                    onClick={() => navigate(ROUTES.EDIT_PRODUCT.replace(":id", p.id))}
                    className="text-xs px-3 py-1 rounded-lg bg-[var(--primary-accent)] text-white"
                  >
                    Edit
                  </button>

                  {/* ⭐ WORKFLOW MAPPING (NEW ARCHITECTURE) */}
                  <button
                    onClick={() =>
                      navigate(ROUTES.PRODUCT_WORKFLOW_MAP.replace(":id", p.id))
                    }
                    className="text-xs px-3 py-1 rounded-lg bg-indigo-600 text-white hover:opacity-90 transition"
                  >
                    Map Workflow
                  </button>

                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* EMPTY STATE */}
        {filtered.length === 0 && (
          <div className="p-10 text-center text-gray-500">
            No products found
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductListPage;