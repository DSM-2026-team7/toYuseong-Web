import { createBrowserRouter, RouterProvider } from "react-router-dom"
import { DashboardPage } from "../pages/DashboardPage"
import { MerchantReviewPage } from "../pages/MerchantReviewPage"
import { PassManagePage } from "../pages/PassManagePage"
import { SettlementPage } from "../pages/SettlementPage"
import { AppProviders } from "./providers"

const router = createBrowserRouter([
  {
    path: "/",
    element: <DashboardPage />,
  },
  {
    path: "/settlements",
    element: <SettlementPage />,
  },
  {
    path: "/merchants",
    element: <MerchantReviewPage />,
  },
  {
    path: "/passes",
    element: <PassManagePage />,
  },
])

export function App() {
  return (
    <AppProviders>
      <RouterProvider router={router} />
    </AppProviders>
  )
}
