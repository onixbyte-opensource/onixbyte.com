import { StrictMode } from "react"
import { createRoot, hydrateRoot } from "react-dom/client"
import { RouterProvider } from "react-router-dom"
import router from "@/router"
import Providers from "@/providers"
import "@/index.css"

const container = document.getElementById("root")!

const app = (
  <StrictMode>
    <Providers>
      <RouterProvider router={router} />
    </Providers>
  </StrictMode>
)

// Development serves an empty shell; production HTML is prerendered.
if (import.meta.env.DEV) {
  createRoot(container).render(app)
} else {
  hydrateRoot(container, app)
}
