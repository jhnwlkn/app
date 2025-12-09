import React, { createContext, useContext, useEffect, useState } from "react";
import {
  defaultHero,
  defaultAbout,
  defaultSkills,
  defaultProjects,
  defaultExperience,
} from "../mock";
import {
  fetchPortfolio,
  updateHeroApi,
  updateAboutApi,
  updateSkillsApi,
  createProjectApi,
  updateProjectApi,
  deleteProjectApi,
  createExperienceApi,
  updateExperienceApi,
  deleteExperienceApi,
} from "../api/portfolioApi";

const PortfolioDataContext = createContext(null);

export function PortfolioDataProvider({ children }) {
  const [hero, setHero] = useState(defaultHero);
  const [about, setAbout] = useState(defaultAbout);
  const [skills, setSkills] = useState(defaultSkills);
  const [projects, setProjects] = useState(defaultProjects);
  const [experience, setExperience] = useState(defaultExperience);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const data = await fetchPortfolio();
        if (!mounted) return;
        setHero(data.hero || defaultHero);
        setAbout(data.about || defaultAbout);
        setSkills(data.skills?.categories || defaultSkills);
        setProjects(data.projects || defaultProjects);
        setExperience(data.experience || defaultExperience);
      } catch (e) {
        console.error("Failed to load portfolio data", e);
        if (mounted) setError("Failed to load data from server.");
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, []);

  // ---- Hero / About / Skills persistence ----
  const saveHero = async () => {
    const payload = {
      name: hero.name,
      title: hero.title,
      tagline: hero.tagline,
      primaryCta: hero.primaryCta,
    };
    const updated = await updateHeroApi(payload);
    setHero(updated);
    return updated;
  };

  const saveAbout = async () => {
    const payload = { content: about.content };
    const updated = await updateAboutApi(payload);
    setAbout(updated);
    return updated;
  };

  const updateSkillsCategory = async (category, items) => {
    const categories = {
      ...(skills || {}),
      [category]: items,
    };
    setSkills(categories);
    const updated = await updateSkillsApi(categories);
    setSkills(updated.categories || categories);
    return updated;
  };

  // ---- Projects CRUD ----
  const addProject = async (project) => {
    const created = await createProjectApi(project);
    setProjects((prev) => [...prev, created]);
    return created;
  };

  const updateProject = async (id, updates) => {
    const existing = projects.find((p) => p.id === id);
    const payload = { ...existing, ...updates };
    const updated = await updateProjectApi(id, payload);
    setProjects((prev) => prev.map((p) => (p.id === id ? updated : p)));
    return updated;
  };

  const deleteProject = async (id) => {
    await deleteProjectApi(id);
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  // ---- Experience CRUD ----
  const addExperience = async (item) => {
    const created = await createExperienceApi(item);
    setExperience((prev) => [...prev, created]);
    return created;
  };

  const updateExperience = async (id, updates) => {
    const existing = experience.find((e) => e.id === id);
    const payload = { ...existing, ...updates };
    const updated = await updateExperienceApi(id, payload);
    setExperience((prev) => prev.map((e) => (e.id === id ? updated : e)));
    return updated;
  };

  const deleteExperience = async (id) => {
    await deleteExperienceApi(id);
    setExperience((prev) => prev.filter((e) => e.id !== id));
  };

  const value = {
    hero,
    about,
    skills,
    projects,
    experience,
    loading,
    error,
    setHero,
    setAbout,
    addProject,
    updateProject,
    deleteProject,
    addExperience,
    updateExperience,
    deleteExperience,
    saveHero,
    saveAbout,
    updateSkillsCategory,
  };

  return (
    <PortfolioDataContext.Provider value={value}>
      {children}
    </PortfolioDataContext.Provider>
  );
}

export function usePortfolioData() {
  const ctx = useContext(PortfolioDataContext);
  if (!ctx) {
    throw new Error("usePortfolioData must be used within a PortfolioDataProvider");
  }
  return ctx;
}
