// API URL changed to use localhost instead of 127.0.0.1 and port changed to 8001
const API_BASE_URL = 'http://localhost:8001/api';

// Helper function for authenticated requests
const authRequest = async (endpoint, options = {}, token) => {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
            ...options.headers
        }
    });
    
    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || `HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
};

// Auth functions
export const register = async (userData) => {
    try {
        console.log('Register API URL:', `${API_BASE_URL}/register`);
        console.log('Register data:', userData);
        
        const response = await fetch(`${API_BASE_URL}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
        });
        
        console.log('Response status:', response.status);
        console.log('Response headers:', [...response.headers.entries()]);
        
        const text = await response.text();
        console.log('Raw response:', text.substring(0, 200));
        
        // Try to parse as JSON
        let data;
        try {
            data = JSON.parse(text);
        } catch (e) {
            console.error('JSON parse error:', e);
            throw new Error(`Server returned HTML instead of JSON: ${text.substring(0, 100)}`);
        }
        
        if (!response.ok) {
            throw new Error(data.message || `HTTP error! status: ${response.status}`);
        }
        
        return data;
    } catch (error) {
        console.error('Register API Error:', error);
        throw error;
    }
};

export const login = async (credentials) => {
    try {
        const response = await fetch(`${API_BASE_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(credentials)
        });
        
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message || `HTTP error! status: ${response.status}`);
        }
        
        return data;
    } catch (error) {
        console.error('Login API Error:', error);
        throw error;
    }
};

export const logout = async (token) => {
    return await authRequest('/logout', { method: 'POST' }, token);
};

export const getProfile = async (token) => {
    return await authRequest('/profile', { method: 'GET' }, token);
};

// Admin functions
export const getUsers = async (token) => {
    return await authRequest('/admin/users', { method: 'GET' }, token);
};

export const createUser = async (userData, token) => {
    return await authRequest('/admin/users', {
        method: 'POST',
        body: JSON.stringify(userData)
    }, token);
};

export const updateUser = async (id, userData, token) => {
    return await authRequest(`/admin/users/${id}`, {
        method: 'PUT',
        body: JSON.stringify(userData)
    }, token);
};

export const deleteUser = async (id, token) => {
    return await authRequest(`/admin/users/${id}`, { method: 'DELETE' }, token);
};

export const getDashboardStats = async (token) => {
    return await authRequest('/admin/stats', { method: 'GET' }, token);
};

// Content management functions
export const getContent = async () => {
    const response = await fetch(`${API_BASE_URL}/content`);
    return await response.json();
};

export const getContentByKey = async (key) => {
    const response = await fetch(`${API_BASE_URL}/content/${key}`);
    return await response.json();
};

export const getPricing = async () => {
    const response = await fetch(`${API_BASE_URL}/pricing`);
    return await response.json();
};

export const updatePricing = async (pricingData, token) => {
    return await authRequest('/pricing', {
        method: 'PUT',
        body: JSON.stringify(pricingData)
    }, token);
};

export const createContent = async (contentData, token) => {
    return await authRequest('/content', {
        method: 'POST',
        body: JSON.stringify(contentData)
    }, token);
};

export const updateContent = async (id, contentData, token) => {
    return await authRequest(`/content/${id}`, {
        method: 'PUT',
        body: JSON.stringify(contentData)
    }, token);
};

export const deleteContent = async (id, token) => {
    return await authRequest(`/content/${id}`, { method: 'DELETE' }, token);
};

// Local storage helpers
export const storeAuth = (token, user, role) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('role', role);
};

export const clearAuth = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('role');
};

export const getAuth = () => {
    return {
        token: localStorage.getItem('token'),
        user: JSON.parse(localStorage.getItem('user') || 'null'),
        role: localStorage.getItem('role')
    };
};

export const isAdmin = () => {
    return localStorage.getItem('role') === 'admin';
};

export const isLoggedIn = () => {
    return !!localStorage.getItem('token');
};