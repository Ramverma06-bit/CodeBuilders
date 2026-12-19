
import "./App.css";
import Learn from "./pages/Learn";
import JavaCourse from "./pages/JavaCourse";
import PracticeArena from "./pages/PracticeArena";
import AuthPage from "./pages/AuthPage";
import Profile from "./pages/Profile";
import Leaderboard from "./pages/Leaderboard";
import MyProjects from "./pages/MyProjects";
import AdminDashboard from "./pages/AdminDashboard";

const courses = [
  {
    level: "01",
    title: "Beginner",
    desc: "Start your coding journey with fundamentals and simple programs.",
    topics: ["HTML & CSS", "C Programming", "Python Basics"],
    color: "green",
  },
  {
    level: "02",
    title: "Intermediate",
    desc: "Learn object-oriented programming and build your logic.",
    topics: ["Java & OOP", "Data Structures", "JavaScript"],
    color: "blue",
  },
  {
    level: "03",
    title: "Advanced",
    desc: "Master algorithms and solve complex coding problems.",
    topics: ["Advanced DSA", "System Design", "Competitive Coding"],
    color: "purple",
  },
];

const challenges = [
  { tag: "JAVA", title: "Reverse a String", difficulty: "Easy", time: "15 min" },
  { tag: "PYTHON", title: "Two Sum Problem", difficulty: "Medium", time: "30 min" },
  { tag: "DSA", title: "Binary Tree Traversal", difficulty: "Hard", time: "45 min" },
];

function Navbar() {
  return (
    <nav className="navbar">
      <a href="#" className="logo">
        <span className="logo-icon">&lt;/&gt;</span>
        Code<span>Builders</span>
      </a>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="/learn">Learn</a>
        <a href="/practice">Practice</a>
        <a href="/leaderboard">Ranks</a>
        <a href="/login">Login</a>
        <a href="/register">Join</a>
        <a href="/my-projects">My Projects</a>
        <a href="/admin">Admin</a>
        <a href="#freelance">Freelancing</a>
      </div>

      <a href="#learn" className="nav-btn">
        Get Started <span>↗</span>
      </a>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="announcement">
          <span className="live-dot"></span>
          YOUR JOURNEY TO BECOMING A DEVELOPER
        </div>

        <h1>
          Build Your Skills.
          <br />
          Build Your <span>Future.</span>
        </h1>

        <p>
          Learn to code from zero to advanced, solve real-world challenges,
          build amazing projects, and turn your skills into freelance
          opportunities.
        </p>

        <div className="hero-buttons">
          <a href="#learn" className="primary-btn">
            Start Learning <span>→</span>
          </a>
          <a href="/practice" className="secondary-btn">
            Explore Challenges
          </a>
        </div>

        <div className="hero-stats">
          <div>
            <strong>10+</strong>
            <span>Programming Paths</span>
          </div>
          <div>
            <strong>100+</strong>
            <span>Coding Challenges</span>
          </div>
          <div>
            <strong>∞</strong>
            <span>Growth Potential</span>
          </div>
        </div>
      </div>

      <div className="code-window">
        <div className="window-header">
          <div className="window-dots">
            <i></i><i></i><i></i>
          </div>
          <span>your_future.java</span>
          <span className="window-status">● Online</span>
        </div>

        <div className="code-content">
          <div><span className="line">01</span> <span className="pink">public class</span> <span className="yellow">Developer</span> {"{"}</div>
          <div><span className="line">02</span></div>
          <div><span className="line">03</span> &nbsp;&nbsp;<span className="pink">public static void</span> <span className="blue">main</span>() {"{"}</div>
          <div><span className="line">04</span> &nbsp;&nbsp;&nbsp;&nbsp;<span className="purple">String</span> goal = <span className="green">"Build Future"</span>;</div>
          <div><span className="line">05</span> &nbsp;&nbsp;&nbsp;&nbsp;<span className="pink">while</span> (learning) {"{"}</div>
          <div><span className="line">06</span> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;practice();</div>
          <div><span className="line">07</span> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;buildProjects();</div>
          <div><span className="line">08</span> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;levelUp();</div>
          <div><span className="line">09</span> &nbsp;&nbsp;&nbsp;&nbsp;{"}"}</div>
          <div><span className="line">10</span> &nbsp;&nbsp;{"}"}</div>
          <div><span className="line">11</span> {"}"}</div>
        </div>

        <div className="code-footer">
          <span>✓ Ready to compile your future</span>
          <span>Java · UTF-8</span>
        </div>
      </div>
    </section>
  );
}

