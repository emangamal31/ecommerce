import React from 'react';
import { BrowserRouter as Router, Routes, Route, BrowserRouter } from 'react-router-dom';
import 'react-toastify/dist/ReactToastify.css'; 

import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import ProtectedRoutes from './components/ProtectedRoutes';

import Navbar from './components/Navbar'; 
import Footer from './components/Footer';

import Register from './pages/Register';
import Login from './pages/Login';
import Cart from './pages/Cart';
import OrderSuccess from'./pages/OrderSuccess';
import HomePage from './pages/HomePage';
import Checkout from './pages/Checkout'; 


function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Navbar /> 
          <div className="App flex flex-col min-h-screen"> 
            <main className="flex-grow"> 
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                
                <Route path="*" element={
                  <div className="pt-20 px-5 flex flex-col items-center justify-center min-h-screen bg-gray-50 text-center">
                    <h1 className="text-5xl font-extrabold text-red-600 mb-4">404</h1>
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">Page Not Found</h2>
                    <p className="text-gray-600">Sorry, we couldn't find the page you were looking for. Head back to <a href="/" className="text-indigo-600 hover:underline font-semibold">Home</a>.</p>
                  </div>
                } />
                <Route element={<ProtectedRoutes />}>
            <Route path="/checkout" element={<Checkout />} /> 
          </Route>
                <Route path="/order-success" element={<OrderSuccess />} /> 
              </Routes>
            </main>
            
           
          </div>
         <Footer />
      </CartProvider>
    </AuthProvider>
  );
}

export default App;