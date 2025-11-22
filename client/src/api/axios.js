// src/api/axiosInstance.js (or similar)
import axios from 'axios';

// Create a custom instance with default configuration
const axiosInstance = axios.create({
    // Set the base URL for ALL requests made using this instance
    baseURL: process.env.REACT_APP_API_BASE_URL, 
    
    // Default headers, e.g., to tell the server we accept JSON
    headers: {
        'Content-Type': 'application/json',
    },
    
    // Example: configure a timeout
    timeout: 10000, 
});

export default axiosInstance;