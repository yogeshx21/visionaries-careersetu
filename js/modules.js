// ===== Profile + 7 working modules (sab browser me chalte hain, backend nahi chahiye) =====
const SK=["Python","Java","C/C++","JavaScript","HTML/CSS","SQL","Machine Learning","Data Analysis","Networking","Communication","Problem Solving","Cloud"];
const CAREERS={
 "Software Developer":{req:["Java","Python","C/C++","SQL","Problem Solving"],path:["Master one language (Java or Python)","Solve 150+ DSA problems","Learn OOP, DBMS, OS basics","Build 2 projects and put them on GitHub","Practice mock interviews"]},
 "Web Developer":{req:["HTML/CSS","JavaScript","SQL","Problem Solving"],path:["HTML, CSS and responsive design","JavaScript and DOM","React or similar framework","Backend basics: Node/Flask + database","Deploy 2 full projects"]},
 "Data Scientist":{req:["Python","Machine Learning","Data Analysis","SQL"],path:["Python, NumPy, Pandas","Statistics and SQL","Machine Learning with scikit-learn","Do 2 Kaggle projects","Learn dashboards (Power BI/Streamlit)"]},
 "AI/ML Engineer":{req:["Python","Machine Learning","Problem Solving","Cloud"],path:["Python and maths for ML","Classical ML algorithms","Deep learning (PyTorch/TensorFlow)","Build and deploy a model as an API","Read papers, publish a project"]},
 "Network Engineer":{req:["Networking","Cloud","Problem Solving"],path:["OSI/TCP-IP and subnetting","Routing and switching labs","Get CCNA-level skills","Network security basics","Cloud networking (AWS/Azure)"]},
 "Cloud/DevOps Engineer":{req:["Cloud","Networking","Python","Problem Solving"],path:["Linux and shell scripting","Git, Docker","CI/CD pipelines","One cloud platform (AWS/Azure)","Kubernetes basics and a deployed project"]}};
const get=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}};
const put=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
let ME=null;const P=()=>ME&&ME.profile;
function saveProfile(o){ME.profile=o;const u=get("vusers",{});u[ME.email].profile=o;put("vusers",u);sfx("ok");if(location.hash!=="#settings")location.hash="#dash"}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const pan=$("#panel"),pb=$("#pbody"),pt=$("#ptitle");

// ---------- Profile ----------
function showWho(){const p=P();$("#who").textContent=p?"— "+p.name:""}
function openProfile(){
  const p=P()||{};
  $("#pf_goal").innerHTML=Object.keys(CAREERS).map(c=>`<option>${c}</option>`).join("");
  $("#pf_name").value=p.name||"";$("#pf_branch").value=p.branch||"CSE";$("#pf_sem").value=p.sem||"5";$("#pf_goal").value=p.goal||"Software Developer";
  $("#pf_skills").innerHTML=SK.map(s=>`<label class="chip"><input type="checkbox" value="${s}" ${(p.skills||[]).includes(s)?"checked":""}>${s}</label>`).join("");
  $("#profModal").hidden=false;
}
$("#pf_save").onclick=()=>{
  const name=$("#pf_name").value.trim(); if(!name){$("#pf_name").focus();return}
  saveProfile({name,branch:$("#pf_branch").value,sem:$("#pf_sem").value,goal:$("#pf_goal").value,skills:[...$$("#pf_skills input:checked")].map(i=>i.value)});
  $("#profModal").hidden=true;showWho();
};
$("#editProf").onclick=openProfile;

// ---------- Panel ----------
function openModule(i){
  if(!ME){startFlow();return}
  if(!P()){openProfile();return}
  pt.textContent=I18N[st.lang||"en"].m[i];pb.innerHTML="";MODS[i](pb);pan.hidden=false;
}
$("#pclose").onclick=()=>pan.hidden=true;
document.addEventListener("keydown",e=>{if(e.key==="Escape")pan.hidden=true});

// ---------- 1. Admission Assistant ----------
const FAQ=[
 [["eligib","criteria","qualif"],"Sample answer: B.E./B.Tech needs 12th with Physics, Chemistry, Maths and a valid CET/JEE score. Put your college's exact cutoff in js/modules.js."],
 [["fee","cost","tuition"],"Sample answer: tuition depends on branch and category. Scholarships can reduce it. Replace this with your college's fee table."],
 [["document","certificate","paper"],"Usually needed: 10th and 12th marksheets, CET/JEE scorecard, leaving certificate, Aadhaar, passport photos, and caste/income certificates if applicable."],
 [["date","deadline","last"],"Admission dates change every year. Check the official CET cell website for the current CAP round schedule."],
 [["hostel"],"Hostel is allotted after admission is confirmed. Carry your admission receipt when applying."],
 [["scholar"],"You can apply for the post-matric scholarship on mahadbt.maharashtra.gov.in with your income and caste certificates."]];
