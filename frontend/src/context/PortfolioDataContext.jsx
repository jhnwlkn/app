import React, { createContext, useContext, useEffect, useState } from "react";
import {
  STORAGE_KEYS,
  defaultHero,
  defaultAbout,
  defaultSkills,
  defaultProjects,
  defaultExperience,
  loadFromStorage,
  saveToStorage,
} from "../mock";

const PortfolioDataContext = createContext(null);

export function PortfolioDataProvider({ children }) {
  const [hero, setHero] = useState(defaultHero);
  const [about, setAbout] = useState(defaultAbout);
  const [skills, setSkills] = useState(defaultSkills);
  const [projects, setProjects] = useState(defaultProjects);
  const [experience, setExperience] = useState(defaultExperience);

  // hydrate from localStorage once on mount
  useEffect(() => {
    setHero(loadFromStorage(STORAGE_KEYS.HERO, defaultHero));
    setAbout(loadFromStorage(STORAGE_KEYS.ABOUT, defaultAbout));
    setSkills(loadFromStorage(STORAGE_KEYS.SKILLS, defaultSkills));
    setProjects(loadFromStorage(STORAGE_KEYS.PROJECTS, defaultProjects));
    setExperience(loadFromStorage(STORAGE_KEYS.EXPERIENCE, defaultExperience));
  }, []);

  // sync to localStorage when changes occur
  useEffect(() => {
    saveToStorage(STORAGE_KEYS.HERO, hero);
  }, [hero]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.ABOUT, about);
  }, [about]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.SKILLS, skills);
  }, [skills]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.PROJECTS, projects);
  }, [projects]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.EXPERIENCE, experience);
  }, [experience]);

  // CRUD helpers
  const addProject = (project) => {
    setProjects((prev) => [...prev, { ...project, id: project.id || `p_${Date.now()}` }]);
  };

  const updateProject = (id, updates) => {
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
  };

  const deleteProject = (id) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  const addExperience = (item) => {
    setExperience((prev) => [...prev, { ...item, id: item.id || `e_${Date.now()}` }]);
  };

  const updateExperience = (id, updates) => {
    setExperience((prev) => prev.map((e) => (e.id === id ? { ...e, ...updates } : e)));
  };

  const deleteExperience = (id) => {
    setExperience((prev) => prev.filter((e) => e.id !== id));
  };

  const value = {
    hero,
    about,
    skills,
    projects,
    experience,
    setHero,
    setAbout,
    setSkills,
    addProject,
    updateProject,
    deleteProject,
    addExperience,
    updateExperience,
    deleteExperience,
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
