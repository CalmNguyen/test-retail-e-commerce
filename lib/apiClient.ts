// lib/apiClient.ts
import axios from "axios";

const apiClient = axios.create({
//   baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  baseURL: "http://localhost:5288/",
});

export default apiClient;
