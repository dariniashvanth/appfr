import axios from "axios";

// Add /api prefix to match backend routes
const API = axios.create({
  baseURL: "https://mernappbr.onrender.com/",
});

export default API;
