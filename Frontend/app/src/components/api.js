import axios from 'axios';


const api = axios.create({
    baseURL: "http://localhost:8080/api/auth", 
});

async function refreshToken() {
    const refreshToken = sessionStorage.getItem("refreshToken");
    if (!refreshToken) throw new Error("No refresh token found");

    const { data } = await api.post("/refresh", { refreshToken });

    sessionStorage.setItem("token", data.accessToken);
    sessionStorage.setItem("refreshToken", data.refreshToken);
    sessionStorage.setItem(
        "tokenExpiry",
        Date.now() + 3600 * 1000
    );

    return data.accessToken;
}


api.interceptors.request.use(async (config) => {
    const token = sessionStorage.getItem("token");
    const expiry = sessionStorage.getItem("tokenExpiry");

    if (token && expiry && Date.now() > expiry) {
        
        const newToken = await refreshToken();
        config.headers["Authorization"] = `Bearer ${newToken}`;
    } else if (token) {
        config.headers["Authorization"] = `Bearer ${token}`;
    }

    return config;
});

export default api;