function adm(el){
  el.innerHTML=`<div id="chat" class="chat"></div><div class="inline"><input id="q" placeholder="Ask about eligibility, fees, documents, dates, hostel, scholarship"><button class="btn primary" id="send">Send</button></div>`;
  const chat=$("#chat");
  const say=(t,me)=>{const d=document.createElement("div");d.className="msg"+(me?" me":"");d.textContent=t;chat.append(d);chat.scrollTop=chat.scrollHeight};
  say("Hi "+P().name+"! I can answer common admission questions. Ask me anything.");
  const go=()=>{const v=$("#q").value.trim();if(!v)return;say(v,1);$("#q").value="";
    const hit=FAQ.find(f=>f[0].some(k=>v.toLowerCase().includes(k)));
    say(hit?hit[1]:"I don't have that yet. Try: eligibility, fees, documents, dates, hostel or scholarship.")};
  $("#send").onclick=go;$("#q").onkeydown=e=>{if(e.key==="Enter")go()};
}

// ---------- 2. Student Management ----------
function stu(el){
  el.innerHTML=`<div class="inline"><input id="sn" placeholder="Subject"><input id="sa" type="number" placeholder="Attended"><input id="stt" type="number" placeholder="Total lectures"><input id="sm" type="number" placeholder="Marks /100"><button class="btn primary" id="sadd">Add</button></div><div id="slist"></div>`;
  const draw=()=>{const L=get("vsub",[]);
    $("#slist").innerHTML=L.length?`<table><tr><th>Subject</th><th>Attendance</th><th>Marks</th><th></th></tr>${L.map((s,i)=>{const a=Math.round(s.a/s.t*100);return `<tr><td>${esc(s.n)}</td><td class="${a<75?"bad":"ok"}">${a}% ${a<75?"(low)":""}</td><td>${s.m}</td><td><button data-d="${i}">✕</button></td></tr>`}).join("")}</table>`:"<p class='mut'>No subjects yet. Add your first one above.</p>"};
  $("#sadd").onclick=()=>{const n=$("#sn").value.trim(),a=+$("#sa").value,t=+$("#stt").value,m=+$("#sm").value;
    if(!n||!t||a>t)return;const L=get("vsub",[]);L.push({n,a,t,m});put("vsub",L);["sn","sa","stt","sm"].forEach(i=>$("#"+i).value="");draw()};
  el.onclick=e=>{const d=e.target.dataset.d;if(d!==undefined){const L=get("vsub",[]);L.splice(+d,1);put("vsub",L);draw()}};
  draw();
}

// ---------- 3. Performance Prediction ----------
function pred(el){
  const L=get("vsub",[]);const att=L.length?Math.round(L.reduce((x,s)=>x+s.a,0)/L.reduce((x,s)=>x+s.t,0)*100):"";const mk=L.length?Math.round(L.reduce((x,s)=>x+s.m,0)/L.length):"";
  el.innerHTML=`<p class="mut">Filled from Student Management if you added subjects.</p><div class="form"><label>Attendance %<input id="pa" type="number" value="${att}"></label><label>Average marks %<input id="pm" type="number" value="${mk}"></label><label>Study hours per day<input id="ph" type="number" value="2"></label><label>Backlogs<input id="pb2" type="number" value="0"></label></div><button class="btn primary" id="pgo">Predict</button><div id="pout"></div>`;
  $("#pgo").onclick=()=>{const a=+$("#pa").value,m=+$("#pm").value,h=+$("#ph").value,b=+$("#pb2").value;
    const s=Math.max(0,Math.min(100,Math.round(m*.5+a*.3+Math.min(h,6)/6*20-b*5)));
    const g=s>=75?"Distinction":s>=60?"First class":s>=45?"Pass":"At risk";const weak=[["attendance",a/100],["marks",m/100],["study time",h/6]].sort((x,y)=>x[1]-y[1])[0][0];
    $("#pout").innerHTML=`<div class="bar"><i style="width:${s}%"></i></div><h3>Predicted score ${s}/100: ${g}</h3><p>Weakest area: <b>${weak}</b>. ${s<45?"High risk. Talk to your mentor now and fix attendance first.":"Improve "+weak+" to move up a grade."}</p><p class="mut">This is a simple rule-based estimate, not a guarantee.</p>`};
}

