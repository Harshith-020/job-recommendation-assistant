import api from "../api/axios";

export const getRecommendations = async () => {
    const response = await api.get("/recommendations/");
    return response.data;
};

export const recalculateRecommendations = async () => {
    const response = await api.post("/recommendations/recalculate");
    return response.data;
};
