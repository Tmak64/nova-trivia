
(function(){
"use strict";
var BANK=window.BANK||[], PACKS=window.PACKS||[];

/* ===== scoring ===== */
var magOf=function(p){ return Math.max(1,Math.min(15,1+3.2*Math.log(100/p)/Math.LN10)); };
var ptsOf=function(m){ return Math.round(1.6*m*m); };
var TIERS=[
  {max:4.2,name:"Dim",      col:"#f5c16c",size:64, bits:46, g:"○"},
  {max:6.5,name:"Bright",   col:"#ffac45",size:104,bits:105,g:"◉"},
  {max:9.2,name:"Blazing",  col:"#ff6b43",size:142,bits:180,g:"★"},
  {max:99, name:"Supernova",col:"#bfe3ff",size:184,bits:280,g:"✸"}
];
var tierIdx=function(m){ for(var i=0;i<TIERS.length;i++) if(m<TIERS[i].max) return i; return 3; };
var tierOf=function(m){ return TIERS[tierIdx(m)]; };
var LEVELS=[{n:"Stargazer",xp:0},{n:"Skywatcher",xp:700},{n:"Explorer",xp:2000},{n:"Voyager",xp:4200},
  {n:"Astronomer",xp:7500},{n:"Starchaser",xp:12000},{n:"Legend",xp:18000}];
var levelFor=function(xp){ var l=0; for(var i=0;i<LEVELS.length;i++) if(xp>=LEVELS[i].xp) l=i; return l; };
var secondsFor=function(l){ return 30+l*2; };
var hintsFor=function(l){ return 1+Math.floor(l/2); };
var RUN_LEN=7;

/* ===== catalogue index ===== */
var norm=function(s){ return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"")
  .replace(/&/g," and ").replace(/[^a-z0-9+#\s]/g," ")
  .replace(/\b(the|a|an|mount|mt)\b/g," ").replace(/\s+/g," ").trim(); };
var lev=function(a,b){
  if(a===b) return 0; if(Math.abs(a.length-b.length)>3) return 9;
  var prev=[],i,j; for(j=0;j<=b.length;j++) prev[j]=j;
  for(i=1;i<=a.length;i++){ var cur=[i];
    for(j=1;j<=b.length;j++) cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a.charAt(i-1)===b.charAt(j-1)?0:1));
    prev=cur; }
  return prev[b.length];
};
BANK.forEach(function(q,qi){
  q.id="q"+qi; q.index={}; q.keys=[];
  q.a.forEach(function(row){
    var o={name:row[0],base:row[1]}; row.o=o;
    var keys=[row[0]].concat(row[2]?row[2].split("|"):[]);
    keys.forEach(function(k){ var nk=norm(k); q.index[nk]=o; q.keys.push(nk); });
  });
});
var packOf=function(id){ for(var i=0;i<PACKS.length;i++) if(PACKS[i].id===id) return PACKS[i]; return PACKS[0]; };
var questionsIn=function(pack){ return pack==="all"?BANK.slice():BANK.filter(function(q){return q.p===pack;}); };

/* ===== live rarity ===== */
var STATS={};                       /* qid -> {counts:{name:n}, total:n} */
var pctOf=function(q,o){
  var s=STATS[q.id];
  if(s&&s.total>=20){
    var obs=Math.max(0.01,((s.counts[o.name]||0)/s.total)*100);
    var w=Math.min(1,s.total/300);
    return {pct:o.base*(1-w)+obs*w, live:w>=0.3, n:s.total};
  }
  return {pct:o.base, live:false, n:s?s.total:0};
};
var scoreOf=function(q,o){
  var r=pctOf(q,o), m=magOf(r.pct);
  return {pct:r.pct, live:r.live, mag:m, pts:ptsOf(m)};
};
var sortedOf=function(q){
  return q.a.map(function(r){ var s=scoreOf(q,r.o); return {name:r.o.name,pct:s.pct,mag:s.mag,pts:s.pts}; })
            .sort(function(x,y){ return y.pct-x.pct; });
};

/* ===== matching: accept close, suggest near, reject far ===== */
var match=function(q,raw){
  var k=norm(raw); if(!k) return {kind:"none"};
  if(q.index[k]) return {kind:"exact",hit:q.index[k]};
  var best=null,bd=99,bk="";
  for(var i=0;i<q.keys.length;i++){
    var key=q.keys[i];
    if(Math.abs(key.length-k.length)>3) continue;
    var d=lev(k,key);
    if(d<bd){ bd=d; best=q.index[key]; bk=key; }
  }
  if(best){
    var tol=k.length>=9?2:(k.length>=4?1:0);
    if(bd<=tol) return {kind:"fixed",hit:best,typed:raw};
    if(bd<=3&&k.length>=5) return {kind:"maybe",hit:best};
  }
  if(k.length>=4){
    for(var j=0;j<q.keys.length;j++){
      var key2=q.keys[j];
      if(key2.length>k.length&&key2.indexOf(k)===0) return {kind:"maybe",hit:q.index[key2]};
    }
  }
  return {kind:"none"};
};

/* ===== local profile ===== */
var KEY="nova.v1";
var blank=function(){ return {xp:0,runs:0,best:0,points:0,rare:null,seen:[],motion:null,
  nick:"",pack:"all",daily:"",groups:[]}; };
var P=blank();
var loadLocal=function(){ try{ var r=localStorage.getItem(KEY);
  if(r){ var o=JSON.parse(r); if(o&&typeof o.xp==="number") P=Object.assign(blank(),o); } }catch(e){} };
var saveLocal=function(){ try{ localStorage.setItem(KEY,JSON.stringify(P)); }catch(e){} };

/* ===== backend: REST when self-hosted, artifact db when run inside Claude ===== */
var NET={mode:"local",msg:"",ready:false};
var today=function(){ var d=new Date(); return d.getFullYear()+"-"+
  String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); };
var netBanner=function(){ var el=$("netHint"); el.textContent=NET.msg||""; el.classList.toggle("on",!!NET.msg); };

