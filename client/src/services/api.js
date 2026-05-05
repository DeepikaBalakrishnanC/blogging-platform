import axios from "axios";

const API = axios.create({
  baseURL: "https://blogging-platform-ai02.onrender.com/api"
});

// ✅ Attach token to every request
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");

  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }

  return req;
});

export default API;