function Learning() {
  return (
    <section className="section" id="learn">
      <div className="section-heading">
        <span className="section-label">LEARNING ROADMAP</span>
        <h2>From Zero to <span>Hero</span></h2>
        <p>Every expert was once a beginner. Choose your level and start building.</p>
      </div>

      <div className="course-grid">
        {courses.map((course) => (
          <div className={`course-card ${course.color}`} key={course.level}>
            <div className="course-number">{course.level}</div>
            <h3>{course.title}</h3>
            <p>{course.desc}</p>

            <div className="topic-list">
              {course.topics.map((topic) => (
                <span key={topic}>✦ {topic}</span>
              ))}
            </div>

            <a href="/practice" className="card-link">
              Explore Roadmap →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

function Practice() {
  return (
    <section className="section practice-section" id="practice">
      <div className="section-heading">
        <span className="section-label">LEVEL UP YOUR LOGIC</span>
        <h2>Practice. Solve. <span>Master.</span></h2>
        <p>Challenge yourself with problems that sharpen your programming skills.</p>
      </div>

      <div className="challenge-list">
        {challenges.map((challenge, index) => (
          <div className="challenge-card" key={challenge.title}>
            <div className="challenge-icon">{["{ }", "⌘", "◈"][index]}</div>

            <div className="challenge-info">
              <span className="challenge-tag">{challenge.tag}</span>
              <h3>{challenge.title}</h3>
            </div>

            <span className={`difficulty ${challenge.difficulty.toLowerCase()}`}>
              {challenge.difficulty}
            </span>

            <span className="challenge-time">{challenge.time}</span>

            <a href="/practice" className="solve-btn">Solve →</a>
          </div>
        ))}
      </div>
    </section>
  );
}

function Freelance() {
  return (
    <section className="freelance-section" id="freelance">
      <div className="freelance-content">
        <span className="section-label">TURN SKILLS INTO OPPORTUNITIES</span>
        <h2>
          Your Skills.
          <br />
          Your Projects.
          <br />
          Your <span>Future.</span>
        </h2>
        <p>
          Build a portfolio, showcase your projects, and explore
          opportunities to work with real clients.
        </p>
        <a href="#projects" className="primary-btn">
          Explore My Services →
        </a>
      </div>

      <div className="freelance-box">
        <div className="freelance-symbol">{"</>"}</div>
        <h3>Developer for Hire</h3>
        <p>Websites · Java Applications · Python Projects</p>
        <div className="availability">
          <span className="live-dot"></span> Available for opportunities
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section" id="projects">
      <div className="section-heading">
        <span className="section-label">BUILD YOUR REPUTATION</span>
        <h2>Projects That <span>Speak.</span></h2>
        <p>Learn by building real applications and showcase your work.</p>
      </div>

      <div className="project-banner">
        <div>
          <span className="section-label">YOUR DEVELOPER PORTFOLIO</span>
          <h3>Build something amazing.</h3>
          <p>Showcase your GitHub repositories, skills, and projects to the world.</p>
        </div>
        <a href="https://github.com/" target="_blank" rel="noreferrer" className="secondary-btn">
          Explore GitHub ↗
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <a href="#home" className="logo">
        <span className="logo-icon">&lt;/&gt;</span>
        Code<span>Builders</span>
      </a>
      <p>Build your skills. Build your code. Build your future.</p>
      <span>© 2026 CodeBuilders. Built with passion.</span>
    </footer>
  );
}


function App() {
  if (window.location.pathname === "/login") return <AuthPage mode="login" />;
  if (window.location.pathname === "/register") return <AuthPage mode="register" />;
  if (window.location.pathname === "/my-projects") {
    return <MyProjects />;
  }
  if (window.location.pathname === "/profile") return <Profile />;
  if (window.location.pathname === "/leaderboard") return <Leaderboard />;
  if (window.location.pathname === "/practice") return <PracticeArena />;
  if (window.location.pathname === "/learn/java") {
    return <JavaCourse />;
  }
  if (window.location.pathname === "/admin") {
  return <AdminDashboard />;
}
  if (window.location.pathname === "/learn") {
    return <Learn />;
  }

  return (
    <>
      <Navbar />
      <Hero />
      <Learning />
      <Practice />
      <Freelance />
      <Projects />
      <Footer />
    </>
  );
}

export default App;
