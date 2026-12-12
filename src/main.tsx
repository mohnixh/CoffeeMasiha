import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";
import "./discovery.css";
import "./shelf.css";
import "./study.css";
import "./study-motion.css";
import "./coffee-discovery.css";
import "./journey.css";
import "./connected-story.css";

const root = document.getElementById("root")!;
const app = <StrictMode><App /></StrictMode>;

if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
