// App.tsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProductsPage from "./pages/products/ProductsPage";
import ProductDetailPage from "./pages/products/ProductDetailPage";

// import { PrivatePage } from "./pages/PrivatePage";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background-light dark:bg-background-dark font-display">
        <Routes>
          <Route path="/" element={<ProductsPage />} />
          {/* <Route path="/ali" element={<PrivatePage />} /> */}
          {/* <Route path="/create" element={<CreateProductPage />} /> */}
          <Route path="/product/:id" element={<ProductDetailPage />} />
        </Routes>
      </div>
    </Router>
  );
}