// ---------- 4. Resume Analyzer ----------
function res(el){
  el.innerHTML=`<label>Paste your resume text<textarea id="rt" rows="8"></textarea></label><label>Paste job description (optional)<textarea id="rj" rows="4"></textarea></label><button class="btn primary" id="rgo">Analyze</button><div id="rout"></div>`;
  $("#rgo").onclick=()=>{const r=$("#rt").value.toLowerCase(),jd=$("#rj").value.toLowerCase();if(r.length<30)return;
    const w=r.split(/\s+/).length,secs=["education","skills","project","experience","achievement","certif"],found=secs.filter(s=>r.includes(s));
    const mail=/\S+@\S+\.\S+/.test(r),ph=/\d{10}/.test(r.replace(/[\s-]/g,""));
    let kws;if(jd){const stop="with and the for have will your from that this experience work years skills ability should must knowledge good strong role team".split(" "),f={};
      jd.match(/[a-z+#.]{4,}/g).forEach(x=>{if(!stop.includes(x))f[x]=(f[x]||0)+1});kws=Object.keys(f).sort((a,b)=>f[b]-f[a]).slice(0,25)}else kws=SK.map(s=>s.toLowerCase());
    const hit=kws.filter(k=>r.includes(k)),miss=kws.filter(k=>!r.includes(k)).slice(0,8);
    const sc=Math.round(found.length/secs.length*30+(mail?5:0)+(ph?5:0)+(w>=250&&w<=900?15:w>=120?8:0)+45*hit.length/kws.length);
    const tips=[];if(!mail)tips.push("Add an email address");if(!ph)tips.push("Add a 10-digit phone number");secs.filter(s=>!found.includes(s)).forEach(s=>tips.push("Add a '"+s+"' section"));
    if(w<250)tips.push("Resume is short ("+w+" words). Add project details with numbers");if(w>900)tips.push("Resume is too long. Keep it to 1 page");
    $("#rout").innerHTML=`<div class="bar"><i style="width:${sc}%"></i></div><h3>ATS score ${sc}/100</h3><p><b>Missing keywords:</b> ${miss.length?miss.map(esc).join(", "):"none"}</p><ul>${tips.map(t=>`<li>${esc(t)}</li>`).join("")||"<li>Looks solid. Tailor it for each job.</li>"}</ul>`};
}

// ---------- 5. Career Recommendation ----------
function car(el){
  const have=P().skills,rows=Object.entries(CAREERS).map(([n,c])=>{const m=c.req.filter(s=>have.includes(s));return{n,p:Math.round(m.length/c.req.length*100),miss:c.req.filter(s=>!have.includes(s))}}).sort((a,b)=>b.p-a.p);
  el.innerHTML=(have.length?"":"<p class='bad'>Your profile has no skills. Tap Edit in Settings and tick your skills.</p>")+rows.map(r=>`<div class="item"><b>${r.n}</b> <span class="mut">${r.p}% match</span><div class="bar"><i style="width:${r.p}%"></i></div><small>${r.miss.length?"Skill gap: "+r.miss.join(", "):"You have all core skills."}</small></div>`).join("");
}

// ---------- 6. Learning Path ----------
function path(el){
  const draw=c=>{const done=get("vpath",{})[c]||[],steps=CAREERS[c].path,pc=Math.round(done.length/steps.length*100);
    $("#plist").innerHTML=`<div class="bar"><i style="width:${pc}%"></i></div><p class="mut">${pc}% complete</p>`+steps.map((s,i)=>`<label class="chip wide"><input type="checkbox" data-s="${i}" ${done.includes(i)?"checked":""}>${i+1}. ${s}</label>`).join("")};
  el.innerHTML=`<label>Target career<select id="pc">${Object.keys(CAREERS).map(c=>`<option ${c===P().goal?"selected":""}>${c}</option>`).join("")}</select></label><div id="plist"></div>`;
  $("#pc").onchange=()=>draw($("#pc").value);
  el.onchange=e=>{const s=e.target.dataset.s;if(s===undefined)return;const c=$("#pc").value,all=get("vpath",{}),a=new Set(all[c]||[]);e.target.checked?a.add(+s):a.delete(+s);all[c]=[...a];put("vpath",all);draw(c)};
  draw($("#pc").value);
}

// ---------- 7. Interview Prep ----------
const Q=[["HR","Tell me about yourself."],["HR","Why should we hire you?"],["HR","Describe a time you worked in a team."],["HR","What is your biggest weakness?"],["Technical","What is the difference between a process and a thread?"],["Technical","What is normalization in DBMS?"],["Technical","Explain OOP concepts with an example."],["Technical","What is the difference between TCP and UDP?"]];
function intv(el){
  let q=0;
  el.innerHTML=`<h3 id="iq"></h3><textarea id="ia" rows="6" placeholder="Type your answer here"></textarea><div class="inline"><button class="btn primary" id="ieval">Get feedback</button><button class="btn ghost" id="inext">Next question</button></div><div id="iout"></div>`;
  const show=()=>{$("#iq").textContent=`[${Q[q][0]}] ${Q[q][1]}`;$("#ia").value="";$("#iout").innerHTML=""};
  $("#inext").onclick=()=>{q=(q+1)%Q.length;show()};
  $("#ieval").onclick=()=>{const a=$("#ia").value.toLowerCase(),w=a.split(/\s+/).filter(Boolean).length;if(!w)return;
    const hits=["example","project","because","result","learned","team","for instance"].filter(k=>a.includes(k)).length+(/\d/.test(a)?1:0);
    const sc=Math.min(100,Math.round(Math.min(w,60)/60*60+hits*8)),tips=[];
    if(w<30)tips.push("Too short. Aim for 40 to 80 words.");if(!hits)tips.push("Add a real example, project or number.");if(w>150)tips.push("Too long. Keep it crisp.");
    $("#iout").innerHTML=`<div class="bar"><i style="width:${sc}%"></i></div><h3>Confidence score ${sc}/100</h3><ul>${tips.map(t=>`<li>${t}</li>`).join("")||"<li>Good structure. Practise saying it aloud.</li>"}</ul>`};
  show();
}
const MODS=[adm,stu,pred,res,car,path,intv];
showWho();
