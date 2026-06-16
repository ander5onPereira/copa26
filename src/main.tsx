import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "@/styles.css";

import Home from "@/routes/index";
import Teams from "@/routes/teams";
import Results from "@/routes/results";
import Tournament from "@/routes/tournament";
import Country from "@/routes/country.$slug";
import { Layout } from "@/components/Layout";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Layout>
              <Home />
            </Layout>
          }
        />
        <Route
          path="/tournament"
          element={
            <Layout>
              <Tournament />
            </Layout>
          }
        />
        <Route
          path="/results"
          element={
            <Layout>
              <Results />
            </Layout>
          }
        />
        <Route
          path="/teams"
          element={
            <Layout>
              <Teams />
            </Layout>
          }
        />
        <Route
          path="/country/:slug"
          element={
            <Layout>
              <Country />
            </Layout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

const root = createRoot(document.getElementById("root") as HTMLElement);
root.render(<AppRoutes />);