var deviceId=function(){
  var k="nova.device", v=null;
  try{ v=localStorage.getItem(k); }catch(e){}
  if(!v||!/^[A-Za-z0-9_-]{8,64}$/.test(v)){
    v=""; var A="abcdefghijklmnopqrstuvwxyz0123456789";
    for(var i=0;i<24;i++) v+=A[Math.floor(Math.random()*A.length)];
    try{ localStorage.setItem(k,v); }catch(e){}
  }
  return v;
};

/* --- REST (self-hosted) --- */
function RestBackend(){
  var dev=deviceId();
  var call=function(path,opts){
    return fetch(path,Object.assign({headers:{"content-type":"application/json"}},opts||{}))
      .then(function(r){ return r.json().then(function(j){ if(!r.ok) throw new Error(j.error||"Request failed"); return j; }); });
  };
  this.name="rest";
  this.connect=function(){
    return call("/api/bootstrap?deviceId="+encodeURIComponent(dev)).then(function(j){
      NET.ready=true; NET.msg="";
      return {stats:j.stats||{}, player:j.player||null, groups:j.groups||[]};
    });
  };
  this.submitRun=function(run){
    return call("/api/run",{method:"POST",body:JSON.stringify({
      deviceId:dev, nick:run.nick, mode:run.mode, pack:run.pack, answers:run.answers })});
  };
  this.setNick=function(nick){ return call("/api/nick",{method:"POST",
    body:JSON.stringify({deviceId:dev,nick:nick})}); };
  this.board=function(kind){ return call("/api/leaderboard?kind="+kind).then(function(j){ return j.rows||[]; }); };
  this.groupCreate=function(name){ return call("/api/group",{method:"POST",
    body:JSON.stringify({deviceId:dev,name:name})}); };
  this.groupJoin=function(code){ return call("/api/group/join",{method:"POST",
    body:JSON.stringify({deviceId:dev,code:code})}); };
  this.groupBoard=function(code){ return call("/api/group/"+encodeURIComponent(code)); };
  this.bumpStat=function(){ /* the server counts answers when the run is submitted */ };
  this.isMe=function(id){ return id===dev; };
}

/* --- Claude artifact database --- */
function ArtifactBackend(db,user){
  var uid=null, canWrite=null;
  this.name="artifact";
  this.connect=function(){
    return Promise.all([user?user.id():null, user?user.can("data.write"):null]).then(function(x){
      uid=x[0]; canWrite=x[1];
      if(!uid){ NET.msg="No account on this page: scores stay on this device."; return {stats:{},player:null,groups:[]}; }
      if(canWrite===false) NET.msg="You have view-only access here, so scores are not posted to the board.";
      NET.ready=true;
      return Promise.all([
        db.collection("stats").limit(200).get(),
        db.doc("players/"+uid).get()
      ]).then(function(r){
        var stats={};
        r[0].docs.forEach(function(d){
          var v=d.data()||{}, c=v.counts||{}, t=0;
          for(var k in c) t+=c[k]||0;
          stats[d.id]={counts:c,total:t};
        });
        var pv=r[1].exists?(r[1].data()||{}):null;
        return {stats:stats, groups:(pv&&pv.groups||[]).map(function(c){return {code:c,name:c};}),
          player:pv?{nick:pv.nick,xp:pv.xp,best:pv.best,points:pv.points,games:pv.games,
            todayDate:pv.todayDate,todayScore:pv.todayScore,rarest:pv.rare||null}:null};
      });
    });
  };
  this.submitRun=function(run){
    if(!uid||canWrite===false) return Promise.resolve(null);
    var body={nick:run.nick||"",xp:P.xp,best:P.best,points:P.points,games:P.runs,
      groups:(P.groups||[]).map(function(g){return g.code||g;}),rare:P.rare||null,updatedAt:Date.now()};
    if(run.mode!=="practice"){ body.todayDate=P.todayDate||today(); body.todayScore=P.todayScore||0; }
    return db.doc("players/"+uid).set(body).then(function(){ return null; }).catch(function(e){
      if(e&&e.code==="invalid_argument"){ canWrite=false;
        NET.msg="Your access here is read-only, so scores are not posted."; netBanner(); }
      return null;
    });
  };
  this.setNick=function(){ return this.submitRun({mode:"practice",nick:P.nick}); };
  this.board=function(kind){
    var q=kind==="daily"
      ? db.collection("players").where("todayDate","==",today()).orderBy("todayScore","desc").limit(25)
      : db.collection("players").orderBy("best","desc").limit(25);
    return q.get().then(function(snap){
      return snap.docs.map(function(d){ var v=d.data()||{};
        return {id:d.id,nick:v.nick||"",score:(kind==="daily"?v.todayScore:v.best)||0,games:v.games||0}; });
    });
  };
  this.groupCreate=function(name){
    var A="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",code="";
    for(var i=0;i<6;i++) code+=A[Math.floor(Math.random()*A.length)];
    return db.doc("groups/"+code).set({name:name,ownerId:uid,members:[uid],createdAt:Date.now()})
      .then(function(){ return {code:code,name:name}; });
  };
  this.groupJoin=function(code){
    return db.doc("groups/"+code).get().then(function(d){
      if(!d.exists) throw new Error("No group with that code.");
      var v=d.data()||{}, m=(v.members||[]).slice();
      if(m.indexOf(uid)===-1){ m.push(uid); return db.doc("groups/"+code).update({members:m})
        .then(function(){ return {code:code,name:v.name}; }); }
      return {code:code,name:v.name};
    });
  };
  this.groupBoard=function(code){
    return db.doc("groups/"+code).get().then(function(d){
      if(!d.exists) throw new Error("No group with that code.");
      var v=d.data()||{}, members=(v.members||[]).slice(0,30);
      return Promise.all(members.map(function(u){ return db.doc("players/"+u).get().catch(function(){return null;}); }))
        .then(function(docs){
          var rows=docs.filter(function(x){return x&&x.exists;}).map(function(x){
            var pv=x.data()||{};
            return {id:x.id,nick:pv.nick||"",score:pv.best||0,games:pv.games||0,
              today:pv.todayDate===today()?(pv.todayScore||0):null};
          }).sort(function(a,b){ return b.score-a.score; });
          return {code:code,name:v.name,rows:rows};
        });
    });
  };
  this.bumpStat=function(q,name){
    if(!uid||canWrite===false) return;
    var s=STATS[q.id]||{counts:{},total:0};
    s.counts[name]=(s.counts[name]||0)+1; s.total+=1; STATS[q.id]=s;
    db.doc("stats/"+q.id).set({counts:s.counts}).catch(function(){});
  };
  this.isMe=function(id){ return id===uid; };
}

