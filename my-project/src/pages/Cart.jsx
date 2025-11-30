import React from 'react';
import { useCart } from '../context/CartContext'; 
import { useNavigate } from 'react-router-dom'; 
import { FaTrashAlt } from 'react-icons/fa'; 

const Cart = () => {
  const { cart, totalItems, removeItem, clearCart, updateItemQuantity } = useCart();
  
  const navigate = useNavigate(); 

  const safeCart = cart || []; 
  const isCartEmpty = safeCart.length === 0;

  const totalPrice = safeCart.reduce((sum, item) => {
      const price = parseFloat(item.price) || 0; 
      const quantity = parseInt(item.quantity) || 0;
      return sum + (price * quantity);
  }, 0);

  const handleIncreaseQuantity = (itemId, currentQuantity) => {
    const newQuantity = currentQuantity + 1;
    updateItemQuantity(itemId, newQuantity);
  };

  const handleDecreaseQuantity = (itemId, currentQuantity) => {
    const newQuantity = currentQuantity - 1;
    if (newQuantity >= 1) { 
      updateItemQuantity(itemId, newQuantity);
    }
  };

  const handleQuantityChange = (itemId, event) => {
    const quantity = parseInt(event.target.value);
    if (quantity > 0) {
      updateItemQuantity(itemId, quantity);
    }
  };

  const handleCheckout = () => {
    if (safeCart.length === 0) {
      alert("Your cart is empty! Please add items before checking out.");
      return;
    }
    navigate('/checkout'); 
  }

  return (
    <div className="container mx-auto p-4 max-w-5xl">
      <h1 className="text-4xl font-extrabold mb-8 text-indigo-600">Your Shopping Cart</h1>
      
       {isCartEmpty ? (
        <div className="text-center p-10 border-2 border-dashed border-gray-300 rounded-lg">
          <p className="text-xl text-gray-500">Your cart is empty. Start shopping now! 🛍️</p>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-8"> 
          
          <div className="lg:w-2/3 w-full max-w-lg space-y-3"> 
            
            {safeCart.map((item) => {
                const itemPrice = parseFloat(item.price) || 0;
                const itemQuantity = parseInt(item.quantity) || 0;
                const subTotal = itemPrice * itemQuantity;

                return (
                  <div key={item.id} className="w-full bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition duration-200 flex flex-col space-y-3">
  
                    <div className="flex items-center space-x-4 border-b border-gray-200 pb-3">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-16 h-16 object-cover rounded-md flex-shrink-0" 
                        onError={(e) => { 
                          e.target.onerror = null; 
                          e.target.src = 'https://via.placeholder.com/64x64?text=Item';
                        }}
                      /> 
                      
                      <div className="flex flex-col flex-grow">
                        <h3 className="text-base font-semibold">{item.name || 'Product Name'}</h3>
                        <p className="text-gray-500 text-sm">${itemPrice.toFixed(2)}</p>
                      </div>
                    </div>

                    <div className="flex justify-between items-center">
                      <label className="text-sm font-medium text-gray-700">Quantity:</label>
                      <div className="flex items-center border border-gray-300 rounded-md">
                        
                        <button
                          onClick={() => handleDecreaseQuantity(item.id, itemQuantity)}
                          className="p-2 text-lg font-semibold text-indigo-600 hover:bg-gray-100 rounded-l-md transition duration-150"
                          disabled={itemQuantity <= 1} 
                        >
                          -
                        </button>

                        <input
                          type="number"
                          min="1"
                          value={String(itemQuantity)}
                          onChange={(e) => handleQuantityChange(item.id, e)}
                          className="w-10 p-2 text-center focus:outline-none" 
                        />
                        
                        <button
                          onClick={() => handleIncreaseQuantity(item.id, itemQuantity)}
                          className="p-2 text-lg font-semibold text-indigo-600 hover:bg-gray-100 rounded-r-md transition duration-150"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-2">
                      <p className="font-bold text-lg text-gray-900">Subtotal: ${subTotal.toFixed(2)}</p>
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="text-red-500 hover:text-red-700 transition duration-150 p-1"
                      >
                        <FaTrashAlt size={20} />
                      </button>
                    </div>
                  </div>
                );
            })}
            
            <button
              onClick={clearCart}
              className="w-full bg-red-100 text-red-600 p-3 rounded-md font-semibold hover:bg-red-200 transition duration-150 mt-4"
            >
              Clear Cart
            </button>
          </div>
          
          <div className="w-full max-w-xs bg-white p-6 rounded-lg shadow-xl sticky top-4 h-fit">
            <h2 className="text-2xl font-bold mb-4 border-b pb-2">Order Summary</h2>
            <div className="space-y-2 text-gray-700">
              <div className="flex justify-between">
                <span>Items ({totalItems})</span> 
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>$10.00</span>
              </div>
              <div className="flex justify-between text-xl font-bold pt-4 border-t border-gray-200">
                <span>Order Total</span>
                <span className="text-green-600">${(totalPrice + 10).toFixed(2)}</span>
              </div>
            </div>
            <button 
              onClick={handleCheckout} 
              className="inline-block bg-green-600 text-white p-3 px-6 rounded-md font-semibold mt-6 text-lg hover:bg-green-700 transition duration-150"
            >
              Proceed to Checkout
            </button>
          </div>
        </div> 
      )} 
    </div> 
  );
}; 

export default Cart;
