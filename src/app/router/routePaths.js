export const ROUTES = {
  DASHBOARD: "/",

  // ================= PRODUCTS =================
  PRODUCTS: "/products",
  CREATE_PRODUCT: "/products/create",
  PRODUCT_DETAILS: "/products/:id",
  EDIT_PRODUCT: "/products/edit/:id",

  // 🔥 NEW: WORKFLOW MAPPING LAYER (IMPORTANT)
  PRODUCT_WORKFLOW: "/products/:id/workflow",
  PRODUCT_WORKFLOW_MAP: "/products/:id/map-workflow",

  // ================= QUOTES =================
  QUOTES: "/quotes",
  CREATE_QUOTE: "/quotes/create",
  QUOTE_DETAILS: "/quotes/:id",
  EDIT_QUOTE: "/quotes/edit/:id",

  // ================= PROPOSALS =================
  PROPOSALS: "/proposals",
  CREATE_PROPOSAL: "/proposals/create",
  PROPOSAL_DETAILS: "/proposals/:id",

  // ================= POLICIES =================
  POLICIES: "/policies",
  CREATE_POLICY: "/policies/create",
  POLICY_DETAILS: "/policies/:id",

  // ================= PAYMENTS =================
  PAYMENTS: "/payments",

  // ================= ADMIN / CONFIG =================
  BULK_UPLOAD: "/bulk-upload",
  USERS: "/users",
  SETTINGS: "/settings",
};