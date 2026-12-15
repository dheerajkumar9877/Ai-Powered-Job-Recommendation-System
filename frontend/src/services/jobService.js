import apiRequest from "./api";

export const jobService = {
  getJobs: () => apiRequest("/jobs"),
  getJobById: (id) => apiRequest(`/jobs/${id}`),
  createJob: (payload) =>
    apiRequest("/jobs", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};

export default jobService;
