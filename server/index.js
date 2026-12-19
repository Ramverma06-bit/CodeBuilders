import express from "express";
import cors from "cors";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
const app = express();
app.use(cors());
app.use(express.json({ limit: "60kb" }));
const PORT = process.env.PORT || 5000;
const JUDGE0_URL = (process.env.JUDGE0_URL || "https://ce.judge0.com").replace(/\/$/, "");
const JUDGE0_API_KEY = process.env.JUDGE0_API_KEY || "";
const LANGUAGES = { C: 50, "C++": 54, Java: 62, JavaScript: 63, Python: 71 };

const DB_PATH=path.join(process.cwd(),"server","data.json"); const SECRET=process.env.CODEBUILDERS_SECRET||"change-this-secret-before-deployment";
function dbread(){try{return JSON.parse(fs.readFileSync(DB_PATH,"utf8"))}catch{return {users:[],nextId:1}}} function dbwrite(d){fs.writeFileSync(DB_PATH,JSON.stringify(d,null,2))}
function passhash(p,s=crypto.randomBytes(16).toString("hex")){return s+":"+crypto.scryptSync(p,s,64).toString("hex")} function passcheck(p,v){let [s,h]=v.split(":");return crypto.timingSafeEqual(Buffer.from(h,"hex"),Buffer.from(crypto.scryptSync(p,s,64).toString("hex")))}
function token(u){let p=Buffer.from(JSON.stringify({id:u.id,exp:Date.now()+604800000})).toString("base64url");return p+"."+crypto.createHmac("sha256",SECRET).update(p).digest("base64url")}
function requireAuth(req,res,next){let [p,s]=(req.headers.authorization||"").replace(/^Bearer\s+/i,"").split(".");if(!p||!s||s!==crypto.createHmac("sha256",SECRET).update(p).digest("base64url"))return res.status(401).json({error:"Please sign in again."});try{let x=JSON.parse(Buffer.from(p,"base64url").toString());if(x.exp<Date.now())return res.status(401).json({error:"Session expired."});req.uid=x.id;next()}catch{return res.status(401).json({error:"Invalid session."})}}
function safe(u){return {id:u.id,name:u.name,email:u.email,points:u.points||0,completed:u.completed||[]}}
app.post("/api/auth/register",(req,res)=>{let {name,email,password}=req.body||{};if(!name?.trim()||!email?.trim()||typeof password!=="string")return res.status(400).json({error:"Name, email, and password required."});if(password.length<8||password.length>100||name.length>60)return res.status(400).json({error:"Name max 60 chars; password must be 8–100 characters."});let d=dbread(),e=email.trim().toLowerCase();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e))return res.status(400).json({error:"Invalid email."});if(d.users.some(u=>u.email===e))return res.status(409).json({error:"Email already registered."});let u={id:d.nextId++,name:name.trim(),email:e,passwordHash:passhash(password),points:0,completed:[]};d.users.push(u);dbwrite(d);res.status(201).json({token:token(u),user:safe(u)})});
app.post("/api/auth/login",(req,res)=>{let d=dbread(),e=String(req.body?.email||"").trim().toLowerCase(),u=d.users.find(x=>x.email===e);if(!u||!passcheck(String(req.body?.password||""),u.passwordHash))return res.status(401).json({error:"Email or password incorrect."});res.json({token:token(u),user:safe(u)})});
app.get("/api/auth/me",requireAuth,(req,res)=>{let u=dbread().users.find(x=>x.id===req.uid);if(!u)return res.status(404).json({error:"Account not found."});res.json({user:safe(u)})});
app.post("/api/progress/complete",requireAuth,(req,res)=>{let {challengeId,title}=req.body||{};if(!challengeId||!title)return res.status(400).json({error:"Challenge id and title required."});let d=dbread(),u=d.users.find(x=>x.id===req.uid);if(!u)return res.status(404).json({error:"Account not found."});u.completed||=[];if(!u.completed.includes(String(challengeId))){u.completed.push(String(challengeId));u.points=(u.points||0)+10}dbwrite(d);res.json({user:safe(u),message:"Saved! +10 points"})});
app.get("/api/leaderboard",(req,res)=>res.json({leaderboard:dbread().users.sort((a,b)=>(b.points||0)-(a.points||0)).slice(0,50).map((u,i)=>({rank:i+1,name:u.name,points:u.points||0,completed:u.completed?.length||0}))}));

