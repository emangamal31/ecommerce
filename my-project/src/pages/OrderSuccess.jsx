import React, { useEffect } from 'react';
import { FaCheckCircle } from 'react-icons/fa';
import { useCart } from '../context/CartContext';

const OrderSuccess = () => {
    const { clearCart } = useCart(); 

    useEffect(() => {
        clearCart(); 
        
    }, [clearCart]);


    return (
        <div className="container mx-auto p-8 max-w-2xl min-h-screen pt-20 flex flex-col items-center text-center">
            <FaCheckCircle size={80} className="text-green-500 mb-6" />
            
            <h2 className="text-6xl font-extrabold text-gray-800 mb-4">
                Order Placed Successfully!
            </h2>
            
            <p className="text-2xl text-indigo-600 mb-8">
                Your order will reach you soon. Thank you for your purchase!
            </p>

            <div className="bg-white p-6 rounded-lg shadow-xl w-full">
                <p className="text-gray-500">
                    You will receive an email confirmation shortly.
                </p>
                
            </div>
        </div>
    );
};

export default OrderSuccess;