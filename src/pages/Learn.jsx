
import "./Learn.css";

const paths = [
  {
    name: "C Programming",
    level: "Beginner",
    description: "Start programming with variables, conditions, loops, and functions.",
    topics: ["Introduction to C", "Variables & Data Types", "Loops", "Functions", "Arrays"],
    color: "green",
  },
  {
    name: "Python",
    level: "Beginner to Advanced",
    description: "Learn Python fundamentals, object-oriented programming, and automation.",
    topics: ["Python Basics", "Collections", "Functions", "OOP", "File Handling"],
    color: "blue",
  },
  {
    name: "Java",
    level: "Beginner to Advanced",
    description: "Master Java programming and prepare for backend development.",
    topics: ["Java Basics", "OOP", "Collections", "Exception Handling", "Spring Boot"],
    color: "purple",
  },
  {
    name: "Web Development",
    level: "Beginner to Professional",
    description: "Create modern responsive websites and full-stack applications.",
    topics: ["HTML", "CSS", "JavaScript", "React", "Backend & APIs"],
    color: "orange",
  },
  {
    name: "Data Structures & Algorithms",
    level: "Intermediate to Advanced",
    description: "Improve problem-solving skills and prepare for technical interviews.",
    topics: ["Arrays", "Linked Lists", "Stacks & Queues", "Trees", "Graphs"],
    color: "pink",
  },
  {
    name: "SQL & Databases",
    level: "Beginner to Advanced",
    description: "Learn to store, manage, query, and organize application data.",
    topics: ["SQL Basics", "SELECT Queries", "Joins", "Subqueries", "Database Design"],
    color: "cyan",
  },
];

function Learn() {
  return (
    <div className="learn-page">
      <header className="learn-hero">
        <span className="section-label">CODEBUILDERS LEARNING HUB</span>

        <h1>
          Learn to Code.
          <br />
          <span>Build Your Future.</span>
        </h1>

        <p>
          Explore programming languages, follow structured roadmaps,
          and develop the skills needed to become a professional developer.
        </p>

        <div className="learn-stats">
          <div><strong>6</strong><span>Learning Paths</span></div>
          <div><strong>3</strong><span>Skill Levels</span></div>
          <div><strong>∞</strong><span>Possibilities</span></div>
        </div>
      </header>

      <section className="learn-catalog">
        <div className="catalog-heading">
          <div>
            <span className="section-label">EXPLORE YOUR PATH</span>
            <h2>Choose What to <span>Learn</span></h2>
          </div>
          <p>Start from the basics or sharpen your existing skills.</p>
        </div>

        <div className="learning-grid">
          {paths.map((path, index) => (
            <article className={`learning-card ${path.color}`} key={path.name}>
              <div className="learning-card-top">
                <span className="path-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="path-level">{path.level}</span>
              </div>

              <h3>{path.name}</h3>
              <p>{path.description}</p>

              <div className="topic-heading">ROADMAP INCLUDES</div>

              <ul>
                {path.topics.map((topic) => (
                  <li key={topic}>
                    <span>✓</span> {topic}
                  </li>
                ))}
              </ul>

              <button
  className="learning-button"
  onClick={() => {
    if (path.name === "Java") {
      window.location.href = "/learn/java";
    } else {
      alert(`${path.name} course coming soon!`);
    }
  }}
>
  Explore Roadmap <span>→</span>
</button>
            </article>
          ))}
        </div>
      </section>

      <section className="learn-bottom">
        <span className="section-label">YOUR JOURNEY STARTS HERE</span>
        <h2>Don't just learn code.<br /><span>Build something with it.</span></h2>
        <a href="/#practice" className="primary-btn">Start Practicing →</a>
      </section>
    </div>
  );
}

export default Learn;
