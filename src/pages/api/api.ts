import axios from "axios";
import secureLocalStorage from "react-secure-storage";

const apiLocal = "https://localhost:7063/api/";

const apiRemota = "";

const apiViaCep = "https://viacep.com.br/ws/";

//criar um endereco da api dentro do axios
export const api = axios.create({
    baseURL: apiLocal
})

export const apiCep = axios.create({
    baseURL: apiViaCep
})

// interceptors:
// É um interceptor do Axios
// Ele intercepta (pega) toda requisição antes de ser enviada
api.interceptors.request.use((config) => {
    const token = secureLocalStorage.getItem("Token");

    if(token){
        config.headers.Authorization = "Bearer " + token;
        // config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

