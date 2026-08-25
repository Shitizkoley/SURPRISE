/*
  DAILY SURPRISE APP
  Easy customization:
  1. Change HER_NAME below.
  2. Edit the 30 surprise objects.
  3. Put your own photo files in the project folder and use:
     html: '<img class="memory-img" src="photo1.jpg" alt="Memory">'
  4. Optional: add music.mp3 to the folder.
*/

const CONFIG = {
  HER_NAME: "KRISHIKA",
  TOTAL_DAYS: 30,
  START_DATE: null // null = first day is today. Or use "2026-08-25".
};

const surprises = [
  {type:"MESSAGE", title:"A little hello 💗", html:`<p class="message">Today’s surprise is simple: a little reminder to smile, take a breath, and enjoy the small things.</p>`},
  {type:"QUOTE", title:"Today's thought ✨", html:`<p class="quote">“Small moments can become the sweetest memories.”</p>`},
  {type:"MEMORY", title:"Memory day 📸", html:`<div class="photo-placeholder">📸</div><p class="message">Replace this picture with one of your favorite memories together.</p>`},
  {type:"CHALLENGE", title:"Tiny challenge 🎯", html:`<p class="question">Find something today that makes you genuinely smile.</p><p class="message">Bonus points if you share it with someone you care about.</p>`},
  {type:"MESSAGE", title:"You made it to Day 5 🌷", html:`<p class="message">Five days already! Here’s a virtual bouquet of flowers for making it this far. 🌷🌷🌷</p>`},
  {type:"QUIZ", title:"Quick choice 💭", html:`<p class="question">Which would make a perfect relaxing evening?</p><div class="options"><button class="option" data-answer="yes">🌧️ Rain + cozy music</button><button class="option" data-answer="no">🏃 A super busy day</button></div>`},
  {type:"MESSAGE", title:"A calm day 🌸", html:`<p class="message">No big surprise today—just a reminder that you deserve peaceful moments and plenty of reasons to laugh.</p>`},
  {type:"QUOTE", title:"Keep this one", html:`<p class="quote">“The best memories are often made from ordinary days.”</p>`},
  {type:"MEMORY", title:"Photo frame 🖼️", html:`<div class="photo-placeholder">🖼️</div><p class="message">Add a favorite photo here by editing Day 9 in <b>script.js</b>.</p>`},
  {type:"MESSAGE", title:"Double digits! 🎉", html:`<p class="message">Day 10 deserves a celebration. 🎉 Take a moment to appreciate how quickly little moments add up.</p>`},
  {type:"CHALLENGE", title:"Three good things ☀️", html:`<p class="question">Think of three good things from today.</p><p class="message">They can be tiny: a song, a joke, good food, a nice view—anything.</p>`},
  {type:"MESSAGE", title:"A pocket-sized smile 😊", html:`<p class="message">Here is your official permission to have a silly little happy moment today. 😊</p>`},
  {type:"QUIZ", title:"Pick a vibe 🎵", html:`<p class="question">What sounds best right now?</p><div class="options"><button class="option" data-answer="yes">🎶 Favorite songs</button><button class="option" data-answer="yes">🎬 A comfort movie</button><button class="option" data-answer="no">📚 A giant pile of homework</button></div>`},
  {type:"QUOTE", title:"Midway magic ✨", html:`<p class="quote">“A kind word can brighten an entire day.”</p>`},
  {type:"MESSAGE", title:"Halfway there 💕", html:`<p class="message">15 days! Keep collecting tiny happy moments. The next half has more surprises waiting.</p>`},
  {type:"MEMORY", title:"Memory lane 🌅", html:`<div class="photo-placeholder">🌅</div><p class="message">This is a perfect day to add a sunset, trip, or favorite-place photo.</p>`},
  {type:"CHALLENGE", title:"Make someone smile 🌼", html:`<p class="question">Do one small kind thing today.</p><p class="message">A compliment, a thank-you, or helping someone can make a surprisingly big difference.</p>`},
  {type:"MESSAGE", title:"A tiny celebration 🥳", html:`<p class="message">You unlocked another surprise! Consider this a tiny digital celebration just for today.</p>`},
  {type:"QUIZ", title:"Choose your adventure 🗺️", html:`<p class="question">If you had a free afternoon, what sounds best?</p><div class="options"><button class="option" data-answer="yes">🌊 Beach</button><button class="option" data-answer="yes">🌳 Nature</button><button class="option" data-answer="yes">🏙️ Exploring a city</button></div>`},
  {type:"QUOTE", title:"A reminder 🌙", html:`<p class="quote">“Rest is part of the journey, not a reward for finishing it.”</p>`},
  {type:"MESSAGE", title:"A surprise inside a surprise 🎁", html:`<p class="message">Close your eyes for a second, take a deep breath, and think of one thing you’re looking forward to.</p>`},
  {type:"MEMORY", title:"Your photo moment 📷", html:`<div class="photo-placeholder">📷</div><p class="message">Replace this with a favorite picture when you personalize the app.</p>`},
  {type:"CHALLENGE", title:"Compliment mission 💫", html:`<p class="question">Give someone a genuine compliment today.</p><p class="message">Kindness looks good on everyone.</p>`},
  {type:"MESSAGE", title:"Day 24! 🌺", html:`<p class="message">Only a few more surprises remain. Enjoy today's little pause from the ordinary.</p>`},
  {type:"QUIZ", title:"Sweet choice 🍰", html:`<p class="question">Pick a treat:</p><div class="options"><button class="option" data-answer="yes">🍰 Cake</button><button class="option" data-answer="yes">🍦 Ice cream</button><button class="option" data-answer="yes">🍪 Cookies</button></div>`},
  {type:"QUOTE", title:"For today ✨", html:`<p class="quote">“Joy grows when you notice it.”</p>`},
  {type:"MEMORY", title:"One more memory 📸", html:`<div class="photo-placeholder">💞</div><p class="message">Add another favorite picture here to make the final days more personal.</p>`},
  {type:"MESSAGE", title:"Almost there 🌟", html:`<p class="message">Day 28! The final two surprises are waiting just around the corner.</p>`},
  {type:"CHALLENGE", title:"Gratitude pause 🌷", html:`<p class="question">What is one thing you are grateful for today?</p><p class="message">Keep it simple. Sometimes the smallest answers are the best ones.</p>`},
  {type:"SPECIAL", title:"Day 30 — The finale 🎊", html:`<p class="message">You made it through all 30 surprises! 🎊</p><div class="photo-placeholder">💖</div><p class="message">Now make this final screen yours: add your favorite photo and a personal message in <b>script.js</b>.</p>`}
];

