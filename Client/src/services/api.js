import axios from "axios";

const API_URL = "http://localhost:5000/api";

// Create axios instance with baseURL and credentials
export const axiosInstance = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

//  Auth
export const loginUser = (data) => 
  axiosInstance.post(`/auth/login`, data);

export const registerUser = (data) => 
  axiosInstance.post(`/auth/register`, data);

export const logoutUser = () => 
  axiosInstance.post(`/auth/logout`, {});

//  Restaurants
export const getRestaurants = () =>
  axiosInstance.get(`/restaurants`);

//  Menu
export const getMenu = (restaurantId) =>
  axiosInstance.get(`/restaurants/${restaurantId}/menu`);

//  Orders
export const createOrder = (order) =>
  axiosInstance.post(`/orders`, order);

export const getOrderStatus = (id) =>
  axiosInstance.get(`/orders/${id}`);

//  Notifications
export const getNotifications = (userId) =>
  axiosInstance.get(`/notifications/${userId}`);
