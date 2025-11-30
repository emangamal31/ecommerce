import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { FaShoppingCart, FaUserCircle, FaHome } from 'react-icons/fa'; 

const Navbar = () => {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();

  return (
    <nav className="bg-indigo-600 p-4 shadow-md sticky top-0 z-10">
      <div className="container mx-auto flex justify-between items-center">
        
        <div className="flex items-center space-x-6">
            <Link to="/" className="text-2xl md:text-3xl font-bold text-gray-800 hover:text-blue-500 transition-colors duration-300 no-underline">
             FashionHub
            </Link>
            
            <Link 
                to="/" 
                className="text-white text-lg hover:text-indigo-200 transition flex items-center space-x-1"
                title="Go to Homepage"
            >
                <FaHome size={18} /> 
                <span>Home</span>
            </Link>
        </div>
        

        <div className="flex items-center space-x-6">
          
          <Link to="/cart" className="text-white relative hover:text-indigo-200 transition">
            <FaShoppingCart size={24} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>

          {user ? (
            <>
              <span className="text-white flex items-center space-x-2">
                <FaUserCircle size={20} />
                <span>Hi, {user.name || user.email.split('@')[0]}</span>
              </span>
              <button 
                onClick={logout}
                className="text-white bg-indigo-700 px-3 py-1 rounded-md hover:bg-indigo-800 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <div className="flex space-x-4">
              <Link to="/login" className="text-white hover:text-indigo-200 transition">Login</Link>
              <Link to="/register" className="text-white bg-indigo-700 px-3 py-1 rounded-md hover:bg-indigo-800 transition">Register</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;