import { Route, Routes, useLocation } from "react-router-dom";

import AboutPage from "@/pages/about";
import BlogPage from "@/pages/blog";
import DocsPage from "@/pages/docs";
import IndexPage from "@/pages/index";
import PricingPage from "@/pages/pricing";

function App() {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <div
      className={!isHome ? "flex justify-center items-center min-h-screen" : ""}
    >
      <Routes>
        <Route element={<IndexPage />} path="/" />
        <Route element={<DocsPage />} path="/docs" />
        <Route element={<PricingPage />} path="/pricing" />
        <Route element={<BlogPage />} path="/blog" />
        <Route element={<AboutPage />} path="/about" />
      </Routes>
    </div>
  );
}

export default App;
