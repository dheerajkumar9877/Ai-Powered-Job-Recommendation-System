import apiRequest from "./api";

export const aiService = {
  getRecommendations: (candidateId) =>
    apiRequest(`/ai/recommendations/${candidateId}`),
  analyzeResume: (formData) =>
    apiRequest("/ai/resume-analysis", {
      method: "POST",
      body: formData,
      headers: {},
    }),
};

export default aiService;
