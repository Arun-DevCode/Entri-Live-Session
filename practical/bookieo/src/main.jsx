import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

// Import
import AppRouter from "./router";
import { Provider } from "react-redux";
import AppStore from "./store";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={AppStore}>
      <AppRouter />
    </Provider>
  </StrictMode>,
);
