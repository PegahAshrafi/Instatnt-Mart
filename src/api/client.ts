import axios from "axios";

export const apiClient = axios.create({
  baseURL: "https://grocery-delivery-server-nu.vercel.app/api",
  headers: {
    "Content-Type": "application/json",
  },
});
