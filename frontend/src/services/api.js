import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:8000";

export const predictFraud = async (features) => {
  const response = await axios.post(`${API_URL}/predict`, { features });
  return response.data;
};

export const trainModel = async () => {
  const response = await axios.post(`${API_URL}/train`);
  return response.data;
};

export const getHealth = async () => {
  const response = await axios.get(`${API_URL}/health`);
  return response.data;
};
