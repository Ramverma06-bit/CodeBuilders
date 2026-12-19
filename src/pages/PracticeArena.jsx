import { useMemo, useState } from "react";
import "./PracticeArena.css";
import { api, getToken } from "../auth";

const challenges = [
  { id: 1, title: "Reverse a String", level: "Easy", language: "Java", points: 10,
    prompt: "Write a program that reads a word and prints it in reverse order.",
    example: "Input: hello\nOutput: olleh",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String word = sc.nextLine();\n        // Your solution here\n        sc.close();\n    }\n}`,
    hint: "Use StringBuilder and its reverse() method." },
  { id: 2, title: "Two Sum", level: "Medium", language: "Python", points: 25,
    prompt: "Given an integer array and a target, return the indices of two numbers that add up to the target. Assume exactly one solution.",
    example: "Input: nums = [2, 7, 11, 15], target = 9\nOutput: [0, 1]",
    starter: `def two_sum(nums, target):\n    # Return the two indices\n    pass\n\nprint(two_sum([2, 7, 11, 15], 9))`,
    hint: "Store previously seen values and their indices in a dictionary." },
  { id: 3, title: "Find the Largest Element", level: "Easy", language: "C", points: 10,
    prompt: "Read n integers and print the largest number in the array.",
    example: "Input: 5\n3 9 2 7 4\nOutput: 9",
    starter: `#include <stdio.h>\n\nint main(void) {\n    int n;\n    scanf(\"%d\", &n);\n    // Read values and find maximum\n    return 0;\n}`,
    hint: "Initialize the maximum with the first value, then compare each remaining value." },
  { id: 4, title: "Balanced Brackets", level: "Hard", language: "JavaScript", points: 40,
    prompt: "Return true if every opening bracket in a string has a matching closing bracket in the correct order. Support (), {}, and [].",
    example: "Input: \"{[()]}\"\nOutput: true",
    starter: `function isBalanced(text) {\n  // Use a stack to track opening brackets\n  return false;\n}\n\nconsole.log(isBalanced(\"{[()] }\"));`,
    hint: "Use a stack. Each closing bracket should match the most recent opening bracket." },
];

