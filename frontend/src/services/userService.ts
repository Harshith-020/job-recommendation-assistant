import api from "../api/axios";

export interface UserUpdateData {
    full_name?: string;
    email?: string;
    password?: string;
}

export const getProfile = async () => {
    const response = await api.get("/users/me");
    return response.data;
};

export const updateProfile = async (data: UserUpdateData) => {
    const response = await api.put("/users/me", data);
    return response.data;
};

export const listUsers = async () => {
    const response = await api.get("/users/");
    return response.data;
};

export const getSystemStats = async () => {
    const response = await api.get("/users/stats");
    return response.data;
};