var BE=null;
var adoptPlayer=function(pl){
  if(!pl) return;
  if(typeof pl.xp==="number"&&pl.xp>P.xp) P.xp=pl.xp;
  if(typeof pl.best==="number"&&pl.best>P.best) P.best=pl.best;
  if(typeof pl.points==="number"&&pl.points>P.points) P.points=pl.points;
  if(typeof pl.games==="number"&&pl.games>P.runs) P.runs=pl.games;
  if(pl.nick&&!P.nick) P.nick=String(pl.nick).slice(0,16);
  if(pl.todayDate){ P.todayDate=pl.todayDate; P.todayScore=pl.todayScore||0; }
  if(pl.rarest&&(!P.rare||pl.rarest.pct<P.rare.pct)) P.rare=pl.rarest;
  saveLocal();
};
var connect=function(){
  var go=function(be){
    BE=be;
    be.connect().then(function(d){
      if(d&&d.stats) STATS=d.stats;
      if(d&&d.groups) P.groups=d.groups;
      adoptPlayer(d&&d.player);
      saveLocal(); netBanner(); paintHome(); paintRank(); renderGroups(); renderBoard();
    }).catch(function(){
      NET.msg="Could not reach the server; playing offline."; netBanner();
    });
  };
  if(window.claude&&window.claude.use){
    Promise.all([window.claude.use("db"),window.claude.use("user")]).then(function(r){
      if(r[0]) return go(new ArtifactBackend(r[0],r[1]));
      NET.msg="Signed out: scores stay on this device."; netBanner();
    }).catch(function(){ NET.msg="Offline: progress saves in this browser only."; netBanner(); });
    return;
  }
  go(new RestBackend());
};

/* ===== daily set ===== */
var hash=function(s){ var h=2166136261; for(var i=0;i<s.length;i++){ h^=s.charCodeAt(i); h=Math.imul(h,16777619); } return h>>>0; };
var rng=function(seed){ return function(){ seed|=0; seed=seed+0x6D2B79F5|0;
  var t=Math.imul(seed^seed>>>15,1|seed); t=t+Math.imul(t^t>>>7,61|t)^t;
  return ((t^t>>>14)>>>0)/4294967296; }; };
var dailySet=function(dateStr){
  var r=rng(hash("nova-"+dateStr)), pool=BANK.slice(), out=[];
  for(var i=0;i<RUN_LEN&&pool.length;i++) out.push(pool.splice(Math.floor(r()*pool.length),1)[0]);
  return out;
};

/* ===== dom + motion ===== */
var $=function(id){ return document.getElementById(id); };
var sysReduce=!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);
var motionOn=true;
var applyMotion=function(){
  motionOn=(P.motion===null||P.motion===undefined)?!sysReduce:!!P.motion;
  document.body.classList.toggle("calm",!motionOn);
  $("motionState").textContent=motionOn?"on":"off";
  $("calmHint").classList.toggle("on",sysReduce&&!motionOn);
};
var S={screen:"home",mode:"run",queue:[],idx:0,results:[],total:0,hints:1,left:0,locked:false,hinted:false,sug:null};
var timer=null;
var SCREENS=["homeScreen","ranksScreen","groupsScreen","playScreen","endScreen"];
var show=function(n){
  SCREENS.forEach(function(id){ $(id).classList.toggle("on",id===n+"Screen"); });
  S.screen=n;
  $("nav").style.display=(n==="home"||n==="ranks"||n==="groups")?"":"none";
  Array.prototype.forEach.call($("nav").children,function(b){ b.classList.toggle("on",b.dataset.tab===n); });
};

/* ===== particles / flash / quake ===== */
var fx=$("fx"), fxc=fx.getContext("2d"), bits=[], running=false, fw=0, fh=0;
var sizeFx=function(){ var dpr=Math.min(2,window.devicePixelRatio||1);
  fw=window.innerWidth; fh=window.innerHeight; fx.width=fw*dpr; fx.height=fh*dpr; fxc.setTransform(dpr,0,0,dpr,0,0); };
sizeFx();
var tick=function(){
  fxc.clearRect(0,0,fw,fh); var alive=0;
  for(var i=0;i<bits.length;i++){
    var b=bits[i]; if(b.life<=0) continue;
    b.px=b.x; b.py=b.y; b.x+=b.vx; b.y+=b.vy; b.vx*=0.978; b.vy=b.vy*0.978+0.035; b.life-=b.d;
    if(b.life<=0) continue;
    alive++; var al=Math.min(1,b.life);
    if(b.streak){ fxc.globalAlpha=al*0.85; fxc.strokeStyle=b.c; fxc.lineWidth=Math.max(0.6,b.r*al);
      fxc.beginPath(); fxc.moveTo(b.px,b.py); fxc.lineTo(b.x,b.y); fxc.stroke(); }
    else { fxc.globalAlpha=al; fxc.fillStyle=b.c;
      fxc.beginPath(); fxc.arc(b.x,b.y,Math.max(0.1,b.r*al),0,6.2832); fxc.fill(); }
  }
  fxc.globalAlpha=1;
  if(alive) requestAnimationFrame(tick);
  else { bits=[]; running=false; fxc.clearRect(0,0,fw,fh); }
};
var burst=function(cx,cy,tier){
  if(!motionOn) return;
  var pow=tier.size/64;
  for(var i=0;i<tier.bits;i++){
    var a=Math.random()*6.2832, sp=(Math.random()*1.5+0.5)*pow*2.1, st=Math.random()<0.34;
    bits.push({x:cx,y:cy,px:cx,py:cy,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,
      r:st?(Math.random()*2.2+0.8):(Math.random()*2.1+0.6),
      c:Math.random()<0.34?"#ffffff":tier.col,streak:st,life:1,d:Math.random()*0.011+0.005});
  }
  if(bits.length>900) bits=bits.slice(-900);
  if(!running){ running=true; requestAnimationFrame(tick); }
};
var tintFlash=function(col,strength){
  if(!motionOn) return;
  var t=$("tint");
  t.style.background="radial-gradient(circle at 50% 44%,"+col+Math.round(strength*110).toString(16)+",transparent 62%)";
  t.style.animation="none"; void t.offsetWidth; t.style.animation="vignette 1.05s ease both";
};
var quake=function(){ if(!motionOn) return;
  var w=$("wrap"); w.classList.remove("quake"); void w.offsetWidth; w.classList.add("quake");
  setTimeout(function(){ w.classList.remove("quake"); },600); };
