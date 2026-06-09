import DashboardPage from "./features/dashboard/DashboardPage";

// ================= PRODUCT MODULE =================
import CreateProductPage from "./features/products/pages/CreateProductPage";
import EditProductPage from "./features/products/pages/EditProductPage";
import ProductDetailsPage from "./features/products/pages/ProductDetailsPage";
import ProductListPage from "./features/products/pages/ProductListPage";

// ⭐ NEW: WORKFLOW MODULE (IMPORTANT)
import ProductWorkflowMappingPage from "./features/products/pages/ProductWorkflowPage";

// ================= QUOTE MODULE =================
import CreateQuotePage from "./features/quotes/pages/CreateQuotePage";
import EditQuotePage from "./features/quotes/pages/EditQuotePage";
import QuoteDetailsPage from "./features/quotes/pages/QuoteDetailsPage";
import QuotesPage from "./features/quotes/pages/QuotesPage";

// ================= PROPOSAL MODULE =================
import CreateProposalPage from "./features/proposals/pages/CreateProposalPage";
import ProposalsPage from "./features/proposals/pages/ProposalsPage";
import ProposalDetailsPage from "./features/proposals/pages/ProposalDetailsPage";

// ================= POLICY MODULE =================
import CreatePolicyPage from "./features/policies/pages/CreatePolicyPage";
import PoliciesPage from "./features/policies/pages/PoliciesPage";
import PolicyDetailsPage from "./features/policies/pages/PolicyDetailsPage";

import { ROUTES } from "./app/router/routePaths";

export const appRoutes = [
  // ================= DASHBOARD =================
  { path: ROUTES.DASHBOARD, element: <DashboardPage /> },

  // ================= PRODUCT FLOW =================
  { path: ROUTES.PRODUCTS, element: <ProductListPage /> },
  { path: ROUTES.CREATE_PRODUCT, element: <CreateProductPage /> },
  { path: ROUTES.EDIT_PRODUCT, element: <EditProductPage /> },
  { path: ROUTES.PRODUCT_DETAILS, element: <ProductDetailsPage /> },

  // ================= WORKFLOW LAYER (NEW ARCHITECTURE) =================
  {
    path: ROUTES.PRODUCT_WORKFLOW_MAP,
    element: <ProductWorkflowMappingPage />,
  },

  // ================= QUOTE FLOW =================
  { path: ROUTES.QUOTES, element: <QuotesPage /> },
  { path: ROUTES.CREATE_QUOTE, element: <CreateQuotePage /> },
  { path: ROUTES.EDIT_QUOTE, element: <EditQuotePage /> },
  { path: ROUTES.QUOTE_DETAILS, element: <QuoteDetailsPage /> },

  // ================= PROPOSAL FLOW =================
  { path: ROUTES.PROPOSALS, element: <ProposalsPage /> },
  { path: ROUTES.CREATE_PROPOSAL, element: <CreateProposalPage /> },
  { path: ROUTES.PROPOSAL_DETAILS, element: <ProposalDetailsPage /> },

  // ================= POLICY FLOW =================
  { path: ROUTES.POLICIES, element: <PoliciesPage /> },
  { path: ROUTES.CREATE_POLICY, element: <CreatePolicyPage /> },
  { path: ROUTES.POLICY_DETAILS, element: <PolicyDetailsPage /> },
];