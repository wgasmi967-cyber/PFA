import axios from "axios";

const API_URL = "http://localhost:5000/api";

// 🔐 Auth
export const loginUser = (data) => axios.post(`${API_URL}/auth/login`, data);

// 🍽 Restaurants
export const getRestaurants = () =>
  axios.get(`${API_URL}/restaurants`);

// 📋 Menu
export const getMenu = (restaurantId) =>
  axios.get(`${API_URL}/restaurants/${restaurantId}/menu`);

// 🛒 Orders
export const createOrder = (order) =>
  axios.post(`${API_URL}/orders`, order);

export const getOrderStatus = (id) =>
  axios.get(`${API_URL}/orders/${id}`);

// 🔔 Notifications
export const getNotifications = (userId) =>
  axios.get(`${API_URL}/notifications/${userId}`);
