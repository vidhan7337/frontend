import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api",
});

// No need to manually add the token to headers if it's stored in cookies.
// Axios will automatically send cookies (including your token) with requests if 'withCredentials' is set to true.
api.defaults.withCredentials = true;

export default api;
