
import { useState, useEffect } from "react";
import { api, getSavedUser } from "../auth";
import "./UserPages.css";

const API = "https://codebuilders-api.onrender.com";

export default function MyProjects() {
  const user = getSavedUser();

  const [projects, setProjects] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [githubUrl, setGithubUrl] = useState("");
  const [demoUrl, setDemoUrl] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadProjects() {
    try {
      const data = await api(`${API}/api/projects/mine`);
      setProjects(data.projects || []);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    if (user) loadProjects();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      await api(`${API}/api/projects`, {
        method: "POST",
        body: JSON.stringify({
          title,
          description,
          githubUrl,
          demoUrl
        })
      });

      setMessage("Project submitted successfully!");
      setTitle("");
      setDescription("");
      setGithubUrl("");
      setDemoUrl("");

      await loadProjects();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (!user) {
    return (
      <div className="user-page">
        <div className="auth-card">
          <h1>Login Required</h1>
          <p>Please log in to submit and manage your projects.</p>
          <a className="primary-btn" href="/login">
            Login to CodeBuilders
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="user-page">
      <div className="profile-card">
        <a href="/" className="user-logo">
          &lt;/&gt; CodeBuilders
        </a>

        <h1>My Projects</h1>
        <p>
          Showcase your coding skills and build your developer portfolio.
        </p>

        {message && <p style={{ color: "#75e0a7" }}>{message}</p>}
        {error && <p className="form-error">{error}</p>}

        <form onSubmit={handleSubmit}>
          <label>
            Project Title
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={100}
              required
              placeholder="Student Management System"
            />
          </label>

          <label>
            Project Description
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              maxLength={2000}
              required
              rows={5}
              placeholder="Describe your project and technologies used..."
              style={{
                display: "block",
                width: "100%",
                marginTop: 8,
                padding: 14,
                background: "#0b1020",
                border: "1px solid #303d58",
                borderRadius: 10,
                color: "white",
                font: "inherit"
              }}
            />
          </label>

          <label>
            GitHub Repository URL
            <input
              type="url"
              value={githubUrl}
              onChange={(e) => setGithubUrl(e.target.value)}
              placeholder="https://github.com/username/project"
            />
          </label>

          <label>
            Live Demo URL (Optional)
            <input
              type="url"
              value={demoUrl}
              onChange={(e) => setDemoUrl(e.target.value)}
              placeholder="https://your-project-demo.com"
            />
          </label>

          <button
            className="primary-btn auth-submit"
            type="submit"
            disabled={loading}
          >
            {loading ? "Submitting..." : "Submit Project"}
          </button>
        </form>

        <h2 style={{ marginTop: 35 }}>My Submitted Projects</h2>

        {projects.length === 0 ? (
          <p>You haven't submitted any projects yet.</p>
        ) : (
          projects.map((project) => (
            <div
              key={project.id}
              style={{
                background: "#0b1020",
                border: "1px solid #29344a",
                borderRadius: 14,
                padding: 20,
                marginTop: 18
              }}
            >
              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <p>
                Status: <strong>{project.status.toUpperCase()}</strong>
              </p>

              {project.githubUrl && (
                <p>
                  <a href={project.githubUrl} target="_blank" rel="noreferrer">
                    View GitHub Repository
                  </a>
                </p>
              )}

              {project.demoUrl && (
                <p>
                  <a href={project.demoUrl} target="_blank" rel="noreferrer">
                    Live Demo
                  </a>
                </p>
              )}
            </div>
          ))
        )}

        <div className="user-actions">
          <a href="/" className="primary-btn">Home</a>
          <a href="/profile" className="primary-btn">My Profile</a>
        </div>
      </div>
    </div>
  );
}
