import axios from "axios";
import { API_URL } from "../constants/urls";

const API = axios.create({
    baseURL: API_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

API.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error("API Error: ", error);
        return Promise.reject(error);
    }
);

export default API;
