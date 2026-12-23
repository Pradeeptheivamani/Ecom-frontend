import React from 'react';
import { Routes, Route } from 'react-router';
import Header, { Footer } from './Header';
import Home from './Home';     
import Shop from './Shop';
import Category from './Category';
import './App.css';
import AddProduct from './AddProduct';
import Login from './Login';
import Wishlist from './Wishlist';
import Cart from './Cart';
import Register from './Regiser';
function App() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <div style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/Category" element={<Category />} />
          <Route path="/add-Product" element={<AddProduct />} />
          <Route path="/Login" element={<Login />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/Cart" element={<Cart />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
