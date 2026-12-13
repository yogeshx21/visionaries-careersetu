const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const ICONS=["🎓","🗂️","📈","📄","🧭","🛤️","🎤"],COLORS=["#1f8bff","#2de2a6","#ffb020","#ff6b8b","#8b7bff","#19d3ff","#ff7a45"];
const st=Object.assign({lang:"en",theme:"dark",sound:true,font:"16",motion:true},JSON.parse(localStorage.getItem("vis")||"{}"));
const save=()=>localStorage.setItem("vis",JSON.stringify(st));

// ---- sound effects (Web Audio, koi file nahi chahiye) ----
let AC;
function tone(f,d=.08,type="sine",v=.06,t0=0){const t=AC.currentTime+t0,o=AC.createOscillator(),g=AC.createGain();
  o.type=type;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d)}
const SFX={click:()=>{tone(520,.07,"triangle");tone(780,.06,"sine",.04,.04)},hover:()=>tone(900,.035,"sine",.02),
 ok:()=>[523,659,784,1046].forEach((f,i)=>tone(f,.14,"sine",.06,i*.08)),err:()=>tone(150,.22,"sawtooth",.05),toggle:()=>tone(700,.05,"square",.03)};
function sfx(n){if(!st.sound)return;try{AC=AC||new AudioContext();if(AC.state==="suspended")AC.resume();SFX[n]()}catch(e){}}
document.addEventListener("pointerdown",e=>{if(e.target.closest("button,a,select,.chip,.pill"))sfx("click")});
let lastCard;document.addEventListener("mouseover",e=>{const c=e.target.closest(".card");if(c&&c!==lastCard)sfx("hover");lastCard=c});

// ---- language ----
const t=k=>(I18N[st.lang]||I18N.en)[k]||I18N.en[k]||k;
function renderCards(){const L=I18N[st.lang]||I18N.en;
  const h=L.m.map((n,i)=>`<button class="card" style="--c:${COLORS[i]}" data-i="${i}"><span class="ic">${ICONS[i]}</span><h3>${n}</h3><p>${L.d[i]}</p></button>`).join("");
  $("#featureGrid").innerHTML=h;$("#moduleGrid").innerHTML=h}
function applyLang(){document.documentElement.lang=st.lang==="hinglish"?"en":st.lang;
  $$("[data-i18n]").forEach(el=>el.textContent=t(el.dataset.i18n));renderCards();$("#quickLang").value=st.lang;$("#setLang").value=st.lang}
function setLang(l){st.lang=l;save();applyLang()}
$$(".pill").forEach(b=>b.onclick=()=>setLang(b.dataset.l));
$("#quickLang").onchange=e=>setLang(e.target.value);$("#setLang").onchange=e=>setLang(e.target.value);

// ---- preferences ----
function applyPrefs(){const d=document.documentElement;d.dataset.theme=st.theme;d.style.setProperty("--fs",st.font+"px");
  document.body.classList.toggle("no-motion",!st.motion);$("#setTheme").value=st.theme;$("#setFont").value=st.font;
  $("#setSound").setAttribute("aria-checked",st.sound);$("#setMotion").setAttribute("aria-checked",st.motion);$("#quickSound").textContent=st.sound?"🔊":"🔇"}
$("#quickTheme").onclick=()=>{st.theme=st.theme==="dark"?"light":"dark";save();applyPrefs()};
$("#setTheme").onchange=e=>{st.theme=e.target.value;save();applyPrefs()};
$("#setFont").onchange=e=>{st.font=e.target.value;save();applyPrefs()};
$("#setSound").onclick=()=>{st.sound=!st.sound;save();applyPrefs();sfx("toggle")};
$("#quickSound").onclick=()=>{st.sound=!st.sound;save();applyPrefs();sfx("toggle")};
$("#setMotion").onclick=()=>{st.motion=!st.motion;save();applyPrefs()};

// ---- routing ----
function route(){const h=(location.hash||"#home").slice(1),id=["home","dash","settings"].includes(h)?h:"home";
  $$(".view").forEach(v=>v.classList.toggle("active",v.id===id));if(h!=="features")scrollTo(0,0);
  if(h==="features"){$("#home").classList.add("active");$("#features").scrollIntoView()}}
addEventListener("hashchange",route);
document.addEventListener("click",e=>{const c=e.target.closest(".card");if(c)openModule(+c.dataset.i)});
applyPrefs();applyLang();route();
addEventListener("load",()=>setTimeout(()=>$("#loader").classList.add("off"),900));
