import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { Provider } from "jotai";
import { jotaiStore } from "./atoms/store.ts";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={jotaiStore}>
      <App />
    </Provider>
  </StrictMode>,
);