var flare=0, skyFlare=function(v){ flare=Math.max(flare,v); };
(function(){
  var c=$("sky"), ctx=c.getContext("2d"), stars=[], w=0, h=0;
  var build=function(){ var dpr=Math.min(2,window.devicePixelRatio||1);
    w=c.clientWidth; h=c.clientHeight; c.width=w*dpr; c.height=h*dpr; ctx.setTransform(dpr,0,0,dpr,0,0);
    stars=[]; var n=Math.round(w*h/7000);
    for(var i=0;i<n;i++) stars.push({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.2+0.25,
      a:Math.random()*0.45+0.07,s:Math.random()*0.0011+0.0003,ph:Math.random()*6.28}); };
  var draw=function(t){
    ctx.clearRect(0,0,w,h); var boost=1+flare*2.6;
    for(var i=0;i<stars.length;i++){ var s=stars[i], tw=motionOn?s.a*(0.62+0.38*Math.sin(t*s.s+s.ph)):s.a;
      ctx.beginPath(); ctx.fillStyle="rgba(233,227,212,"+Math.min(1,tw*boost).toFixed(3)+")";
      ctx.arc(s.x,s.y,s.r*(1+flare*0.7),0,6.2832); ctx.fill(); }
    flare*=0.955; if(flare<0.002) flare=0;
    if(motionOn) requestAnimationFrame(draw);
  };
  build(); requestAnimationFrame(draw);
  var rt; window.addEventListener("resize",function(){ clearTimeout(rt);
    rt=setTimeout(function(){ build(); sizeFx(); if(!motionOn) draw(0); },180); });
})();
var countUp=function(el,to){
  if(!motionOn||to===0){ el.innerHTML=to+"<small>points</small>"; return; }
  var t0=performance.now(),dur=950,last=-1;
  var step=function(now){ var k=Math.min(1,(now-t0)/dur), e=1-Math.pow(1-k,3), v=Math.round(to*e);
    el.innerHTML=v+"<small>points</small>";
    if(v!==last&&k<1&&v%Math.max(1,Math.round(to/8))===0){ el.classList.remove("kick"); void el.offsetWidth; el.classList.add("kick"); }
    last=v; if(k<1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
};
var flyScore=function(pts){
  var tally=$("tally");
  var bump=function(){ tally.textContent=S.total;
    tally.classList.remove("bump"); void tally.offsetWidth; tally.classList.add("bump"); };
  if(!motionOn||!pts){ bump(); return; }
  var st=$("stage").getBoundingClientRect(), tb=tally.getBoundingClientRect();
  var f=document.createElement("div"); f.className="flyer"; f.textContent="+"+pts;
  f.style.left=(st.left+st.width/2-14)+"px"; f.style.top=(st.top+st.height/2)+"px";
  document.body.appendChild(f);
  requestAnimationFrame(function(){
    f.style.transition="transform .85s cubic-bezier(.4,-0.2,.3,1),opacity .85s ease";
    f.style.transform="translate("+(tb.left+tb.width/2-(st.left+st.width/2))+"px,"+(tb.top-(st.top+st.height/2))+"px) scale(.65)";
    f.style.opacity="0"; });
  setTimeout(function(){ f.remove(); bump(); },840);
};
var letters=function(el,text,col){
  el.innerHTML=""; el.style.color=col;
  text.split("").forEach(function(ch,i){ var s=document.createElement("span");
    s.textContent=ch===" "?" ":ch; s.style.animationDelay=(0.3+i*0.032)+"s"; el.appendChild(s); });
};

/* ===== home ===== */
var paintRank=function(){
  var l=levelFor(P.xp),cur=LEVELS[l],nxt=LEVELS[l+1];
  $("rankName").textContent=cur.n;
  if(nxt){ $("rankXp").textContent=P.xp.toLocaleString()+" / "+nxt.xp.toLocaleString();
    $("rankBar").style.width=Math.max(2,Math.round((P.xp-cur.xp)/(nxt.xp-cur.xp)*100))+"%"; }
  else { $("rankXp").textContent=P.xp.toLocaleString(); $("rankBar").style.width="100%"; }
};
var paintHome=function(){
  $("sBest").textContent=P.best.toLocaleString();
  $("sRuns").textContent=P.runs.toLocaleString();
  $("sTotal").textContent=P.points.toLocaleString();
  if(P.rare){ $("sRare").textContent=(Math.round(P.rare.pct*100)/100)+"%"; $("sRareWhat").textContent=P.rare.name; }
  if($("nickInput")!==document.activeElement) $("nickInput").value=P.nick||"";
  var done=P.daily===today();
  $("dailyCard").classList.toggle("done",done);
  $("dailyTitle").textContent=done?"Daily done":"Today's seven";
  $("dailySub").textContent=done?"Come back tomorrow for a new set, or play a pack below."
    :"The same seven questions for everyone, every day.";
  $("startDaily").textContent=done?"Play again":"Play daily";
  paintRank();
};
var paintPacks=function(){
  var grid=$("packGrid"); grid.innerHTML="";
  PACKS.forEach(function(p){
    var n=questionsIn(p.id).length;
    var b=document.createElement("button"); b.type="button";
    b.className="pack"+(P.pack===p.id?" on":"");
    var t=document.createElement("b"); t.textContent=p.name;
    var s=document.createElement("small"); s.textContent=p.blurb;
    var i=document.createElement("i"); i.textContent=n+" question"+(n===1?"":"s");
    b.appendChild(t); b.appendChild(s); b.appendChild(i);
    b.addEventListener("click",function(){ P.pack=p.id; saveLocal(); paintPacks(); });
    grid.appendChild(b);
  });
};

/* ===== leaderboards ===== */
var boardKind="daily";
var rowFor=function(rank,uid,nick,score,sub){
  var r=document.createElement("div"); r.className="brow"+((BE&&BE.isMe&&BE.isMe(uid))?" me":"");
  var n=document.createElement("div"); n.className="n"; n.textContent=rank;
  var w=document.createElement("div"); w.className="who"; w.textContent=nick||"Player";
  if(sub){ var sm=document.createElement("small"); sm.textContent=sub; w.appendChild(sm); }
  var p=document.createElement("div"); p.className="pts"; p.textContent=score;
  r.appendChild(n); r.appendChild(w); r.appendChild(p); return r;
};
var renderRows=function(host,docs,field,subf){
  host.innerHTML="";
  if(!docs.length){ var e=document.createElement("p"); e.className="empty";
    e.textContent="Nobody on this board yet. Play a game and you will be first."; host.appendChild(e); return; }
  docs.forEach(function(d,i){
    var v=d.data()||{};
    var sub=subf?subf(v):"";
    host.appendChild(rowFor(i+1,d.id,v.nick,(v[field]||0).toLocaleString(),sub));
  });
};
var renderBoard=function(){
  var host=$("boardList");
  if(!BE){ host.innerHTML="";
    var e=document.createElement("p"); e.className="empty";
    e.textContent=NET.msg||"The shared board is not reachable from here.";
    host.appendChild(e); return; }
  host.innerHTML='<p class="empty">Loading&hellip;</p>';
  var done=false;
  setTimeout(function(){ if(!done) host.innerHTML='<p class="empty">The board is slow to answer. It may be out of date.</p>'; },10000);
  BE.board(boardKind).then(function(rows){
    done=true; host.innerHTML="";
    if(!rows.length){ var e=document.createElement("p"); e.className="empty";
      e.textContent="Nobody on this board yet. Play a game and you will be first."; host.appendChild(e); return; }
    rows.forEach(function(r,i){
      host.appendChild(rowFor(i+1,r.id,r.nick,(r.score||0).toLocaleString(),
        boardKind==="best"&&r.games?(r.games+" games"):""));
    });
  }).catch(function(){ done=true; host.innerHTML='<p class="empty">Could not load the board.</p>'; });
};

/* ===== groups ===== */
var curGroup=null;
var gMsg=function(t,ok){ var el=$("gMsg"); el.textContent=t||""; el.classList.toggle("on",!!t);
  el.style.color=ok?"var(--glow)":"var(--hot)"; };
var groupCodes=function(){ return (P.groups||[]).map(function(g){ return g.code||g; }); };
var renderGroups=function(){
  var list=$("gList"); list.innerHTML="";
  var codes=groupCodes();
  codes.forEach(function(code){
    var g=(P.groups||[]).filter(function(x){ return (x.code||x)===code; })[0];
    var b=document.createElement("button"); b.type="button";
    b.className="gchip"+(curGroup===code?" on":"");
    b.textContent=(g&&g.name&&g.name!==code)?(g.name+" · "+code):code;
    b.addEventListener("click",function(){ curGroup=code; renderGroups(); loadGroupBoard(code); });
    list.appendChild(b);
  });
  if(!codes.length){ var e=document.createElement("p"); e.className="empty";
    e.textContent="You are not in a group yet."; list.appendChild(e); }
};
var rememberGroup=function(code,name){
  var g=(P.groups||[]).filter(function(x){ return (x.code||x)===code; })[0];
  if(!g) P.groups=(P.groups||[]).concat([{code:code,name:name||code}]);
  saveLocal();
};
var loadGroupBoard=function(code){
  var host=$("gBoard"); host.innerHTML='<p class="empty">Loading&hellip;</p>';
  if(!BE){ host.innerHTML='<p class="empty">Groups need the shared server.</p>'; return; }
  BE.groupBoard(code).then(function(g){
    host.innerHTML="";
    var head=document.createElement("div"); head.className="gcard";
    var h=document.createElement("h3"); h.textContent=g.name||"Group";
    var c=document.createElement("div"); c.className="code";
    c.textContent="Code "+code+" · "+g.rows.length+" player"+(g.rows.length===1?"":"s");
    head.appendChild(h); head.appendChild(c); host.appendChild(head);
    if(!g.rows.length){ var e=document.createElement("p"); e.className="empty";
      e.textContent="No scores from this group yet."; host.appendChild(e); return; }
    g.rows.forEach(function(r,i){
      host.appendChild(rowFor(i+1,r.id,r.nick,(r.score||0).toLocaleString(),
        (r.today!==null&&r.today!==undefined)?("today "+r.today):""));
    });
  }).catch(function(){ host.innerHTML='<p class="empty">Could not load that group.</p>'; });
};
$("gCreate").addEventListener("click",function(){
  var name=$("gName").value.trim();
  if(!name) return gMsg("Give the group a name first.");
  if(!BE) return gMsg("Groups need the shared server.");
  BE.groupCreate(name.slice(0,24)).then(function(g){
    rememberGroup(g.code,g.name);
    $("gName").value=""; curGroup=g.code; renderGroups(); loadGroupBoard(g.code);
    gMsg("Group made. Share the code "+g.code,true);
  }).catch(function(e){ gMsg((e&&e.message)||"Could not create the group."); });
});
$("gJoin").addEventListener("click",function(){
  var code=$("gCode").value.trim().toUpperCase();
  if(!code) return gMsg("Enter a code.");
  if(!BE) return gMsg("Groups need the shared server.");
  BE.groupJoin(code).then(function(g){
    rememberGroup(g.code,g.name);
    $("gCode").value=""; curGroup=g.code; renderGroups(); loadGroupBoard(g.code);
    gMsg("Joined "+g.code,true);
  }).catch(function(e){ gMsg((e&&e.message)||"Could not join that group."); });
});

/* ===== play ===== */
var paintChips=function(){
  var box=$("chips"); box.innerHTML="";
  var n=S.mode==="practice"?Math.max(S.results.length+1,1):S.len;
  for(var i=0;i<n;i++){
    var d=document.createElement("div"); d.className="chip"; var r=S.results[i];
    if(r&&r.pts){ var t=tierOf(r.mag); d.classList.add("lit");
      d.style.background=t.col; d.style.color=t.col; d.style.boxShadow="0 0 12px "+t.col; }
    else if(r){ d.style.background="rgba(233,227,212,.12)"; }
    else if(i===S.idx) d.classList.add("cur");
    box.appendChild(d);
  }
};
var stopClock=function(){ if(timer){ clearInterval(timer); timer=null; } };
var shuffle=function(a){ a=a.slice();
  for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)),t=a[i]; a[i]=a[j]; a[j]=t; } return a; };

