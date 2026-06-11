export const ROUTES = {
  DASHBOARD: "/",

  // ================= PRODUCTS =================
  PRODUCTS: "/products",
  CREATE_PRODUCT: "/products/create",
  PRODUCT_DETAILS: "/products/:id",
  EDIT_PRODUCT: "/products/edit/:id",

  // ================= WORKFLOW =================
  WORKFLOW: "/workflow", // ⭐ NEW GLOBAL WORKFLOW TAB
  PRODUCT_WORKFLOW_MAP: "/products/:id/map-workflow",
  PRODUCT_WORKFLOW: "/products/:id/workflow",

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

  // ================= ADMIN =================
  PAYMENTS: "/payments",
  BULK_UPLOAD: "/bulk-upload",
  USERS: "/users",
  SETTINGS: "/settings",
};