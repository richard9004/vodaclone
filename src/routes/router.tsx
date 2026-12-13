import { createBrowserRouter } from "react-router"
import { SiteLayout } from "@/layouts/SiteLayout"
import { Broadband } from "@/pages/Broadband"
import { Home } from "@/pages/Home"
import { Mobile } from "@/pages/Mobile"
import { NotFound } from "@/pages/NotFound"
import { Support } from "@/pages/Support"

export const router = createBrowserRouter([
  {
    path: "/",
    element: <SiteLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "mobile", element: <Mobile /> },
      { path: "broadband", element: <Broadband /> },
      { path: "support", element: <Support /> },
      { path: "*", element: <NotFound /> },
    ],
  },
])