var startRun=function(mode){
  S.mode=mode;
  if(mode==="daily"){ S.queue=dailySet(today()); }
  else { var pool=shuffle(questionsIn(P.pack));
         S.queue=mode==="practice"?pool:pool.slice(0,Math.min(RUN_LEN,pool.length)); }
  S.len=S.queue.length; S.idx=0; S.results=[]; S.total=0; S.sug=null;
  S.hints=hintsFor(levelFor(P.xp));

  serve();
};
var serve=function(){
  stopClock();
  var q=S.queue[S.idx]; if(!q){ finish(); return; }
  S.locked=false; S.hinted=false; S.sug=null;
  $("result").classList.remove("on");
  $("askForm").classList.remove("gone","wrong");
  $("cat").textContent=q.c;
  var qe=$("question"); qe.textContent=q.q;
  qe.style.animation="none"; void qe.offsetWidth; qe.style.animation="";
  $("note").textContent="";
  $("answerInput").value=""; $("answerInput").disabled=false; $("submitBtn").disabled=false;
  $("progress").textContent=S.mode==="practice"?("Practice · question "+(S.idx+1))
    :((S.mode==="daily"?"Daily ":"Question ")+(S.mode==="daily"?"":"")+(S.idx+1)+" of "+S.len);
  $("tally").textContent=S.total;
  $("hintCount").textContent=S.hints; $("hintBtn").disabled=S.hints<1;
  paintChips();
  var secs=secondsFor(levelFor(P.xp));
  S.left=secs*1000;
  $("clock").classList.remove("warn"); $("clockBar").style.width="100%";
  timer=setInterval(function(){
    S.left-=100; var f=Math.max(0,S.left/(secs*1000));
    $("clockBar").style.width=(f*100)+"%";
    if(f<0.25) $("clock").classList.add("warn");
    if(S.left<=0){ stopClock(); resolve(null,null,null); }
  },100);
  show("play");
  $("answerInput").focus();
};
var wrongShake=function(msg,suggest){
  var f=$("askForm"); f.classList.remove("wrong"); void f.offsetWidth; f.classList.add("wrong");
  tintFlash("#ff3b2f",0.3);
  var note=$("note"); note.textContent=msg;
  if(suggest){
    S.sug=suggest;
    var b=document.createElement("button"); b.type="button"; b.textContent="Yes, that one";
    b.addEventListener("click",function(){ if(S.locked||!S.sug) return;
      stopClock(); resolve(S.sug,$("answerInput").value.trim(),"suggested"); });
    note.appendChild(b);
  }
  $("answerInput").select();
};
var submit=function(){
  if(S.locked) return;
  var raw=$("answerInput").value.trim(); if(!raw) return;
  var q=S.queue[S.idx], m=match(q,raw);
  if(m.kind==="exact"){ stopClock(); return resolve(m.hit,raw,null); }
  if(m.kind==="fixed"){ stopClock(); return resolve(m.hit,raw,"fixed"); }
  if(m.kind==="maybe") return wrongShake("Did you mean "+m.hit.name+"?",m.hit);
  wrongShake("Not on the list for this one — try another.",null);
};
var resolve=function(hit,raw,how){
  S.locked=true; S.sug=null;
  $("answerInput").disabled=true; $("submitBtn").disabled=true;
  var q=S.queue[S.idx];
  var sc=hit?scoreOf(q,hit):null;
  var pts=sc?sc.pts:0;
  S.total+=pts;
  var rec={qid:q.id,q:q.q,cat:q.c,name:hit?hit.name:null,given:raw,pct:sc?sc.pct:null,live:sc?sc.live:false,
           mag:sc?sc.mag:0,pts:pts,how:how};
  S.results.push(rec);
  if(hit){
    if(!P.rare||sc.pct<P.rare.pct) P.rare={name:hit.name,pct:Math.round(sc.pct*100)/100,q:q.q};
    if(BE&&BE.bumpStat) BE.bumpStat(q,hit.name);
  }
  saveLocal();
  reveal(rec,q);
};
var fmtPct=function(p){ return (p>=1?Math.round(p*10)/10:Math.round(p*100)/100)+"%"; };
var reveal=function(rec,q){
  var ti=rec.pts?tierIdx(rec.mag):-1, tier=ti>=0?TIERS[ti]:null;
  var sorted=sortedOf(q), common=sorted[0];
  $("askForm").classList.add("gone");
  $("note").textContent="";
  paintChips();
  var stage=$("stage"); stage.innerHTML="";
  var star=document.createElement("div");
  star.className="star"+(tier?" alive":" dead");
  star.style.setProperty("--s",(tier?tier.size:60)+"px");
  star.style.setProperty("--c",tier?tier.col:"#3a3b46");
  var html='<span class="core"></span>';
  if(tier){ html='<span class="ray"></span>'+html;
    for(var r=0;r<3;r++) html+='<span class="ring" style="animation-delay:'+(r*0.14)+'s"></span>'; }
  star.innerHTML=html; stage.appendChild(star);

  $("rReadAs").textContent = (rec.how&&rec.name&&norm(rec.given)!==norm(rec.name))
    ? ("read “"+rec.given+"” as "+rec.name) : "";

  if(tier){
    letters($("rAnswer"),rec.name,tier.col);
    $("rTier").textContent=tier.name; $("rTier").style.color=tier.col;
    var pc=$("rPct"); pc.textContent=fmtPct(rec.pct)+" say it"+(rec.live?" · live":"");
    pc.className=rec.live?"live":"";
    setTimeout(function(){ requestAnimationFrame(function(){
      var b=star.getBoundingClientRect(), cx=b.left+b.width/2, cy=b.top+b.height/2;
      burst(cx,cy,tier);
      setTimeout(function(){ burst(cx,cy,TIERS[Math.max(0,ti-1)]); },230);
      skyFlare(ti>=2?1:0.45);
      if(ti>=1) tintFlash(tier.col,ti>=3?0.85:(ti>=2?0.6:0.3));
      if(ti>=2) quake();
    }); },110);
  } else {
    $("rAnswer").innerHTML=""; $("rAnswer").style.color="var(--dim)";
    $("rAnswer").textContent=rec.given?"“"+rec.given+"”":"No answer";
    $("rTier").textContent=rec.given?"Not on the list":"Out of time";
    $("rTier").style.color="var(--hot)";
    $("rPct").textContent="—"; $("rPct").className="";
  }
  $("rPoints").innerHTML="0<small>points</small>";
  $("rBar").style.width="0%";
  $("rCommon").textContent=common.name;
  $("rCommonV").textContent=fmtPct(common.pct)+" · "+common.pts+" pts";
  $("nextBtn").textContent=(S.mode!=="practice"&&S.idx+1>=S.len)?"See your score":"Next";
  var stop=$("stopBtn");
  if(S.mode==="practice"&&!stop){
    stop=document.createElement("button"); stop.className="btn ghost"; stop.id="stopBtn";
    stop.textContent="Finish"; stop.addEventListener("click",finish);
    $("nextBtn").parentNode.insertBefore(stop,$("nextBtn"));
  } else if(S.mode!=="practice"&&stop) stop.remove();
  $("result").classList.add("on");
  setTimeout(function(){ countUp($("rPoints"),rec.pts);
    $("rBar").style.width=(rec.pts?Math.max(4,rec.mag/15*100):0)+"%"; }, motionOn?480:0);
  setTimeout(function(){ flyScore(rec.pts); }, motionOn?1280:0);
  setTimeout(function(){ $("nextBtn").focus(); },60);
};
$("hintBtn").addEventListener("click",function(){
  if(S.hints<1||S.locked||S.hinted) return;
  var q=S.queue[S.idx], sorted=sortedOf(q);
  var deep=sorted.filter(function(o){ return o.mag>=7; });
  if(!deep.length) deep=sorted.slice(-4);
  var p=deep[Math.floor(Math.random()*deep.length)];
  S.hints-=1; S.hinted=true;
  $("hintCount").textContent=S.hints; $("hintBtn").disabled=true;
  $("note").textContent="One rare answer starts with “"+p.name.charAt(0).toUpperCase()+
    "” and has "+p.name.replace(/[^A-Za-z]/g,"").length+" letters. Worth "+p.pts+" points.";
  $("answerInput").focus();
});

