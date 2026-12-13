// Local login/signup (browser me save hota hai, demo ke liye). Report download bhi yahin hai.
const hashPw=async s=>crypto.subtle?[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,"0")).join(""):btoa(unescape(encodeURIComponent(s)));
function loadMe(){const e=get("vsess",null),u=get("vusers",{});ME=e&&u[e]?{email:e,profile:u[e].profile||null}:null;showWho();$("#authBtn").textContent=ME?"Logout":"Sign in"}
let mode="in";
function authUI(){$("#authTitle").textContent=mode==="in"?"Sign in":"Create your account";$("#au_go").textContent=mode==="in"?"Sign in":"Sign up";
  $("#au_sw").textContent=mode==="in"?"Create an account":"I already have an account";$("#au_err").textContent=""}
function startFlow(){if(!ME){mode="in";authUI();$("#authModal").hidden=false}else if(!ME.profile)openProfile();else location.hash="#dash"}
$("#startBtn").onclick=startFlow;$("#startBtn2").onclick=startFlow;
$("#authBtn").onclick=()=>{if(ME){localStorage.removeItem("vsess");loadMe();location.hash="#home"}else startFlow()};
$("#au_sw").onclick=e=>{e.preventDefault();mode=mode==="in"?"up":"in";authUI()};
$("#au_go").onclick=async()=>{
  const email=$("#au_email").value.trim().toLowerCase(),pw=$("#au_pw").value,u=get("vusers",{}),err=m=>{$("#au_err").textContent=m;sfx("err")};
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))return err("Enter a valid email");
  if(pw.length<6)return err("Password must be at least 6 characters");
  const h=await hashPw(pw);
  if(mode==="up"){if(u[email])return err("Email already registered. Sign in instead.");u[email]={h};put("vusers",u)}
  else if(!u[email]||u[email].h!==h)return err("Wrong email or password");
  put("vsess",email);$("#authModal").hidden=true;$("#au_pw").value="";sfx("ok");loadMe();startFlow();
};
$("#au_pw").onkeydown=e=>{if(e.key==="Enter")$("#au_go").click()};
document.addEventListener("keydown",e=>{if(e.key==="Escape")$("#authModal").hidden=true});
addEventListener("hashchange",()=>{if(location.hash==="#dash"&&!ME)startFlow()});

// ---- Download report: print dialog me "Save as PDF" chuno ----
$("#dl").onclick=()=>{
  if(!P()){startFlow();return}
  const p=P(),L=get("vsub",[]),done=get("vpath",{}),logo=new URL("assets/logo.png",location.href).href;
  const rows=Object.entries(CAREERS).map(([n,c])=>[n,Math.round(c.req.filter(s=>p.skills.includes(s)).length/c.req.length*100)]).sort((a,b)=>b[1]-a[1]);
  const w=window.open("","_blank");
  w.document.write(`<title>Report - ${esc(p.name)}</title><body style="font-family:sans-serif;max-width:700px;margin:30px auto"><img src="${logo}" width="90"><h1>Career Report: ${esc(p.name)}</h1>
  <p>${esc(ME.email)} | ${esc(p.branch)}, Semester ${esc(p.sem)} | Goal: ${esc(p.goal)}</p><p><b>Skills:</b> ${p.skills.map(esc).join(", ")||"none"}</p>
  <h2>Career match</h2><ul>${rows.map(r=>`<li>${r[0]}: ${r[1]}%</li>`).join("")}</ul>
  <h2>Subjects</h2>${L.length?`<table border=1 cellpadding=6 style="border-collapse:collapse"><tr><th>Subject</th><th>Attendance</th><th>Marks</th></tr>${L.map(s=>`<tr><td>${esc(s.n)}</td><td>${Math.round(s.a/s.t*100)}%</td><td>${s.m}</td></tr>`).join("")}</table>`:"<p>No subjects added.</p>"}
  <h2>Learning progress</h2><ul>${Object.entries(done).map(([c,a])=>`<li>${esc(c)}: ${a.length}/${CAREERS[c].path.length} steps</li>`).join("")||"<li>Not started</li>"}</ul>
  <p style="color:#666">Team Visionaries: Dream, Innovate, Build</p></body>`);
  w.document.close();setTimeout(()=>w.print(),500);
};
loadMe();
