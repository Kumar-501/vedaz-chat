import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000",
});

export const getMessages = async () => {
  const response = await API.get("/messages");
  return response.data;
};

export const sendMessage = async (messageData) => {
  const response = await API.post("/messages", messageData);
  return response.data;
};