/* ===== end ===== */
var finish=function(){
  stopClock();
  var gained=S.total, before=levelFor(P.xp);
  P.xp+=gained; P.points+=gained;
  var pb=false;
  if(S.mode!=="practice"){ P.runs+=1; if(S.total>P.best){ P.best=S.total; pb=true; } }
  if(S.mode==="daily") P.daily=today();
  var after=levelFor(P.xp);
  saveLocal(); paintHome(); paintRank();
  if(S.mode!=="practice"){
    if(P.todayDate!==today()){ P.todayDate=today(); P.todayScore=0; }
    P.todayScore=Math.max(P.todayScore||0,S.total);
    saveLocal();
  }
  if(BE&&BE.submitRun){
    BE.submitRun({mode:S.mode,pack:S.mode==="daily"?"all":P.pack,nick:P.nick,
      answers:S.results.filter(function(r){ return r.name; })
        .map(function(r){ return {qid:r.qid,answer:r.name}; })
    }).then(function(resp){
      if(!resp) return;
      if(resp.stats) STATS=resp.stats;
      adoptPlayer(resp.player);
      if(typeof resp.score==="number"&&resp.score!==S.total&&S.screen==="end"){
        $("endFinal").innerHTML="You scored <i>"+resp.score+"</i>";
      }
      paintHome(); paintRank();
    }).catch(function(){});
  }
  var lit=S.results.filter(function(r){ return r.pts>0; });
  var bestOne=lit.slice().sort(function(a,b){ return a.pct-b.pct; })[0];
  $("endEyebrow").textContent=S.mode==="daily"?"Daily complete":(S.mode==="practice"?"Practice finished":"Game over");
  $("endFinal").innerHTML="You scored <i>"+S.total+"</i>"+(pb?" &mdash; new best":"");
  $("endSub").textContent=lit.length+" of "+S.results.length+" answered"+
    (bestOne?" · rarest: "+bestOne.name+" at "+fmtPct(bestOne.pct):"");
  var strip=$("endStrip"); strip.innerHTML="";
  S.results.forEach(function(r,i){
    var d=document.createElement("div"); d.className="sdot"+(r.pts?"":" none");
    if(r.pts){ var t=tierOf(r.mag); d.style.background=t.col; d.style.boxShadow="0 0 14px "+t.col; }
    d.style.animationDelay=(i*0.09)+"s"; strip.appendChild(d);
  });
  var lu=$("levelUp");
  if(after>before){
    lu.classList.add("on");
    $("luName").textContent="Level up — "+LEVELS[after].n;
    $("luPerk").textContent=secondsFor(after)+" seconds a question, "+hintsFor(after)+
      " hint"+(hintsFor(after)>1?"s":"")+" a game.";
    setTimeout(function(){ var b=lu.getBoundingClientRect();
      burst(b.left+b.width/2,b.top+b.height/2,TIERS[2]); tintFlash("#f5c16c",0.5); skyFlare(0.9); },420);
  } else lu.classList.remove("on");
  var log=$("endLog"); log.innerHTML="";
  S.results.forEach(function(r,i){
    var row=document.createElement("div"); row.className="logrow";
    row.style.animationDelay=(0.1+i*0.05)+"s";
    var d=document.createElement("div"); d.className="d";
    if(r.pts) d.style.background=tierOf(r.mag).col; else d.style.border="1px solid var(--line)";
    var a=document.createElement("div"); a.className="a";
    if(r.pts){ a.textContent=r.name; a.style.color=tierOf(r.mag).col; }
    else { var s=document.createElement("s"); s.textContent=r.given||"no answer"; a.appendChild(s); }
    var m=document.createElement("div"); m.className="m"; m.textContent=r.pts?fmtPct(r.pct):r.cat;
    var p=document.createElement("div"); p.className="p"; p.textContent=r.pts?r.pts:"—";
    row.appendChild(d); row.appendChild(a); row.appendChild(m); row.appendChild(p);
    log.appendChild(row);
  });
  show("end");
  if(S.total>0) setTimeout(function(){ skyFlare(0.7); },200);
};

