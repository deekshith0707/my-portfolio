import React from "react";

const Projects = () => {
  const projects = [
    { title: "AI Image Generator", desc: "Flask + OpenAI API keys.", link: "#" },
    { title: "Weather Forecasting", desc: "Streamlit + Random Forest Regressor.", link: "#" },
    { title: "Cloud Monitoring System", desc: "React + Supabase Firebase.", link: "#" }
  ];

  return (
    <section id="projects" className="p-10">
      <h2 className="text-3xl font-bold mb-6 text-blue-400">Projects</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <div key={i} className="glossy-card p-6">
            <h3 className="text-xl font-semibold text-blue-400">{p.title}</h3>
            <p className="mt-2">{p.desc}</p>
            <a href={p.link} target="_blank" rel="noopener noreferrer" className="glossy-btn mt-4 inline-block">
              View on GitHub
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
