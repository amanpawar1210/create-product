
// ================= DASHBOARD =================
import DashboardPage from "./features/dashboard/DashboardPage";

// ================= PRODUCTS =================
import ProductListPage from "./features/products/pages/ProductListPage";
import CreateProductPage from "./features/products/pages/CreateProductPage";
import EditProductPage from "./features/products/pages/EditProductPage";
import ProductDetailsPage from "./features/products/pages/ProductDetailsPage";

// ================= WORKFLOW =================
// import WorkflowScreen from "./features/products/pages/WorkflowScreen";
import ProductWorkflowMappingPage from "./features/products/pages/ProductWorkflowPage";

// ================= QUOTES =================
import QuotesPage from "./features/quotes/pages/QuotesPage";
import CreateQuotePage from "./features/quotes/pages/CreateQuotePage";
import EditQuotePage from "./features/quotes/pages/EditQuotePage";
import QuoteDetailsPage from "./features/quotes/pages/QuoteDetailsPage";

// ================= PROPOSALS =================
import ProposalsPage from "./features/proposals/pages/ProposalsPage";
import CreateProposalPage from "./features/proposals/pages/CreateProposalPage";
import ProposalDetailsPage from "./features/proposals/pages/ProposalDetailsPage";

// ================= POLICIES =================
import PoliciesPage from "./features/policies/pages/PoliciesPage";
import CreatePolicyPage from "./features/policies/pages/CreatePolicyPage";
import PolicyDetailsPage from "./features/policies/pages/PolicyDetailsPage";

// ================= ROUTES =================
import { ROUTES } from "./app/router/routePaths";
import WorkflowScreen from "./features/workflow/WorkflowScreen";

export const appRoutes = [
  // ================= DASHBOARD =================
  { path: ROUTES.DASHBOARD, element: <DashboardPage /> },

  // ================= PRODUCTS =================
  { path: ROUTES.PRODUCTS, element: <ProductListPage /> },
  { path: ROUTES.CREATE_PRODUCT, element: <CreateProductPage /> },
  { path: ROUTES.EDIT_PRODUCT, element: <EditProductPage /> },
  { path: ROUTES.PRODUCT_DETAILS, element: <ProductDetailsPage /> },

  // ================= WORKFLOW (MAIN BUILDER) =================
 {
  path: ROUTES.PRODUCT_WORKFLOW,
  element: <WorkflowScreen />
},

  // ================= WORKFLOW MAPPING (CONFIG LAYER) =================
  {
    path: ROUTES.PRODUCT_WORKFLOW_MAP,
    element: <ProductWorkflowMappingPage />
  },

  // ================= QUOTES =================
  { path: ROUTES.QUOTES, element: <QuotesPage /> },
  { path: ROUTES.CREATE_QUOTE, element: <CreateQuotePage /> },
  { path: ROUTES.EDIT_QUOTE, element: <EditQuotePage /> },
  { path: ROUTES.QUOTE_DETAILS, element: <QuoteDetailsPage /> },

  // ================= PROPOSALS =================
  { path: ROUTES.PROPOSALS, element: <ProposalsPage /> },
  { path: ROUTES.CREATE_PROPOSAL, element: <CreateProposalPage /> },
  { path: ROUTES.PROPOSAL_DETAILS, element: <ProposalDetailsPage /> },

  // ================= POLICIES =================
  { path: ROUTES.POLICIES, element: <PoliciesPage /> },
  { path: ROUTES.CREATE_POLICY, element: <CreatePolicyPage /> },
  { path: ROUTES.POLICY_DETAILS, element: <PolicyDetailsPage /> },
];