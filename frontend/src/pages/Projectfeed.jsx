import React, { useEffect, useState } from "react";
import axios from "axios";
import ProjectCard from "../components/Projectcard";
import { Link } from "react-router-dom";

const ProjectFeed = () => {
  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedTag, setSelectedTag] = useState("");

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await axios.get("https://peer-project-backend-kana.onrender.com/api/projects");

        const sortedProjects = res.data.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );

        setProjects(sortedProjects);
      } catch (error) {
        console.log(error);
      }
    };

    fetchProjects();
  }, []);

  //  Get unique tags
  const allTags = [
    ...new Set(projects.flatMap((p) => p.tags || [])),
  ];

  // filter logic search and tag
  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.title.toLowerCase().includes(search.toLowerCase()) ||
      project.description.toLowerCase().includes(search.toLowerCase());

    const matchesTag = selectedTag
      ? project.tags?.includes(selectedTag)
      : true;

    return matchesSearch && matchesTag;
  });

  return (
    <div className="min-h-screen bg-[#0a0e27] px-6 py-10">
      <div className="max-w-7xl mx-auto">

        {/* header */}
        <div className="bg-[#0f1535]/95 backdrop-blur-md border border-cyan-400/30 rounded-3xl p-8 shadow-lg mb-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            
            <div>
              <h1 className="text-4xl !mt-3 !ml-3 font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Project Feed
              </h1>

              <p className="text-slate-300 !mt-3 !ml-3 mt-2">
                Explore projects shared by developers
              </p>
            </div>

            <Link
              to="/create-project"
              className="!mt-6 !p-1 bg-gradient-to-r from-cyan-400 to-blue-500 text-white px-6 py-2 rounded-xl font-semibold hover:scale-105 transition !mt-6 "
            >
              Add Project
            </Link>
          </div>

          {/* search and filter */}
          <div className="!mt-2 !ml-3 flex flex-col md:flex-row gap-4">
            
            <input
              type="text"
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 bg-[#1a2346] text-white px-4 py-3 rounded-xl outline-none border border-transparent focus:border-cyan-400"
            />

            <select
              value={selectedTag}
              onChange={(e) => setSelectedTag(e.target.value)}
              className="bg-[#1a2346] text-white px-4 py-3 rounded-xl outline-none border border-transparent focus:border-cyan-400"
            >
              <option value="">All Tags</option>
              {allTags.map((tag, index) => (
                <option key={index} value={tag}>
                  {tag}
                </option>
              ))}
            </select>

          </div>
        </div>

        {/* recenty project  */}
        <h2 className="text-2xl !mt-6 !ml-3 font-bold text-cyan-400 mb-6">
          Recently Added
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {filteredProjects.slice(0, 5).map((project) => (
            <ProjectCard key={project._id} project={project} />
          ))}
        </div>

        {/* all projects */}
        <h2 className="text-2xl !mt-6 !ml-3 font-bold text-white mb-6">
          All Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard key={project._id} project={project} />
          ))}
        </div>

        {/*  no projects*/}
        {filteredProjects.length === 0 && (
          <p className="text-center text-slate-400 mt-10">
            No projects found 😕
          </p>
        )}

      </div>
    </div>
  );
};

export default ProjectFeed;