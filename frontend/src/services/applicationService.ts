import api from "../api/axios";

export const applyToJob = async (jobId: number) => {
    const response = await api.post("/applications/", { job_id: jobId });
    return response.data;
};

export const getApplications = async () => {
    const response = await api.get("/applications/");
    return response.data;
};
