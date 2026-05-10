import api from './api';

export const createCart = async (userId) => {
  const response = await api.post(`/cart/create/${userId}`);
  return response.data;
};

export const getLatestCart = async (userId) => {
  const response = await api.get(`/cart/latest/${userId}`);
  return response.data;
};

export const getCartDetails = async (cartId) => {
  const response = await api.get(`/cart/${cartId}/details`);
  return response.data;
};

export const addToCart = async (cartId, productId, quantity) => {
  const response = await api.post('/cart/add', null, {
    params: { cartId, productId, quantity }
  });
  return response.data;
};

export const updateCartItem = async (cartItemId, quantity) => {
  const response = await api.put(`/cart/item/${cartItemId}`, null, {
    params: { quantity }
  });
  return response.data;
};

export const removeCartItem = async (cartItemId) => {
  const response = await api.delete(`/cart/item/${cartItemId}`);
  return response.data;
};