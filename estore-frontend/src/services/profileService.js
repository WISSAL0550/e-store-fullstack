import api from "./api";

export const getProfileByUserId = async (userId) => {
  const response = await api.get(`/profiles/user/${userId}`);
  return response.data;
};

export const createProfile = async (userId, profileData) => {
  const response = await api.post(`/profiles/user/${userId}`, profileData);
  return response.data;
};

export const updateProfile = async (profileId, profileData) => {
  const response = await api.put(`/profiles/${profileId}`, profileData);
  return response.data;
};