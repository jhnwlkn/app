import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || "";
const API = `${BACKEND_URL}/api`;

export async function fetchPortfolio() {
  const res = await axios.get(`${API}/portfolio`);
  return res.data;
}

export async function updateHeroApi(hero) {
  const res = await axios.put(`${API}/hero`, hero);
  return res.data;
}

export async function updateAboutApi(about) {
  const res = await axios.put(`${API}/about`, about);
  return res.data;
}

export async function updateSkillsApi(categories) {
  const res = await axios.put(`${API}/skills`, { categories });
  return res.data;
}

export async function fetchProjects() {
  const res = await axios.get(`${API}/projects`);
  return res.data;
}

export async function createProjectApi(project) {
  const res = await axios.post(`${API}/projects`, project);
  return res.data;
}

export async function updateProjectApi(id, project) {
  const res = await axios.put(`${API}/projects/${id}`, project);
  return res.data;
}

export async function deleteProjectApi(id) {
  const res = await axios.delete(`${API}/projects/${id}`);
  return res.data;
}

export async function fetchExperience() {
  const res = await axios.get(`${API}/experience`);
  return res.data;
}

export async function createExperienceApi(exp) {
  const res = await axios.post(`${API}/experience`, exp);
  return res.data;
}

export async function updateExperienceApi(id, exp) {
  const res = await axios.put(`${API}/experience/${id}`, exp);
  return res.data;
}

export async function deleteExperienceApi(id) {
  const res = await axios.delete(`${API}/experience/${id}`);
  return res.data;
}
