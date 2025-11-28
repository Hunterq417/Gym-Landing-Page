import axios from 'axios';

// Determine API base URL based on environment
let API_BASE_URL;

if (process.env.REACT_APP_API_URL) {
  // Use environment variable if set
  API_BASE_URL = process.env.REACT_APP_API_URL;
} else if (window.location.hostname.includes('netlify')) {
  // For Netlify deployments, default to placeholder
  // IMPORTANT: Set REACT_APP_API_URL in Netlify environment variables to your actual backend
  API_BASE_URL = 'https://your-deployed-backend-url.com/api';
} else {
  // Local development
  API_BASE_URL = 'http://localhost:5000/api';
}

console.log('API Base URL:', API_BASE_URL);

// Create axios instance with default config
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor to add auth token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor for error handling
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            // Redirect to login or refresh the page
        }
        return Promise.reject(error);
    }
);

// Auth API calls
export const authAPI = {
    register: (userData) => api.post('/auth/register', userData),
    login: (credentials) => api.post('/auth/login', credentials),
    getProfile: () => api.get('/auth/profile'),
};

// Contact API calls
export const contactAPI = {
    submitContact: (contactData) => api.post('/contact', contactData),
    getContacts: (page = 1, limit = 10) => api.get(`/contact?page=${page}&limit=${limit}`),
    getContact: (id) => api.get(`/contact/${id}`),
    updateContact: (id, data) => api.put(`/contact/${id}`, data),
    deleteContact: (id) => api.delete(`/contact/${id}`),
};

// Membership API calls
export const membershipAPI = {
    getPlans: () => api.get('/membership/plans'),
    subscribe: (subscriptionData) => api.post('/membership/subscribe', subscriptionData),
    getUserMemberships: (userId) => api.get(`/membership/user/${userId}`),
    getAllMemberships: (page = 1, limit = 10) => api.get(`/membership?page=${page}&limit=${limit}`),
    updateMembershipStatus: (id, statusData) => api.put(`/membership/${id}/status`, statusData),
};

// Health check
export const healthCheck = () => api.get('/health');

export default api;