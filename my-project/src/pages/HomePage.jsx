import React from 'react';
import { useCart } from '../context/CartContext'; 
import { FaShoppingCart } from 'react-icons/fa'; 
import Header from '../components/Header';

const PRODUCTS = [
  { id: 1, name: 'Classic White T-Shirt', price: 19.99, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=400&fit=crop&crop=entropy', rating: 4.5, category: 'Men' },
  { id: 2, name: 'Slim Fit Jeans', price: 49.99, image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&h=400&fit=crop&crop=entropy', rating: 4.8, category: 'Men' },
  { id: 3, name: 'Denim Jacket', price: 69.99, image: 'https://m.media-amazon.com/images/I/91mkkg7dORL._AC_SL1500_.jpg', rating: 4.7, category: 'Men' },
  { id: 4, name: 'Floral Summer Dress', price: 34.99, image: 'https://www.mytheresa.com/media/1094/1238/100/79/P01009486.jpg', rating: 4.2, category: 'Women' },
  { id: 5, name: 'High-Waist Skirt', price: 29.99, image: 'https://www.mytheresa.com/media/1094/1238/100/83/P01093459.jpg', rating: 4.6, category: 'Women' },
  { id: 6, name: 'Silk Blouse', price: 44.99, image: 'https://www.mytheresa.com/media/2310/2612/100/f0/P01069278.jpg', rating: 4.4, category: 'Women' },
  { id: 7, name: 'Kids Graphic Tee', price: 14.99, image: 'https://www.mynavyexchange.com/products/images/large/14685069_200.jpg', rating: 4.9, category: 'Kids' },
  { id: 8, name: 'Boys Cargo Shorts', price: 24.99, image: 'https://www.mytheresa.com/media/1094/1238/100/09/P00896627.jpg', rating: 4.3, category: 'Kids' },
  { id: 9, name: 'Casual Sneakers', price: 59.99, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=400&fit=crop&crop=entropy', rating: 4.7, category: 'Sale' },
  { id: 10, name: 'Leather Handbag', price: 79.99, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=400&fit=crop&crop=entropy', rating: 4.5, category: 'New Arrivals' },
  { id: 11, name: 'Baseball Cap', price: 19.99, image: 'https://m.media-amazon.com/images/I/716Xfd+hc9L._AC_SX679_.jpg', rating: 4.6, category: 'Accessories' },
  { id: 12, name: 'Summer Sandals', price: 39.99, image: 'https://www.mytheresa.com/media/1094/1238/100/aa/P01008993.jpg', rating: 4.1, category: 'Sale' },
];

function HomePage() {
  const { addItem } = useCart(); 


  const handleAddToCart = (product) => {

    const safePrice = parseFloat(product.price);
    
    const itemToAdd = {
        id: product.id,
        name: product.name,
        price: safePrice, 
        image: product.image, 
    };
    
    addItem(itemToAdd, 1); 
    alert(`${product.name} has been added to your cart!`);
  };

  const handleImageError = (e, fallbackSize) => {
    const width = fallbackSize?.width || 300;
    const height = fallbackSize?.height || 400;
    e.target.src = `https://via.placeholder.com/${width}x${height}?text=Product+Image+Not+Available`;
    e.target.alt = 'Image temporarily unavailable';
    console.warn('Product image failed to load, using fallback:', e.target.src);
  };

  return (
    
    <div className="min-h-screen bg-gray-50">
      <Header/>
      <div className='container mx-auto px-4 sm:px-6 py-8 max-w-7xl'>
        <h1 className="text-4xl font-extrabold mb-8 text-indigo-600 text-left">All Products</h1>
        <p id="all-products" className="text-left text-gray-600 mb-8">Shop our complete inventory of stylish clothing and accessories.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-start" dir="ltr">
          {PRODUCTS.map((product) => (
            <div 
              key={product.id} 
              className="bg-white p-6 rounded-lg shadow-xl hover:shadow-2xl transition duration-300 w-full"
            >
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-48 object-cover rounded-md mb-4"
                onError={(e) => handleImageError(e, { width: 300, height: 400 })}
              />
              <h2 className="text-xl font-bold mb-2 text-left">{product.name}</h2>
              <p className="text-2xl font-semibold text-green-600 mb-4 text-left">${product.price.toFixed(2)}</p> 
              <button
                onClick={() => handleAddToCart(product)}
                className="w-full flex items-center justify-start bg-indigo-600 text-white py-2 rounded-md font-semibold hover:bg-indigo-700 transition duration-150"
              >
                <FaShoppingCart className="mr-2" /> Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default HomePage;