/* ===== wiring ===== */
$("askForm").addEventListener("submit",function(e){ e.preventDefault(); submit(); });
$("nextBtn").addEventListener("click",function(){
  S.idx+=1;
  if(S.mode!=="practice"&&S.idx>=S.len) finish(); else serve();
});
$("startDaily").addEventListener("click",function(){ startRun("daily"); });
$("startRun").addEventListener("click",function(){ startRun("run"); });
$("startPractice").addEventListener("click",function(){ startRun("practice"); });
$("againBtn").addEventListener("click",function(){ startRun(S.mode==="daily"?"run":S.mode); });
$("homeBtn").addEventListener("click",function(){ paintHome(); show("home"); });
$("markBtn").addEventListener("click",function(){ paintHome(); show("home"); });
$("boardBtn").addEventListener("click",function(){ show("ranks"); renderBoard(); });
$("saveNick").addEventListener("click",function(){
  P.nick=$("nickInput").value.trim().slice(0,16); saveLocal(); if(BE&&BE.setNick) BE.setNick(P.nick);
  var b=$("saveNick"); b.textContent="Saved"; setTimeout(function(){ b.textContent="Save"; },1500);
});
$("motionBtn").addEventListener("click",function(){
  P.motion=!motionOn; saveLocal(); applyMotion();
  if(motionOn){ skyFlare(1); burst(window.innerWidth/2,130,TIERS[1]); }
});
Array.prototype.forEach.call($("nav").children,function(b){
  b.addEventListener("click",function(){
    var t=b.dataset.tab; show(t);
    if(t==="ranks") renderBoard();
    if(t==="groups"){ renderGroups(); if(curGroup) loadGroupBoard(curGroup); }
    if(t==="home"){ paintHome(); paintPacks(); }
  });
});
Array.prototype.forEach.call($("boardNav").children,function(b){
  b.addEventListener("click",function(){
    boardKind=b.dataset.board;
    Array.prototype.forEach.call($("boardNav").children,function(x){ x.classList.toggle("on",x===b); });
    renderBoard();
  });
});
$("copyBtn").addEventListener("click",function(){
  var strip=S.results.map(function(r){ return r.pts?tierOf(r.mag).g:"·"; }).join(" ");
  var b=S.results.filter(function(r){ return r.pts; }).slice().sort(function(x,y){ return x.pct-y.pct; })[0];
  var txt="NOVA "+(S.mode==="daily"?today()+" daily":"")+" — "+S.total+" points\n"+strip+
    (b?"\nrarest: "+b.name+" ("+fmtPct(b.pct)+")":"");
  var btn=$("copyBtn");
  try{ navigator.clipboard.writeText(txt).then(function(){
    btn.textContent="Copied"; setTimeout(function(){ btn.textContent="Copy score"; },1700);
  },function(){ btn.textContent="Copy blocked"; }); }catch(e){ btn.textContent="Copy blocked"; }
});
document.addEventListener("keydown",function(e){
  if(e.key==="Enter"&&S.screen==="play"&&S.locked){ e.preventDefault(); $("nextBtn").click(); }
});

