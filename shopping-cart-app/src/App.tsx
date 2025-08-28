import React from 'react';
import './index.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { FilterProvider } from './context/FilterContext';
import Navbar from './components/Layout/Navbar/Navbar';
import Footer from './components/Layout/Footer/Footer';
import ProductList from './components/Product/ProductList';
import Cart from './components/Cart/Cart';
import AboutUs from './components/Layout/About/About';
import Home from './components/Layout/Home/Home';
import ContactUs from './components/Layout/Contact/Contact';

/**
 * App Component
 *
 * Root component of the Shopping Cart application.
 * 
 * Responsibilities:
 * - Maintains the current active tab state.
 * - Wraps the application in context providers for cart and product filter state.
 * - Manages conditional rendering of main content based on user navigation.
 * - Renders global layout components such as Navbar and Footer.
 */
const App: React.FC = () => {
  /**
   * State to track the currently active tab.
   * Possible values:
   * - 'products' -> Shows the product list
   * - 'home' -> Shows the home page
   * - 'cart' -> Shows the user's shopping cart
   * - 'about' -> Shows the About Us page
   * - 'contact' -> Shows the Contact Us page
   */

  return (
    <Router>
        <FilterProvider>
          <CartProvider>
            <div className="bg-light text-dark">
              {/* Navigation bar at the top of the page */}
              <Navbar />

              {/* Main content area */}
              <main className="container py-5">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/products" element={<ProductList />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/contact" element={<ContactUs />} />
                  <Route path="/about" element={<AboutUs />} />
                </Routes>
              </main>

              {/* Persistent footer at the bottom of the page */}
              <Footer />
            </div>
          </CartProvider>
        </FilterProvider>
    </Router>
  );
};

export default App;
