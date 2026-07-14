import { createBrowserRouter, RouterProvider } from "react-router-dom"
import { DashboardPage } from "../pages/DashboardPage"
import { AppProviders } from "./providers"

const router = createBrowserRouter([
  {
    path: "/",
    element: <DashboardPage />,
  },
])

export function App() {
  return (
    <AppProviders>
      <RouterProvider router={router} />
    </AppProviders>
  )
}
