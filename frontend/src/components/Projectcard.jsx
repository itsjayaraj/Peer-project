import React from "react";
import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
  const isNew =
  new Date() - new Date(project.createdAt) < 24 * 60 * 60 * 1000;
  return (
    <Link to={`/projects/${project._id}`}>
      <div className="bg-[#0f1535]/95 backdrop-blur-md border border-cyan-400/20 rounded-3xl p-6 !mt-2 shadow-[0_15px_35px_rgba(0,0,0,0.4)] hover:shadow-[0_20px_45px_rgba(0,212,255,0.2)] hover:-translate-y-2 transition duration-300 h-full">
        <div className="flex items-center justify-between mb-5">
  <div className="w-14 h-14 !mt-1 !ml-1.5 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 text-white flex items-center justify-center font-bold text-xl shadow-lg">
    {project.title.charAt(0)}
  </div>

  {new Date() - new Date(project.createdAt) < 24 * 60 * 60 * 1000 && (
    <span className="text-xs bg-cyan-400/10 text-cyan-300 px-3 py-1 rounded-full border border-cyan-400/20">
      New
    </span>
  )}
</div>
        <h2 className="text-2xl font-bold text-white !mt-1 !ml-1.5 mb-3">
          {project.title}
        </h2>

        <p className="text-slate-300 mb-5 !mt-1 !ml-1.5 line-clamp-3">
          {project.description}
        </p>

        <div className="flex flex-wrap !mt-1 !ml-1.5 gap-2 mb-5">
          {project.tags?.map((tag, index) => (
            <span
              key={index}
              className="bg-cyan-400/10 text-cyan-300 px-3 py-1 rounded-full text-sm font-medium border border-cyan-400/20"
            >
              #{tag}
            </span>
          ))}
        </div>

        <p className="text-cyan-400 !mt-1 !ml-1.5 font-semibold">
          View Project →
        </p>
      </div>
    </Link>
  );
}