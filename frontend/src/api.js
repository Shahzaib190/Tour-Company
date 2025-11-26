js
import axios from 'axios';


const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';


export const createBooking = (data) => axios.post(`${API_BASE}/bookings`, data);
export const getBookings = () => axios.get(`${API_BASE}/bookings`);
export const sendContact = (data) => axios.post(`${API_BASE}/contact`, data);