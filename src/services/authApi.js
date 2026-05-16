import axios from 'axios';

const API_URL =
    'http://localhost:3000/auth';

    export const loginApi = (
        email,
        password
    ) => {

        return axios.post(
            `${API_URL}/login`,
            {
                email,
                password
            }
        );
    };

    export const registerApi = (
        nombre,
        email,
        password
    ) => {

        return axios.post(`${API_URL}/register`,
            {
                nombre,
                email,
                password
            }
        );
    };