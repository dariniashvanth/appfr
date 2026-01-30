import axios from "axios";

// Add /api prefix to match backend routes
const API = axios.create({
  baseURL: "http://localhost:10000/api",
});

export default API;