const $ = id => document.getElementById(id);
const storageKey = "dailySurpriseOpened_v1";
let opened = JSON.parse(localStorage.getItem(storageKey) || "[]");

function localDateOnly(d=new Date()){
  return new Date(d.getFullYear(),d.getMonth(),d.getDate());
}
function daysBetween(a,b){ return Math.floor((localDateOnly(b)-localDateOnly(a))/86400000); }

function getStartDate(){
  if(CONFIG.START_DATE) {
    const [y,m,d]=CONFIG.START_DATE.split("-").map(Number);
    return new Date(y,m-1,d);
  }
  const saved=localStorage.getItem("dailySurpriseStart");
  if(saved) return new Date(saved+"T00:00:00");
  const now=localDateOnly();
  localStorage.setItem("dailySurpriseStart", now.toISOString().slice(0,10));
  return now;
}

function getCurrentDay(){
  const n=daysBetween(getStartDate(),new Date())+1;
  return Math.max(1,Math.min(CONFIG.TOTAL_DAYS,n));
}

function init(){
  $("herName").textContent=CONFIG.HER_NAME;
  const day=getCurrentDay();
  $("dayText").textContent=`Day ${day} of ${CONFIG.TOTAL_DAYS}`;
  $("daysLeft").textContent=`${Math.max(0,CONFIG.TOTAL_DAYS-day)} left`;
  $("progressBar").style.width=`${(day/CONFIG.TOTAL_DAYS)*100}%`;
  $("dateLabel").textContent=new Date().toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric"}).toUpperCase();
  renderCalendar(day);
  createHearts();
}

