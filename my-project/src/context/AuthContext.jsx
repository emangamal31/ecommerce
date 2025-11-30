import React, { createContext, useState, useContext, useEffect } from 'react';
import { loginUser, registerUser } from '../api/api'; 
import { verifyToken } from '../api/api'; 

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true); 
    const [error, setError] = useState(null);

    const loadUserFromToken = async (token) => {
        try {
            const response = await verifyToken(token); 
            setUser(response.data.user);
        } catch (err) {
            localStorage.removeItem('token');
            setUser(null);
        } finally {
            setLoading(false); 
        }
    };


    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            loadUserFromToken(token);
        } else {
            setLoading(false); 
        }
    }, []); 

    const register = async (userData) => {
        setLoading(true);
        setError(null);
        try {
            const response = await registerUser(userData);
            setUser(response.data.user);
            localStorage.setItem('token', response.data.token);
            setLoading(false);
            return true; 
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed.');
            setLoading(false);
            return false; 
        }
    };
    
    const login = async (credentials) => {
        setLoading(true);
        setError(null);
        try {
            const response = await loginUser(credentials);
            setUser(response.data.user);
            localStorage.setItem('token', response.data.token);
            setLoading(false);
            return true; 
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed. Invalid email or password.');
            setLoading(false);
            return false; 
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('token'); 
    };

    const value = {
        user,
        loading,
        error,
        register,
        login,
        logout,
        isAuthenticated: !!user, 
    };

    if (loading) {
        return <div>Loading user session...</div>; 
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};