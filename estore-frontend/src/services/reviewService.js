import api from './api';

export const addReview = async (data) => {
  const response = await api.post('/reviews', data);
  return response.data;
};

export const getProductReviews = async (productId) => {
  const response = await api.get(`/reviews/product/${productId}`);
  return response.data;
};