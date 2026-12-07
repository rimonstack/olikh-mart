
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import Categories from "./components/Categories";
import Product from "./components/Product";
import TopSelling from "./components/TopSelling";
import Footer from "./components/Footer";

import About from "./pages/About";
import Contact from "./pages/Contact";
import FAQ from "./pages/FAQ";
import ShippingPolicy from "./pages/ShippingPolicy";
import ReturnPolicy from "./pages/ReturnPolicy";
import ProductDetails from "./pages/ProductDetails";

import ScrollToTop from "./ScrollToTop";
import { CartProvider } from "./CartContext";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";

function Home() {
  return (
    <>
      <Banner />
      <Categories />
      <TopSelling />
      <Product />
    </>
  );
}

function Shop() {
  return (
    <>
      <TopSelling />
      <Product />
    </>
  );
}

function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-white">
        <ScrollToTop />

        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/about" element={<About />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/shipping-policy" element={<ShippingPolicy />} />
          <Route path="/return-policy" element={<ReturnPolicy />} />
        </Routes>

        <Footer />
      </div>
    </CartProvider>
  );
}

export default App;
