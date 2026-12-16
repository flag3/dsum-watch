import App from "./app/App.tsx";
import "@primer/primitives/dist/css/functional/themes/light.css";
import "@primer/primitives/dist/css/base/size/size.css";
import "@primer/primitives/dist/css/functional/size/radius.css";
import "./index.css";
import { BaseStyles, ThemeProvider } from "@primer/react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <BaseStyles>
        <App />
      </BaseStyles>
    </ThemeProvider>
  </StrictMode>,
);
