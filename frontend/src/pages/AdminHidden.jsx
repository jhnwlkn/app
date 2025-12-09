import React, { useMemo, useState } from "react";
import { usePortfolioData } from "../context/PortfolioDataContext";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Badge } from "../components/ui/badge";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "../components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { useToast } from "../hooks/use-toast";
import { LogOut, Plus, Trash2 } from "lucide-react";

const ADMIN_PASSWORD = "datascientist123";

export default function AdminHidden() {
  const {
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
  } = usePortfolioData();

  const { toast } = useToast();
  const [password, setPassword] = useState("");
  const [isAuthed, setIsAuthed] = useState(false);
  const [activeTab, setActiveTab] = useState("projects");
  const [deleteTarget, setDeleteTarget] = useState(null);

  const isPasswordValid = useMemo(() => password === ADMIN_PASSWORD, [password]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (isPasswordValid) {
      setIsAuthed(true);
      setPassword("");
      toast({ title: "Logged in", description: "Admin dashboard unlocked." });
    } else {
      toast({
        title: "Invalid password",
        description: "Please check the admin password and try again.",
      });
    }
  };

  const handleLogout = () => {
    setIsAuthed(false);
    toast({ title: "Logged out" });
  };

  // Simple controlled forms for hero & about
  const handleHeroChange = (field, value) => {
    setHero({ ...hero, [field]: value });
  };

  const handleAboutChange = (value) => {
    setAbout({ content: value });
  };

  const handleSkillsChange = (category, value) => {
    const items = value
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    setSkills({ ...skills, [category]: items });
  };

  const handleProjectSubmit = (e, existing) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const payload = {
      title: formData.get("title") || "",
      description: formData.get("description") || "",
      techStack: (formData.get("techStack") || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      github: formData.get("github") || "",
      thumbnail: formData.get("thumbnail") || "",
    };

    if (existing) {
      updateProject(existing.id, payload);
      toast({ title: "Project updated" });
    } else {
      addProject(payload);
      toast({ title: "Project added" });
      e.target.reset();
    }
  };

  const handleExperienceSubmit = (e, existing) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const bullets = (formData.get("bullets") || "")
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      role: formData.get("role") || "",
      company: formData.get("company") || "",
      period: formData.get("period") || "",
      bullets,
    };

    if (existing) {
      updateExperience(existing.id, payload);
      toast({ title: "Experience updated" });
    } else {
      addExperience(payload);
      toast({ title: "Experience added" });
      e.target.reset();
    }
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    if (deleteTarget.type === "project") {
      deleteProject(deleteTarget.id);
      toast({ title: "Project deleted" });
    } else if (deleteTarget.type === "experience") {
      deleteExperience(deleteTarget.id);
      toast({ title: "Experience deleted" });
    }
    setDeleteTarget(null);
  };

  if (!isAuthed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
        <Card className="w-full max-w-md bg-slate-900/70 border-slate-800 shadow-xl">
          <CardHeader>
            <CardTitle className="text-base font-semibold text-slate-50">
              Admin Login
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={handleLogin}>
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-300">
                  Password
                </label>
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-slate-950/60 border-slate-700 text-slate-100"
                  placeholder="Enter admin password"
                />
                <p className="text-[11px] text-slate-500">
                  Hint: this is a demo dashboard for managing portfolio content.
                </p>
              </div>
              <Button
                type="submit"
                className="w-full bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold"
              >
                Enter dashboard
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex">
      {/* Sidebar */}
      <aside className="hidden md:flex md:flex-col w-60 border-r border-slate-800 bg-slate-950/80 px-4 py-6 gap-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
            Admin
          </p>
          <p className="mt-2 text-sm font-semibold text-slate-50">
            Portfolio CMS
          </p>
        </div>
        <nav className="flex-1 space-y-1 text-sm">
          {[
            ["projects", "Projects"],
            ["experience", "Experience"],
            ["skills", "Skills"],
            ["hero", "Hero"],
            ["about", "About"],
          ].map(([value, label]) => (
            <button
              key={value}
              onClick={() => setActiveTab(value)}
              className={`w-full text-left px-3 py-2 rounded-md text-xs font-medium transition-colors border border-transparent ${
                activeTab === value
                  ? "bg-sky-500/10 border-sky-500/40 text-sky-200"
                  : "hover:bg-slate-900/80 text-slate-300"
              }`}
            >
              {label}
            </button>
          ))}
        </nav>
        <Button
          variant="ghost"
          className="w-full justify-between text-xs text-slate-300 hover:bg-slate-900/80"
          onClick={handleLogout}
        >
          Logout
          <LogOut className="w-4 h-4" />
        </Button>
      </aside>

      {/* Main */}
      <main className="flex-1 px-4 sm:px-6 py-6 max-w-5xl mx-auto w-full">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-lg sm:text-xl font-semibold text-slate-50">
            Admin Dashboard
          </h1>
          <Button
            size="icon"
            variant="outline"
            className="md:hidden border-slate-700 text-slate-300 bg-slate-900/60"
            onClick={handleLogout}
          >
            <LogOut className="w-4 h-4" />
          </Button>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="mb-4 grid grid-cols-2 sm:inline-flex bg-slate-900/80">
            <TabsTrigger value="projects" className="text-xs">
              Projects
            </TabsTrigger>
            <TabsTrigger value="experience" className="text-xs">
              Experience
            </TabsTrigger>
            <TabsTrigger value="skills" className="text-xs hidden sm:inline-flex">
              Skills
            </TabsTrigger>
            <TabsTrigger value="hero" className="text-xs hidden sm:inline-flex">
              Hero
            </TabsTrigger>
            <TabsTrigger value="about" className="text-xs hidden sm:inline-flex">
              About
            </TabsTrigger>
          </TabsList>

          {/* Projects */}
          <TabsContent value="projects" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-100">Projects</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-[1.2fr_1.2fr]">
              <Card className="bg-slate-900/70 border-slate-800">
                <CardHeader>
                  <CardTitle className="text-sm text-slate-100 flex items-center justify-between">
                    Add new project
                    <Plus className="w-4 h-4 text-slate-500" />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form className="space-y-3" onSubmit={(e) => handleProjectSubmit(e, null)}>
                    <div className="space-y-1">
                      <label className="text-xs text-slate-300">Title</label>
                      <Input
                        name="title"
                        required
                        className="bg-slate-950/60 border-slate-700 text-slate-100"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-slate-300">Short description</label>
                      <Textarea
                        name="description"
                        rows={3}
                        required
                        className="bg-slate-950/60 border-slate-700 text-slate-100 resize-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-slate-300">
                        Tech stack (comma-separated)
                      </label>
                      <Input
                        name="techStack"
                        className="bg-slate-950/60 border-slate-700 text-slate-100"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-slate-300">GitHub URL</label>
                      <Input
                        name="github"
                        className="bg-slate-950/60 border-slate-700 text-slate-100"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-slate-300">Thumbnail label</label>
                      <Input
                        name="thumbnail"
                        className="bg-slate-950/60 border-slate-700 text-slate-100"
                      />
                    </div>
                    <Button
                      type="submit"
                      className="w-full bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold"
                    >
                      Add project
                    </Button>
                  </form>
                </CardContent>
              </Card>

              <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
                {projects.map((project) => (
                  <Card
                    key={project.id}
                    className="bg-slate-900/70 border-slate-800"
                  >
                    <CardHeader className="flex flex-row items-start justify-between gap-2">
                      <div>
                        <CardTitle className="text-sm text-slate-100">
                          {project.title}
                        </CardTitle>
                        <p className="text-[11px] text-slate-400">
                          {project.thumbnail}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-slate-400 hover:text-red-400 hover:bg-red-500/10"
                        onClick={() =>
                          setDeleteTarget({ type: "project", id: project.id })
                        }
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <form
                        className="space-y-2"
                        onSubmit={(e) => handleProjectSubmit(e, project)}
                      >
                        <Input
                          name="title"
                          defaultValue={project.title}
                          className="bg-slate-950/60 border-slate-700 text-slate-100 text-xs"
                        />
                        <Textarea
                          name="description"
                          defaultValue={project.description}
                          rows={2}
                          className="bg-slate-950/60 border-slate-700 text-slate-100 text-xs resize-none"
                        />
                        <Input
                          name="techStack"
                          defaultValue={project.techStack?.join(", ")}
                          className="bg-slate-950/60 border-slate-700 text-slate-100 text-xs"
                        />
                        <Input
                          name="github"
                          defaultValue={project.github}
                          className="bg-slate-950/60 border-slate-700 text-slate-100 text-xs"
                        />
                        <Input
                          name="thumbnail"
                          defaultValue={project.thumbnail}
                          className="bg-slate-950/60 border-slate-700 text-slate-100 text-xs"
                        />
                        <div className="flex justify-end">
                          <Button
                            type="submit"
                            size="sm"
                            className="bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-semibold"
                          >
                            Save changes
                          </Button>
                        </div>
                      </form>
                    </CardContent>
                  </Card>
                ))}
                {projects.length === 0 && (
                  <p className="text-xs text-slate-500">
                    No projects yet. Add one using the form on the left.
                  </p>
                )}
              </div>
            </div>
          </TabsContent>

          {/* Experience */}
          <TabsContent value="experience" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-100">Experience</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-[1.2fr_1.2fr]">
              <Card className="bg-slate-900/70 border-slate-800">
                <CardHeader>
                  <CardTitle className="text-sm text-slate-100 flex items-center justify-between">
                    Add new experience
                    <Plus className="w-4 h-4 text-slate-500" />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form
                    className="space-y-3"
                    onSubmit={(e) => handleExperienceSubmit(e, null)}
                  >
                    <div className="space-y-1">
                      <label className="text-xs text-slate-300">Role</label>
                      <Input
                        name="role"
                        required
                        className="bg-slate-950/60 border-slate-700 text-slate-100"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-slate-300">Company</label>
                      <Input
                        name="company"
                        required
                        className="bg-slate-950/60 border-slate-700 text-slate-100"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-slate-300">Period</label>
                      <Input
                        name="period"
                        className="bg-slate-950/60 border-slate-700 text-slate-100"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-slate-300">
                        Bullets (one per line)
                      </label>
                      <Textarea
                        name="bullets"
                        rows={4}
                        className="bg-slate-950/60 border-slate-700 text-slate-100 resize-none text-xs"
                      />
                    </div>
                    <Button
                      type="submit"
                      className="w-full bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold"
                    >
                      Add experience
                    </Button>
                  </form>
                </CardContent>
              </Card>

              <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
                {experience.map((exp) => (
                  <Card
                    key={exp.id}
                    className="bg-slate-900/70 border-slate-800"
                  >
                    <CardHeader className="flex flex-row items-start justify-between gap-2">
                      <div>
                        <CardTitle className="text-sm text-slate-100">
                          {exp.role}
                        </CardTitle>
                        <p className="text-[11px] text-slate-400">{exp.company}</p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-slate-400 hover:text-red-400 hover:bg-red-500/10"
                        onClick={() =>
                          setDeleteTarget({ type: "experience", id: exp.id })
                        }
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </CardHeader>
                    <CardContent>
                      <form
                        className="space-y-2"
                        onSubmit={(e) => handleExperienceSubmit(e, exp)}
                      >
                        <Input
                          name="role"
                          defaultValue={exp.role}
                          className="bg-slate-950/60 border-slate-700 text-slate-100 text-xs"
                        />
                        <Input
                          name="company"
                          defaultValue={exp.company}
                          className="bg-slate-950/60 border-slate-700 text-slate-100 text-xs"
                        />
                        <Input
                          name="period"
                          defaultValue={exp.period}
                          className="bg-slate-950/60 border-slate-700 text-slate-100 text-xs"
                        />
                        <Textarea
                          name="bullets"
                          defaultValue={exp.bullets?.join("\n")}
                          rows={3}
                          className="bg-slate-950/60 border-slate-700 text-slate-100 text-xs resize-none"
                        />
                        <div className="flex justify-end">
                          <Button
                            type="submit"
                            size="sm"
                            className="bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-semibold"
                          >
                            Save changes
                          </Button>
                        </div>
                      </form>
                    </CardContent>
                  </Card>
                ))}
                {experience.length === 0 && (
                  <p className="text-xs text-slate-500">
                    No experience yet. Add one using the form on the left.
                  </p>
                )}
              </div>
            </div>
          </TabsContent>

          {/* Skills */}
          <TabsContent value="skills" className="space-y-4">
            <h2 className="text-sm font-semibold text-slate-100">Skills</h2>
            <div className="grid gap-4 md:grid-cols-3">
              {Object.entries(skills).map(([category, items]) => (
                <Card
                  key={category}
                  className="bg-slate-900/70 border-slate-800 flex flex-col"
                >
                  <CardHeader>
                    <CardTitle className="text-sm text-slate-100">
                      {category}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 flex-1 flex flex-col">
                    <div className="flex flex-wrap gap-1">
                      {items.map((item) => (
                        <Badge
                          key={item}
                          variant="secondary"
                          className="bg-slate-800 text-slate-100 border border-slate-700 text-[10px]"
                        >
                          {item}
                        </Badge>
                      ))}
                    </div>
                    <div className="space-y-1 mt-auto">
                      <label className="text-[11px] text-slate-400">
                        Edit (comma-separated)
                      </label>
                      <Textarea
                        defaultValue={items.join(", ")}
                        rows={3}
                        className="bg-slate-950/60 border-slate-700 text-slate-100 text-xs resize-none"
                        onBlur={(e) =>
                          handleSkillsChange(category, e.target.value || "")
                        }
                      />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Hero */}
          <TabsContent value="hero" className="space-y-4">
            <h2 className="text-sm font-semibold text-slate-100">Hero Section</h2>
            <Card className="bg-slate-900/70 border-slate-800">
              <CardContent className="pt-4 space-y-3">
                <div className="grid gap-3 md:grid-cols-2">
                  <div className="space-y-1">
                    <label className="text-xs text-slate-300">Name</label>
                    <Input
                      value={hero.name}
                      onChange={(e) => handleHeroChange("name", e.target.value)}
                      className="bg-slate-950/60 border-slate-700 text-slate-100"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-slate-300">Title</label>
                    <Input
                      value={hero.title}
                      onChange={(e) => handleHeroChange("title", e.target.value)}
                      className="bg-slate-950/60 border-slate-700 text-slate-100"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-slate-300">Tagline</label>
                  <Textarea
                    value={hero.tagline}
                    rows={2}
                    onChange={(e) => handleHeroChange("tagline", e.target.value)}
                    className="bg-slate-950/60 border-slate-700 text-slate-100 resize-none"
                  />
                </div>
                <div className="grid gap-3 md:grid-cols-2">
                  <div className="space-y-1">
                    <label className="text-xs text-slate-300">Primary CTA</label>
                    <Input
                      value={hero.primaryCta}
                      onChange={(e) =>
                        handleHeroChange("primaryCta", e.target.value)
                      }
                      className="bg-slate-950/60 border-slate-700 text-slate-100"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-slate-300">Secondary CTA</label>
                    <Input
                      value={hero.secondaryCta}
                      onChange={(e) =>
                        handleHeroChange("secondaryCta", e.target.value)
                      }
                      className="bg-slate-950/60 border-slate-700 text-slate-100"
                    />
                  </div>
                </div>
                <p className="text-[11px] text-slate-500 pt-1">
                  Changes are saved automatically to your browser storage and
                  reflected on the public homepage.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* About */}
          <TabsContent value="about" className="space-y-4">
            <h2 className="text-sm font-semibold text-slate-100">About Section</h2>
            <Card className="bg-slate-900/70 border-slate-800">
              <CardContent className="pt-4 space-y-2">
                <Textarea
                  value={about.content}
                  rows={10}
                  onChange={(e) => handleAboutChange(e.target.value)}
                  className="bg-slate-950/60 border-slate-700 text-slate-100 text-sm leading-relaxed"
                />
                <p className="text-[11px] text-slate-500">
                  This text appears in the public "About" section. Use it to
                  highlight John&apos;s data science story.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <Dialog open={!!deleteTarget} onOpenChange={() => setDeleteTarget(null)}>
          <DialogContent className="bg-slate-950 border-slate-800 max-w-sm">
            <DialogHeader>
              <DialogTitle className="text-sm text-slate-50">
                Delete {deleteTarget?.type === "project" ? "project" : "experience"}?
              </DialogTitle>
            </DialogHeader>
            <p className="text-xs text-slate-300">
              This action cannot be undone. The item will be removed from the
              public portfolio immediately.
            </p>
            <DialogFooter className="pt-3 flex justify-end gap-2">
              <Button
                variant="outline"
                className="border-slate-700 text-slate-200 bg-slate-900/70"
                onClick={() => setDeleteTarget(null)}
              >
                Cancel
              </Button>
              <Button
                className="bg-red-500 hover:bg-red-400 text-slate-950 font-semibold"
                onClick={confirmDelete}
              >
                Delete
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </main>
    </div>
  );
}
