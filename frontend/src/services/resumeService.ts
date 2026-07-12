import api from "../api/axios";

export const uploadResume = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    
    const response = await api.post("/resumes/upload", formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
    return response.data;
};

export const getMyResume = async () => {
    const response = await api.get("/resumes/me");
    return response.data;
};

export const getCandidateResume = async (userId: number) => {
    const response = await api.get(`/resumes/user/${userId}`);
    return response.data;
};
