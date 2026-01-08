import React from "react";
import { Routes, Route } from "react-router-dom";
import MyNavbar from "./components/MyNavbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ProductList from "./pages/ProductList";
import ProductDetail from "./pages/ProductDetail";
import ProductForm from "./pages/ProductForm";
import UserList from "./pages/UserList";
import UserDetail from "./pages/UserDetail";
import CartList from "./pages/CartList"; // Admin view
import CartDetail from "./pages/CartDetail"; // Admin view
import MyCart from "./pages/MyCart"; // NEW USER CART

function App() {
  return (
    <div className="App">
      <MyNavbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Products */}
        <Route path="/products" element={<ProductList />} />
        <Route path="/products/add" element={<ProductForm />} />
        <Route path="/products/edit/:id" element={<ProductForm />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        
        {/* Users */}
        <Route path="/users" element={<UserList />} />
        <Route path="/users/:id" element={<UserDetail />} />
        
        {/* Carts */}
        <Route path="/carts" element={<CartList />} /> {/* Admin View */}
        <Route path="/carts/:id" element={<CartDetail />} />
        
        {/* User Personal Cart */}
        <Route path="/my-cart" element={<MyCart />} />

        <Route path="*" element={<h2 className="text-center mt-5">404 Page Not Found</h2>} />
      </Routes>
    </div>
  );
}

export default App;