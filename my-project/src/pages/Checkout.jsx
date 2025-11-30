import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { FaLock, FaMapMarkerAlt, FaCreditCard, FaMoneyBillWave, FaCheckCircle } from 'react-icons/fa';
import axios from 'axios';

const Checkout = () => {
    const { cart, totalItems, clearCart } = useCart(); 
    const navigate = useNavigate();
    
    const [isProcessing, setIsProcessing] = useState(false);
    const [addressError, setAddressError] = useState(''); 
    
    const [addressData, setAddressData] = useState({
        fullName: '',
        streetAddress: '',
        city: '',
        zipCode: '',
    });

    const handleAddressChange = (e) => {
        setAddressData({
            ...addressData,
            [e.target.name]: e.target.value,
        });
        if (addressError) setAddressError('');
    };

    const SHIPPING_COST = 10.00;
    
    const safeCart = cart || []; 
    const totalPrice = safeCart.reduce((sum, item) => {
        const price = parseFloat(item.price) || 0; 
        const quantity = parseInt(item.quantity) || 0;
        return sum + (price * quantity);
    }, 0);
    
    const totalWithShipping = totalPrice + SHIPPING_COST;

    if (totalItems === 0) {
        return (
            <div className="container mx-auto p-8 text-center min-h-screen pt-20">
                <h1 className="text-3xl font-bold text-red-600 mb-4">Cannot Proceed to Checkout</h1>
                <p className="text-xl text-gray-600">Your cart is currently empty. Please add items to continue shopping.</p>
                <button onClick={() => navigate('/')} className="mt-4 bg-indigo-600 text-white p-2 rounded">
                    Go Shopping
                </button>
            </div>
        );
    }

    const handlePlaceOrder = async () => {
        const { fullName, streetAddress, city, zipCode } = addressData;

        if (!fullName || !streetAddress || !city || !zipCode) {
            setAddressError('Please fill in all required shipping address fields.');
            return; 
        }

        const token = localStorage.getItem("token");
        if (!token) {
            alert("You are not logged in! Please login first.");
            console.error("No token found in localStorage.");
            return;
        }

        setAddressError(''); 
        setIsProcessing(true);

        try {
            // تجهيز بيانات الأوردر
            const orderData = {
                items: cart.map(item => ({
                    product: item.id,
                    quantity: item.quantity
                })),
                totalPrice: totalWithShipping
            };

            console.log("Sending order data to backend:", orderData);

            // إرسال الأوردر للـ backend
            const response = await axios.post('http://localhost:5000/api/orders', orderData, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            console.log("Order placed successfully:", response.data);

            // مسح الكارت بعد نجاح الأوردر
            clearCart(); 
            navigate('/order-success');
        } catch (error) {
            console.error('Error placing order:', error.response ? error.response.data : error);
            alert('Failed to place order. Check console for details.');
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="container mx-auto p-8 max-w-6xl min-h-screen pt-12">
            <h1 className="text-4xl font-extrabold mb-8 text-green-600 border-b pb-3 flex items-center gap-3">
                <FaLock /> Secure Checkout
            </h1>
            
            <div className="flex flex-col md:flex-row gap-8">
                
                <div className="md:w-2/3 space-y-8">
                    
                    <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200">
                        <h2 className="text-2xl font-bold mb-4 flex items-center gap-3 text-indigo-600">
                            <FaMapMarkerAlt /> 1. Shipping Address
                        </h2>
                        <form className="space-y-4">
                            <input 
                                type="text" 
                                placeholder="Full Name" 
                                name="fullName"
                                value={addressData.fullName}
                                onChange={handleAddressChange}
                                className="w-full p-3 border rounded-lg focus:ring-indigo-500" 
                                required 
                            />
                            <input 
                                type="text" 
                                placeholder="Street Address" 
                                name="streetAddress"
                                value={addressData.streetAddress}
                                onChange={handleAddressChange}
                                className="w-full p-3 border rounded-lg" 
                                required 
                            />
                            <div className="flex gap-4">
                                <input 
                                    type="text" 
                                    placeholder="City" 
                                    name="city"
                                    value={addressData.city}
                                    onChange={handleAddressChange}
                                    className="w-1/2 p-3 border rounded-lg" 
                                    required 
                                />
                                <input 
                                    type="text" 
                                    placeholder="Zip/Postal Code" 
                                    name="zipCode"
                                    value={addressData.zipCode}
                                    onChange={handleAddressChange}
                                    className="w-1/2 p-3 border rounded-lg" 
                                    required 
                                />
                            </div>
                            
                            {addressError && (
                                <p className="text-red-500 text-sm font-semibold mt-2">{addressError}</p>
                            )}
                        </form>
                    </div>

                    <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200">
                        <h2 className="text-2xl font-bold mb-4 flex items-center gap-3 text-indigo-600">
                            <FaCreditCard /> 2. Payment Method
                        </h2>
                        
                        <div className="p-4 border rounded-lg border-green-500 bg-green-50 flex items-center space-x-3">
                            <FaMoneyBillWave size={24} className="text-green-700" />
                            <span className="font-bold text-lg text-green-800">
                                Cash on Delivery (COD) 
                            </span>
                        </div>
                        
                        <p className="text-sm text-gray-500 mt-2">
                            Please have the total amount ready upon delivery.
                        </p>
                    </div>

                </div>
                
                <div className="md:w-1/3 bg-white p-6 rounded-lg shadow-xl h-fit border-t-4 border-green-500">
                    <h2 className="text-2xl font-bold mb-4 border-b pb-2 text-gray-800">Order Summary</h2>
                    
                    {safeCart && safeCart.length > 0 && (
                        <div className="cart-items-list max-h-40 overflow-y-auto mb-4 border-b pb-2">
                            {safeCart.map((item) => {
                                const price = parseFloat(item.price) || 0; 
                                const quantity = parseInt(item.quantity) || 0;
                                const itemSubtotal = price * quantity;
                                return (
                                    <div key={item.id} className="flex justify-between text-sm py-1">
                                        <span>{item.name} (x{item.quantity})</span>
                                        <span>${itemSubtotal.toFixed(2)}</span>
                                    </div>
                                )
                            })}
                        </div>
                    )}
                    
                    <div className="space-y-2 text-gray-700 mt-4">
                        <div className="flex justify-between">
                            <span>Subtotal</span>
                            <span>${totalPrice.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Shipping</span>
                            <span>${SHIPPING_COST.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-xl font-bold pt-4 border-t border-gray-200">
                            <span>Total Due</span>
                            <span className="text-green-600">${totalWithShipping.toFixed(2)}</span>
                        </div>
                    </div>
                    
                    <button 
                        onClick={handlePlaceOrder}
                        disabled={isProcessing}
                        className="w-full bg-green-600 text-white p-3 rounded-lg font-semibold mt-6 hover:bg-green-700 transition duration-150 flex items-center justify-center gap-2 disabled:bg-gray-400"
                    >
                        {isProcessing ? (
                            <>Processing...</>
                        ) : (
                            <><FaCheckCircle /> Place Order (Pay ${totalWithShipping.toFixed(2)} Cash)</>
                        )}
                    </button>
                    
                    <p className="text-xs text-center text-gray-500 mt-3">
                        By placing your order, you agree to the terms and conditions.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Checkout;