/* ===== boot ===== */
var start=function(snap){
  loadLocal();
  if(snap&&snap.P&&typeof snap.P.xp==="number") P=Object.assign(blank(),snap.P);
  applyMotion(); paintPacks(); paintHome(); renderGroups();
  $("footStats").textContent=BANK.length+" questions, "+
    BANK.reduce(function(n,q){ return n+q.a.length; },0).toLocaleString()+
    " accepted answers across "+(PACKS.length-1)+" packs.";
  show("home");
  connect();
  if(snap&&snap.S&&snap.S.queue&&snap.S.screen==="play"){
    S=Object.assign(S,snap.S);
    S.queue=snap.S.queue.map(function(id){ return BANK.filter(function(q){ return q.id===id; })[0]; }).filter(Boolean);
    S.len=S.queue.length;
    if(S.queue.length) serve();
  }
};
if(window.claude&&window.claude.hot&&window.claude.hot.snapshot){
  window.claude.hot.snapshot(function(){
    return {P:P,S:{screen:S.screen,mode:S.mode,idx:S.idx,total:S.total,hints:S.hints,len:S.len,
      results:S.results,queue:S.queue.map(function(q){ return q.id; })}};
  });
}
if(window.claude&&window.claude.hot&&window.claude.hot.ready) window.claude.hot.ready(start);
else start((window.claude&&window.claude.hot&&window.claude.hot.data)||{});

})();