function renderCalendar(currentDay){
  const cal=$("calendar"); cal.innerHTML="";
  for(let i=1;i<=CONFIG.TOTAL_DAYS;i++){
    const div=document.createElement("div");
    div.className="day";
    if(i===currentDay) div.classList.add("today");
    if(opened.includes(i)) div.classList.add("opened");
    if(i>currentDay) div.classList.add("locked");
    div.innerHTML=`<div class="icon">${i>currentDay?"🔒":(opened.includes(i)?"💗":"🎁")}</div><div class="num">Day ${i}</div>`;
    if(i<=currentDay){
      div.style.cursor="pointer";
      div.addEventListener("click",()=>showSurprise(i));
    }
    cal.appendChild(div);
  }
}

function showSurprise(day){
  const item=surprises[day-1];
  $("surpriseType").textContent=item.type;
  $("surpriseTitle").textContent=item.title;
  $("surpriseContent").innerHTML=item.html;
  $("surprisePanel").classList.remove("hidden");
  opened=Array.from(new Set([...opened,day])).sort((a,b)=>a-b);
  localStorage.setItem(storageKey,JSON.stringify(opened));
  renderCalendar(getCurrentDay());
  if(day===getCurrentDay()) celebrate();
  $("surprisePanel").scrollIntoView({behavior:"smooth",block:"center"});
  document.querySelectorAll(".option").forEach(btn=>{
    btn.addEventListener("click",()=>{
      const r=document.createElement("div");
      r.className="result";
      r.textContent=btn.dataset.answer==="yes" ? "✨ Excellent choice!" : "😂 Bold choice! Maybe save that one for another day.";
      $("surpriseContent").appendChild(r);
    });
  });
}

function celebrate(){
  const symbols=["💖","✨","🌸","🎀","💗","⭐"];
  for(let i=0;i<35;i++){
    const s=document.createElement("span");
    s.className="confetti"; s.textContent=symbols[Math.floor(Math.random()*symbols.length)];
    s.style.left=Math.random()*100+"vw";
    s.style.setProperty("--x",(Math.random()*240-120)+"px");
    s.style.animationDelay=(Math.random()*.25)+"s";
    document.body.appendChild(s);
    setTimeout(()=>s.remove(),1800);
  }
}

function createHearts(){
  const box=document.querySelector(".background-hearts");
  setInterval(()=>{
    const h=document.createElement("span");
    h.className="float-heart"; h.textContent=["♡","♥","✦"][Math.floor(Math.random()*3)];
    h.style.left=Math.random()*100+"%";
    h.style.fontSize=(12+Math.random()*18)+"px";
    h.style.animationDuration=(7+Math.random()*6)+"s";
    box.appendChild(h);
    setTimeout(()=>h.remove(),14000);
  },900);
}

$("openBtn").addEventListener("click",()=>showSurprise(getCurrentDay()));
$("giftBox").addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" ") showSurprise(getCurrentDay())});
$("closeBtn").addEventListener("click",()=>{$("surprisePanel").classList.add("hidden")});

const music=$("bgMusic");
$("musicBtn").addEventListener("click",async()=>{
  try{
    if(music.paused){await music.play();$("musicBtn").textContent="🔊";}
    else{music.pause();$("musicBtn").textContent="🔇";}
  }catch(e){alert("Add a file named music.mp3 to this folder, then try again.");}
});

init();
