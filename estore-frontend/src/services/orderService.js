import api from './api';

export const createOrder = async (cartId) => {
  const response = await api.post(`/orders/create/${cartId}`);
  return response.data;
};

export const getOrdersByUser = async (userId) => {
  const response = await api.get(`/orders/user/${userId}`);
  return response.data;
};

export const getOrderItems = async (orderId) => {
  const response = await api.get(`/orders/${orderId}/items`);
  return response.data;
};