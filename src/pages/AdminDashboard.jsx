
import { useState } from "react";
import "./UserPages.css";

const API = "https://codebuilders-api.onrender.com";

export default function AdminDashboard() {
  const [adminKey, setAdminKey] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadDashboard() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API}/api/admin/overview`, {
        headers: {
          "X-Admin-Key": adminKey
        }
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Admin access denied.");
      }

      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function updateProject(id, status) {
    try {
      const response = await fetch(`${API}/api/admin/projects/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "X-Admin-Key": adminKey
        },
        body: JSON.stringify({ status })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Update failed.");
      }

      await loadDashboard();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="user-page">
      <div className="profile-card">
        <a href="/" className="user-logo">
          &lt;/&gt; CodeBuilders Admin
        </a>

        <h1>Admin Dashboard</h1>
        <p>Manage users and review project submissions.</p>

        <label>
          Admin Access Key
          <input
            type="password"
            value={adminKey}
            onChange={(e) => setAdminKey(e.target.value)}
            placeholder="Enter your admin key"
          />
        </label>

        <button
          className="primary-btn auth-submit"
          onClick={loadDashboard}
          disabled={loading || !adminKey}
        >
          {loading ? "Loading..." : "Access Dashboard"}
        </button>

        {error && <p className="form-error">{error}</p>}

        {data && (
          <>
            <div className="profile-stats">
              <div>
                <strong>{data.totalUsers}</strong>
                <span>Total Users</span>
              </div>

              <div>
                <strong>{data.totalProjects}</strong>
                <span>Total Projects</span>
              </div>

              <div>
                <strong>{data.pendingProjects}</strong>
                <span>Pending Reviews</span>
              </div>
            </div>

            <h2>Registered Users</h2>

            {data.users.map((user) => (
              <div className="leader-row" key={user.id}>
                <span>#{user.id}</span>
                <span>{user.name}</span>
                <span>{user.points} pts</span>
                <span>{user.completed.length} done</span>
              </div>
            ))}

            <h2 style={{ marginTop: 35 }}>Project Submissions</h2>

            {data.projects.length === 0 ? (
              <p>No projects submitted yet.</p>
            ) : (
              data.projects.map((project) => (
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
                    Submitted by User ID: {project.userId}
                  </p>

                  <p>
                    Status: <strong>{project.status.toUpperCase()}</strong>
                  </p>

                  {project.githubUrl && (
                    <p>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        GitHub Repository
                      </a>
                    </p>
                  )}

                  {project.demoUrl && (
                    <p>
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Live Demo
                      </a>
                    </p>
                  )}

                  <div className="user-actions">
                    <button
                      onClick={() => updateProject(project.id, "approved")}
                    >
                      Approve
                    </button>

                    <button
                      onClick={() => updateProject(project.id, "rejected")}
                    >
                      Reject
                    </button>

                    <button
                      onClick={() => updateProject(project.id, "pending")}
                    >
                      Reset to Pending
                    </button>
                  </div>
                </div>
              ))
            )}
          </>
        )}

        <div className="user-actions">
          <a href="/" className="primary-btn">Home</a>
          <a href="/my-projects" className="primary-btn">My Projects</a>
        </div>
      </div>
    </div>
  );
}
