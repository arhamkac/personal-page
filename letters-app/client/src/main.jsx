import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LettersPage from "./pages/LettersPage";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/letters" element={<LettersPage />} />
        <Route path="/" element={<LettersPage />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
