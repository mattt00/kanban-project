import API from "./client";

export const getProjects = async () => {
  const response = await API.get("/projects");
  return response.data;
};

export const createProjectApi = async (projectData) => {
  const response = await API.post("/projects", projectData);
  return response.data;
};