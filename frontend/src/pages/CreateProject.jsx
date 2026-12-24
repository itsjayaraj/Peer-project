import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreateProject = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    tags: "",
    githubLink: "",
    liveDemoLink: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return; //
    try {
      setLoading(true);

      await axios.post("https://peer-project-backend-kana.onrender.com/api/projects", {
        ...formData,
        tags: formData.tags.split(",").map((tag) => tag.trim()),
      });

      alert("Project Created Successfully!");

      // reset 
      setFormData({
        title: "",
        description: "",
        tags: "",
        githubLink: "",
        liveDemoLink: "",
      });

      
      navigate("/projectfeed");

    } catch (error) {
      console.log(error);
      alert("Failed to create project");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative min-h-screen flex justify-center items-center overflow-hidden bg-[#0a0e27] flex-wrap gap-[2px] p-2">

      {[...Array(100)].map((_, index) => (
        <span
          key={index}
          className="w-12 h-12 md:w-16 md:h-16 bg-[#0f1535] hover:bg-cyan-400 transition duration-500"
        />
      ))}

      <form
        onSubmit={handleSubmit}
        className="absolute z-10 w-full max-w-2xl bg-[#0f1535]/95 backdrop-blur-md border border-cyan-400/30 rounded-2xl shadow-[0_25px_45px_rgba(0,0,0,0.5)] p-8 md:p-10"
      >
        <h2 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          Create Project
        </h2>

        <div className="flex flex-col gap-5">
          <input
            type="text"
            name="title"
            placeholder="Project Title"
            value={formData.title}
            onChange={handleChange}
            className="w-full bg-[#1a2346] text-white px-4 py-3 rounded-xl outline-none border border-transparent focus:border-cyan-400"
            required
          />

          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            className="w-full min-h-[130px] bg-[#1a2346] text-white px-4 py-3 rounded-xl outline-none border border-transparent focus:border-cyan-400 resize-none"
            required
          />

          <input
            type="text"
            name="tags"
            placeholder="Tags (comma separated)"
            value={formData.tags}
            onChange={handleChange}
            className="w-full bg-[#1a2346] text-white px-4 py-3 rounded-xl outline-none border border-transparent focus:border-cyan-400"
            required
          />

          <input
            type="url"
            name="githubLink"
            placeholder="GitHub Link"
            value={formData.githubLink}
            onChange={handleChange}
            className="w-full bg-[#1a2346] text-white px-4 py-3 rounded-xl outline-none border border-transparent focus:border-cyan-400"
            required
          />

          <input
            type="url"
            name="liveDemoLink"
            placeholder="Live Demo Link (Optional)"
            value={formData.liveDemoLink}
            onChange={handleChange}
            className="w-full bg-[#1a2346] text-white px-4 py-3 rounded-xl outline-none border border-transparent focus:border-cyan-400"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-cyan-400 to-blue-500 text-white py-4 rounded-xl font-semibold hover:scale-[1.02] transition disabled:opacity-50"
          >
            {loading ? "Creating..." : "Submit Project"}
          </button>
        </div>
      </form>
    </section>
  );
};

export default CreateProject;
