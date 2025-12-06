import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./CartContext";
import Navbar from "./Navbar";
import HomePage from "./HomePage";
import CartPage from "./CartPage";
import CoursePage from "./CoursePage";

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/course/:courseId" element={<CoursePage />} />
          </Routes>
        </div>
      </CartProvider>
    </BrowserRouter>
  );
}