app.get("/api/health", (_req, res) => res.json({ ok: true, message: "CodeBuilders compiler proxy is running" }));
app.post("/api/execute", async (req, res) => {
  const { code, language, stdin = "" } = req.body || {};
  if (typeof code !== "string" || !code.trim()) return res.status(400).json({ error: "Enter code first." });
  if (!LANGUAGES[language]) return res.status(400).json({ error: "Unsupported language." });
  if (code.length > 50000 || String(stdin).length > 10000) return res.status(413).json({ error: "Code/input exceeds allowed size." });
  try {
    const headers = { "Content-Type": "application/json" };
    if (JUDGE0_API_KEY) headers["X-Auth-Token"] = JUDGE0_API_KEY;
    const response = await fetch(`${JUDGE0_URL}/submissions?base64_encoded=false&wait=true`, {
      method: "POST", headers, body: JSON.stringify({ source_code: code, language_id: LANGUAGES[language],
        stdin: String(stdin), cpu_time_limit: 2, wall_time_limit: 5, memory_limit: 128000 })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) return res.status(response.status).json({ error: data.message || data.error || "Judge0 request failed. Check endpoint/key." });
    res.json({ status: data.status?.description || "Unknown", stdout: data.stdout || "", stderr: data.stderr || "",
      compile_output: data.compile_output || "", message: data.message || "", time: data.time || null, memory: data.memory || null });
  } catch (error) { res.status(502).json({ error: "Cannot connect to Judge0. Check network and JUDGE0_URL.", detail: error.message }); }
});

const EXTRA_PATH = path.join(process.cwd(), "server", "extras.json");
function extrasRead() { try { return JSON.parse(fs.readFileSync(EXTRA_PATH, "utf8")); } catch { return { projects: [], certificates: [] }; } }
function extrasWrite(data) { fs.writeFileSync(EXTRA_PATH, JSON.stringify(data, null, 2)); }
function requireAdmin(req, res, next) {
  const key = process.env.CODEBUILDERS_ADMIN_KEY;
  if (!key || req.headers["x-admin-key"] !== key) return res.status(403).json({ error: "Admin access denied. Set CODEBUILDERS_ADMIN_KEY in your environment and send it as X-Admin-Key." });
  next();
}
app.post("/api/projects", requireAuth, (req, res) => {
  const { title, description, githubUrl, demoUrl } = req.body || {};
  if (!title?.trim() || !description?.trim()) return res.status(400).json({ error: "Project title and description are required." });
  if (title.length > 100 || description.length > 2000) return res.status(400).json({ error: "Title or description is too long." });
  for (const url of [githubUrl, demoUrl].filter(Boolean)) {
    try { const parsed = new URL(url); if (!["http:", "https:"].includes(parsed.protocol)) throw new Error(); }
    catch { return res.status(400).json({ error: "Links must be valid http/https URLs." }); }
  }
  const data = extrasRead();
  const project = { id: crypto.randomUUID(), userId: req.uid, title: title.trim(), description: description.trim(), githubUrl: githubUrl || "", demoUrl: demoUrl || "", status: "pending", createdAt: new Date().toISOString() };
  data.projects.push(project); extrasWrite(data); res.status(201).json({ project, message: "Project submitted for review." });
});
app.get("/api/projects/mine", requireAuth, (req, res) => {
  res.json({ projects: extrasRead().projects.filter(p => p.userId === req.uid) });
});
app.get("/api/admin/overview", requireAdmin, (_req, res) => {
  const users = dbread().users.map(safe);
  const extras = extrasRead();
  res.json({ totalUsers: users.length, totalProjects: extras.projects.length, pendingProjects: extras.projects.filter(p => p.status === "pending").length, users, projects: extras.projects });
});
app.patch("/api/admin/projects/:id", requireAdmin, (req, res) => {
  const status = req.body?.status;
  if (!["approved", "rejected", "pending"].includes(status)) return res.status(400).json({ error: "Status must be approved, rejected, or pending." });
  const data = extrasRead(); const project = data.projects.find(p => p.id === req.params.id);
  if (!project) return res.status(404).json({ error: "Project not found." });
  project.status = status; extrasWrite(data); res.json({ project });
});
app.get("/api/certificates/eligibility", requireAuth, (req, res) => {
  const user = dbread().users.find(u => u.id === req.uid);
  const count = user?.completed?.length || 0;
  res.json({ eligible: count >= 5, completedChallenges: count, requiredChallenges: 5, certificateName: user?.name || "Learner", message: count >= 5 ? "Eligible for a practice completion certificate." : "Complete 5 challenges to unlock a certificate." });
});

app.listen(PORT, () => console.log(`CodeBuilders API listening at http://localhost:${PORT}`));