function PracticeArena() {
  const [difficulty, setDifficulty] = useState("All");
  const [language, setLanguage] = useState("All");
  const [selectedId, setSelectedId] = useState(1);
  const [code, setCode] = useState(challenges[0].starter);
  const [output, setOutput] = useState("Choose a challenge, write code, then press Run Code.");
  const [runLanguage, setRunLanguage] = useState(challenges[0].language);
  const [stdin, setStdin] = useState("");
  const [running, setRunning] = useState(false);
  const [hintVisible, setHintVisible] = useState(false);
  const [completed, setCompleted] = useState(() => JSON.parse(localStorage.getItem("cb-practice-completed") || "[]"));

  const filtered = useMemo(() => challenges.filter(c =>
    (difficulty === "All" || c.level === difficulty) &&
    (language === "All" || c.language === language)
  ), [difficulty, language]);
  const challenge = challenges.find(c => c.id === selectedId) || filtered[0] || challenges[0];

  function chooseChallenge(item) {
    setSelectedId(item.id);
    setCode(item.starter);
    setOutput("Challenge loaded. Read the task and write your solution.");
    setHintVisible(false);
  }

  async function runCode() {
    if (!code.trim()) { setOutput("Enter code first."); return; }
    setRunning(true); setOutput("Submitting to compiler…");
    try {
      const response = await fetch("/api/execute", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, language: runLanguage, stdin })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Compiler request failed.");
      setOutput([`Status: ${result.status}`, result.stdout ? `\\nOutput:\\n${result.stdout}` : "",
        result.stderr ? `\\nRuntime errors:\\n${result.stderr}` : "",
        result.compile_output ? `\\nCompile errors:\\n${result.compile_output}` : "",
        result.message ? `\\nMessage: ${result.message}` : "",
        result.time ? `\\nExecution time: ${result.time}s` : "",
        result.memory ? `\\nMemory: ${result.memory} KB` : ""].join("") || "Finished with no output.");
    } catch (error) {
      setOutput(`Compiler error: ${error.message}\\n\\nCheck backend startup and Judge0 endpoint availability.`);
    } finally { setRunning(false); }
  }

  async function markComplete() {
    const next = [...new Set([...completed, challenge.id])];
    setCompleted(next);
    localStorage.setItem("cb-practice-completed", JSON.stringify(next));
    if (getToken()) {
      try { const saved = await api("/api/progress/complete", { method: "POST", body: JSON.stringify({ challengeId: challenge.id, title: challenge.title }) }); setOutput(saved.message); }
      catch (error) { setOutput(error.message); }
    } else { setOutput("Challenge marked locally. Sign in to save progress and earn leaderboard points."); }
  }

  return (
    <main className="arena-page">
      <header className="arena-header">
        <a href="/" className="arena-brand">&lt;/&gt; Code<span>Builders</span></a>
        <nav><a href="/learn">Learning Hub</a><a href="/">Home</a></nav>
      </header>
      <section className="arena-hero">
        <span className="section-label">CODING PRACTICE ARENA</span>
        <h1>Practice. <span>Debug.</span> Level Up.</h1>
        <p>Build problem-solving confidence with curated coding challenges.</p>
        <div className="arena-progress"><strong>{completed.length}/{challenges.length}</strong><span>Challenges completed</span><div><i style={{width: `${completed.length / challenges.length * 100}%`}} /></div></div>
      </section>
      <section className="arena-layout">
        <aside className="arena-sidebar">
          <div className="arena-filters">
            <label>Difficulty<select value={difficulty} onChange={e => setDifficulty(e.target.value)}><option>All</option><option>Easy</option><option>Medium</option><option>Hard</option></select></label>
            <label>Language<select value={language} onChange={e => setLanguage(e.target.value)}><option>All</option><option>Java</option><option>Python</option><option>C</option><option>JavaScript</option></select></label>
          </div>
          <h3>Challenges <span>{filtered.length}</span></h3>
          {filtered.map(item => <button key={item.id} className={`challenge-select ${challenge.id === item.id ? "active" : ""}`} onClick={() => chooseChallenge(item)}>
            <strong>{item.title}</strong><span>{item.language} · {item.level} · {item.points} XP</span>{completed.includes(item.id) && <em>✓ Completed</em>}
          </button>)}
          {!filtered.length && <p>No challenges match these filters.</p>}
        </aside>
        <div className="arena-main">
          <article className="problem-panel">
            <div className="problem-meta"><span>{challenge.language}</span><span className={challenge.level.toLowerCase()}>{challenge.level}</span><span>{challenge.points} XP</span></div>
            <h2>{challenge.title}</h2><p>{challenge.prompt}</p>
            <h4>Example</h4><pre>{challenge.example}</pre>
            <button className="hint-button" onClick={() => setHintVisible(!hintVisible)}>{hintVisible ? "Hide Hint" : "Show Hint"}</button>
            {hintVisible && <p className="hint-text">{challenge.hint}</p>}
          </article>
          <section className="editor-panel">
            <div className="editor-toolbar"><strong>Code Editor</strong><label>Language <select value={runLanguage} onChange={e => setRunLanguage(e.target.value)}><option>Java</option><option>Python</option><option>C</option><option>C++</option><option>JavaScript</option></select></label></div>
            <textarea spellCheck="false" aria-label="Code editor" value={code} onChange={e => setCode(e.target.value)} />
            <label className="stdin-label">Program input (stdin)<textarea className="stdin-box" value={stdin} onChange={e => setStdin(e.target.value)} placeholder="Input for Scanner, input(), scanf(), etc." /></label><div className="editor-actions"><button className="check-button" disabled={running} onClick={runCode}>{running ? "Running…" : "▶ Run Code"}</button><button className="complete-button" onClick={markComplete}>Mark Completed</button></div>
            <div className="output-panel"><strong>Compiler Output</strong><pre>{output}</pre></div>
          </section>
        </div>
      </section>
      <footer className="arena-footer">CodeBuilders · Learn by building, improve by practicing.</footer>
    </main>
  );
}
export default PracticeArena;
