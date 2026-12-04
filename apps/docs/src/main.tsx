import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Toaster, TooltipProvider } from "@vision71/ui";
import "./index.css";
import { App } from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <TooltipProvider>
      <App />
      <Toaster position="bottom-right" richColors />
    </TooltipProvider>
  </StrictMode>
);
