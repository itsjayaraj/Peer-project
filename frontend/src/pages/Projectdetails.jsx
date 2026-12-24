import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";

const ProjectDetails = () => {
  const { id } = useParams();

  const [project, setProject] = useState(null);
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    const fetchProject = async () => {
      const res = await axios.get(
       `https://peer-project-backend-kana.onrender.com/api/projects/${id}`
      );
      setProject(res.data);
    };

    fetchProject();
  }, [id]);

  // comments
  useEffect(() => {
    const fetchComments = async () => {
      const res = await axios.get(
       `https://peer-project-backend-kana.onrender.com/api/comments/${id}`
      );
      setComments(res.data);
    };

    fetchComments();
  }, [id]);

  // add comment
  const handleComment = async () => {
    if (!text) return;

    await axios.post("https://peer-project-backend-kana.onrender.com/api/comments", {
      projectId: id,
      text,
    });

    setText("");

    const res = await axios.get(
      `https://peer-project-backend-kana.onrender.com/api/comments/${id}`
    );
    setComments(res.data);
  };

  if (!project)
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0e27]">
        <p className="text-lg font-semibold text-cyan-300">Loading...</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-[#0a0e27] px-6 py-10">
      <div className="max-w-4xl mx-auto">

        <Link
          to="/projectfeed"
          className="text-cyan-400 !mt-3 !ml-3 font-medium hover:underline mb-6 inline-block"
        >
          ← Back to Feed
        </Link>

        <div className="bg-[#0f1535]/95 backdrop-blur-md border border-cyan-400/20 rounded-3xl shadow-[0_20px_45px_rgba(0,0,0,0.4)] p-8 md:p-10">

          <div className="flex items-center gap-4 !mt-3 !ml-2 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 text-white flex items-center justify-center text-2xl font-bold">
              {project.title.charAt(0)}
            </div>

            <div>
              <h1 className="text-3xl !mt-3 !ml-1 md:text-4xl font-bold text-white">
                {project.title}
              </h1>

              <p className="!mt-3 !ml-1 text-slate-400 mt-1">
                Project Details
              </p>
            </div>
          </div>

          <p className="text-slate-300 !mt-3 !ml-3 text-lg mb-8">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-3 !mt-3 !ml-3 mb-8">
            {project.tags?.map((tag, index) => (
              <span
                key={index}
                className="bg-cyan-400/10 text-cyan-300 px-4 py-2 rounded-full text-sm border border-cyan-400/20"
              >
                #{tag}
              </span>
            ))}
          </div>

          <div className="flex gap-4 !mt-3 !ml-3 mb-10">
            <a
              href={project.githubLink}
              target="_blank"
              rel="noreferrer"
              className="bg-gradient-to-r from-cyan-400 to-blue-500 text-white px-6 py-3 rounded-xl"
            >
              GitHub Repo
            </a>

            {project.liveDemoLink && (
              <a
                href={project.liveDemoLink}
                target="_blank"
                rel="noreferrer"
                className="bg-white/10 text-cyan-300 border border-cyan-400/20 px-6 py-3 rounded-xl"
              >
                Live Demo
              </a>
            )}
          </div>

          {/* Comments sections */}
          <div className="mt-10">
            <h3 className=" !mt-4 !ml-3 text-xl font-semibold text-cyan-300 mb-4">
              Comments
            </h3>

            <div className="flex gap-3 mb-6">
              <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Write a comment..."
                className="!ml-3 !mt-2 flex-1 bg-[#1a2346] text-white px-4 py-3 rounded-xl outline-none border border-transparent focus:border-cyan-400"
              />

              <button
                onClick={handleComment}
                className=" bg-cyan-900 text-white !px-5   rounded-xl"
              >
                Post
              </button>
            </div>

            <div className="flex  flex-col !mt-3 !ml-3 gap-3">
              {comments.map((c) => (
                <div
                  key={c._id}
                  className="bg-[#1a2346] p-4 rounded-xl text-slate-200"
                >
                  {c.text}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;

