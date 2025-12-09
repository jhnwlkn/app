import React from "react";
import { motion } from "framer-motion";
import { usePortfolioData } from "../context/PortfolioDataContext";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { useToast } from "../hooks/use-toast";
import { Github, Linkedin, Mail } from "lucide-react";

const sectionVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  const { hero, about, skills, projects, experience } = usePortfolioData();
  const { toast } = useToast();

  const handleContactSubmit = (e) => {
    e.preventDefault();
    toast({
      title: "Message sent",
      description: "This is a demo form – your message is not actually sent.",
    });
    e.target.reset();
  };

  const scrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col">
      <main className="flex-1">
        {/* Hero */}
        <section className="container mx-auto px-4 pt-20 pb-16 grid gap-10 md:grid-cols-[1.4fr_1fr] items-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={sectionVariants}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <p className="uppercase tracking-[0.2em] text-xs text-slate-400">
              Data Science Portfolio
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-50 leading-tight">
              {hero.name}
            </h1>
            <p className="text-lg sm:text-xl text-sky-300 font-medium">
              {hero.title}
            </p>
            <p className="text-sm sm:text-base text-slate-300 max-w-xl">
              {hero.tagline}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                variant="default"
                className="bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold"
                onClick={scrollToProjects}
              >
                {hero.primaryCta}
              </Button>
              <a
                href="#cv-placeholder"
                className="inline-flex items-center rounded-md border border-slate-700 px-4 py-2 text-sm font-medium text-slate-100 hover:bg-slate-800 transition-colors"
              >
                {hero.secondaryCta}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={sectionVariants}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card className="bg-slate-900/60 border-slate-800 shadow-lg">
              <CardHeader>
                <CardTitle className="text-sm text-slate-300 uppercase tracking-[0.2em]">
                  Focus Areas
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-slate-200">
                <p>Machine Learning, NLP, Semantic Search, Data Analytics.</p>
                <p>
                  Experience with embeddings, BERT-based models, PySpark pipelines,
                  and government-scale datasets from BPS.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {["Machine Learning", "NLP", "Semantic Search", "Embeddings"].map(
                    (tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="bg-slate-800 text-sky-300 border border-slate-700"
                      >
                        {tag}
                      </Badge>
                    )
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </section>

        {/* About */}
        <section className="container mx-auto px-4 pb-12" id="about">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={sectionVariants}
            transition={{ duration: 0.6 }}
            className="grid gap-6 md:grid-cols-[0.4fr_1.6fr] items-start"
          >
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-slate-500">
                About
              </p>
              <h2 className="mt-2 text-xl sm:text-2xl font-semibold text-slate-50">
                About John
              </h2>
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-slate-300 whitespace-pre-line">
              {about.content}
            </p>
          </motion.div>
        </section>

        {/* Skills */}
        <section className="container mx-auto px-4 pb-12" id="skills">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={sectionVariants}
            transition={{ duration: 0.6 }}
          >
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.25em] text-slate-500">
                  Skills
                </p>
                <h2 className="mt-2 text-xl sm:text-2xl font-semibold text-slate-50">
                  Data Science Stack
                </h2>
              </div>
              <p className="text-sm text-slate-400 max-w-md">
                A focused toolkit around machine learning, NLP, embeddings, and
                data engineering workflows.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {Object.entries(skills).map(([category, items]) => (
                <Card
                  key={category}
                  className="bg-slate-900/60 border-slate-800 shadow-md hover:shadow-lg transition-shadow"
                >
                  <CardHeader>
                    <CardTitle className="text-sm font-semibold text-slate-100">
                      {category}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="bg-slate-800 text-slate-100 border border-slate-700"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Projects */}
        <section className="container mx-auto px-4 pb-12" id="projects">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={sectionVariants}
            transition={{ duration: 0.6 }}
          >
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.25em] text-slate-500">
                  Projects
                </p>
                <h2 className="mt-2 text-xl sm:text-2xl font-semibold text-slate-50">
                  Selected Data Science Work
                </h2>
              </div>
              <p className="text-sm text-slate-400 max-w-md">
                Real-world projects using BPS datasets, embeddings, forecasting,
                and NLP pipelines.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {projects.map((project) => (
                <Card
                  key={project.id}
                  className="bg-slate-900/60 border-slate-800 shadow-md hover:shadow-lg transition-shadow flex flex-col h-full"
                >
                  <CardHeader className="space-y-1">
                    <CardTitle className="text-base font-semibold text-slate-50">
                      {project.title}
                    </CardTitle>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                      {project.thumbnail}
                    </p>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col gap-4">
                    <p className="text-sm text-slate-300">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack?.map((tech) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          className="bg-slate-800 text-sky-300 border border-slate-700"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    {project.github && (
                      <div className="pt-2">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-sky-300 hover:text-sky-200"
                        >
                          <Github className="w-4 h-4" />
                          View on GitHub
                        </a>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Experience */}
        <section className="container mx-auto px-4 pb-12" id="experience">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={sectionVariants}
            transition={{ duration: 0.6 }}
          >
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.25em] text-slate-500">
                  Experience
                </p>
                <h2 className="mt-2 text-xl sm:text-2xl font-semibold text-slate-50">
                  Recent Roles
                </h2>
              </div>
              <p className="text-sm text-slate-400 max-w-md">
                Combining academic foundations with applied work on BPS projects
                and ML teaching.
              </p>
            </div>
            <div className="space-y-4">
              {experience.map((exp) => (
                <Card
                  key={exp.id}
                  className="bg-slate-900/60 border-slate-800 shadow-md hover:shadow-lg transition-shadow"
                >
                  <CardHeader className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                    <div>
                      <CardTitle className="text-base font-semibold text-slate-50">
                        {exp.role}
                      </CardTitle>
                      <p className="text-sm text-slate-300">{exp.company}</p>
                    </div>
                    {exp.period && (
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                        {exp.period}
                      </p>
                    )}
                  </CardHeader>
                  <CardContent>
                    <ul className="list-disc list-inside text-sm text-slate-300 space-y-1">
                      {exp.bullets?.map((b, idx) => (
                        <li key={idx}>{b}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Contact */}
        <section className="container mx-auto px-4 pb-16" id="contact">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={sectionVariants}
            transition={{ duration: 0.6 }}
            className="grid gap-8 md:grid-cols-[1.1fr_1.2fr] items-start"
          >
            <div className="space-y-4">
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-slate-500">
                Contact
              </p>
              <h2 className="mt-2 text-xl sm:text-2xl font-semibold text-slate-50">
                Let&apos;s collaborate
              </h2>
              <p className="text-sm text-slate-300 max-w-md">
                Interested in Data Scientist, ML Engineer, or NLP Engineer roles.
                Reach out for collaboration, research, or product work.
              </p>
              <div className="space-y-2 text-sm text-slate-300">
                <a
                  href="mailto:john.wilken@example.com"
                  className="flex items-center gap-2 hover:text-sky-300 transition-colors w-fit"
                >
                  <Mail className="w-4 h-4" /> john.wilken@example.com
                </a>
                <a
                  href="https://www.linkedin.com/in/placeholder-john-wilken"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 hover:text-sky-300 transition-colors w-fit"
                >
                  <Linkedin className="w-4 h-4" /> LinkedIn
                </a>
                <a
                  href="https://github.com/placeholder-john-wilken"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 hover:text-sky-300 transition-colors w-fit"
                >
                  <Github className="w-4 h-4" /> GitHub
                </a>
              </div>
            </div>

            <Card className="bg-slate-900/60 border-slate-800 shadow-md">
              <CardHeader>
                <CardTitle className="text-sm font-semibold text-slate-100">
                  Send a message
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form className="space-y-4" onSubmit={handleContactSubmit}>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-300">
                      Name
                    </label>
                    <Input
                      required
                      name="name"
                      className="bg-slate-950/60 border-slate-700 text-slate-100 placeholder:text-slate-500"
                      placeholder="Your name"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-300">
                      Email
                    </label>
                    <Input
                      required
                      name="email"
                      type="email"
                      className="bg-slate-950/60 border-slate-700 text-slate-100 placeholder:text-slate-500"
                      placeholder="you@example.com"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-300">
                      Message
                    </label>
                    <Textarea
                      required
                      name="message"
                      rows={4}
                      className="bg-slate-950/60 border-slate-700 text-slate-100 placeholder:text-slate-500 resize-none"
                      placeholder="Tell John about your project or role..."
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold"
                  >
                    Send message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </section>
      </main>
    </div>
  );
}
