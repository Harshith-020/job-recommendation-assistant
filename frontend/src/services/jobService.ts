import api from "../api/axios";

export interface JobCreateData {
    title: string;
    company: string;
    location?: string;
    description: string;
    requirements?: string;
    salary?: string;
}

export const getJobs = async () => {
    const response = await api.get("/jobs/");
    return response.data;
};

export const createJob = async (jobData: JobCreateData) => {
    const response = await api.post("/jobs/", jobData);
    return response.data;
};
