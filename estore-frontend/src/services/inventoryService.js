import api from "./api";

export const getAllInventories = async () => {
  const response = await api.get("/inventories");
  return response.data;
};

export const getInventoryByProductId = async (productId) => {
  const inventories = await getAllInventories();
  return inventories.find((item) => item.product?.id === Number(productId)) || null;
};