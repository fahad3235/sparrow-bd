"use strict";
/* Sparrow BD — offline bilingual guide. Pure logic first (node-testable). */
const SPECIES=[
 {id:"house",en:"House Sparrow",bn:"পাতি চড়ুই",sci:"Passer domesticus",size:"14–16 cm",status:"common",
  idEn:"Male: grey crown, chestnut sides, broad black bib, no cheek spot. Female: plain buff-brown, pale eyebrow stripe, no bib.",
  idBn:"পুরুষ: ধূসর মাথা, পাশে বাদামি, বড় কালো বুক, গালে দাগ নেই। স্ত্রী: হালকা বাদামি, চোখের ওপর হালকা দাগ, কালো বুক নেই।",
  whereEn:"Houses, shops, stations, farms — lives beside people; nests in ventilators, eaves and wall holes.",
  whereBn:"বাড়ি, দোকান, স্টেশন, খামার — মানুষের পাশেই থাকে; ভেন্টিলেটর, কার্নিশ ও দেয়ালের গর্তে বাসা।"},
 {id:"tree",en:"Eurasian Tree Sparrow",bn:"গেছো চড়ুই",sci:"Passer montanus",size:"12.5–14 cm",status:"common",
  idEn:"Chestnut crown, white cheek with a neat black spot, small black bib. Male and female look the same.",
  idBn:"বাদামি মাথা, সাদা গালে পরিষ্কার কালো দাগ, ছোট কালো বুক। পুরুষ-স্ত্রী দেখতে একই।",
  whereEn:"Village edges, gardens, farmland and trees near settlements; smaller and slimmer than House Sparrow.",
  whereBn:"গ্রামের ধার, বাগান, ক্ষেত ও বসতির কাছের গাছ; পাতি চড়ুইয়ের চেয়ে ছোট ও ছিপছিপে।"},
 {id:"russet",en:"Russet Sparrow",bn:"লাল চড়ুই",sci:"Passer cinnamomeus",size:"13–15 cm",status:"rare",
  idEn:"Male: rich cinnamon-rufous head and back, pale cheek, black bib, no cheek spot. Female duller brown.",
  idBn:"পুরুষ: গাঢ় দারুচিনি-লাল মাথা ও পিঠ, হালকা গাল, কালো বুক, গালের দাগ নেই। স্ত্রী ম্লান বাদামি।",
  whereEn:"Rare/accidental in Bangladesh (Rajshahi checklist); a hill-woodland bird of the Himalayas and East Asia — a sighting needs a photo.",
  whereBn:"বাংলাদেশে বিরল/আকস্মিক (রাজশাহী তালিকা); হিমালয় ও পূর্ব এশিয়ার পাহাড়ি বনের পাখি — দেখলে ছবি দরকার।"}
];
const FACTS=[
 {big:"3",en:"sparrow species found in Bangladesh — House, Eurasian Tree and Russet (New Age; Rajshahi checklist).",bn:"বাংলাদেশে চড়ুইয়ের প্রজাতি — পাতি, গেছো ও লাল (নিউ এজ; রাজশাহী তালিকা)।"},
 {big:"20 Mar",en:"World Sparrow Day, every year since 2010, started by the Nature Forever Society.",bn:"বিশ্ব চড়ুই দিবস, ২০১০ সাল থেকে প্রতি বছর, নেচার ফরএভার সোসাইটির উদ্যোগে।"},
 {big:"32 mm",en:"entrance hole for a sparrow nest box — big enough for a sparrow, too small for mynas and pigeons.",bn:"চড়ুইয়ের বাসা-বাক্সের মুখ — চড়ুই ঢুকবে, শালিক-কবুতর ঢুকবে না।"},
 {big:"14–16 cm",en:"House Sparrow length; the Tree Sparrow is smaller at 12.5–14 cm.",bn:"পাতি চড়ুইয়ের দৈর্ঘ্য; গেছো চড়ুই ছোট, ১২.৫–১৪ সেমি।"},
 {big:"LC",en:"House Sparrow is Least Concern globally and on the Bangladesh Red List 2015 — common, but city numbers are falling.",bn:"পাতি চড়ুই বিশ্বে ও বাংলাদেশ লাল তালিকা ২০১৫-তে স্বল্প উদ্বেগ — সাধারণ, তবে শহরে সংখ্যা কমছে।"},
 {big:"Ventilator",en:"old houses gave sparrows nesting holes; sealed modern buildings removed them — a key reason for the city decline.",bn:"পুরনো বাড়ির ভেন্টিলেটর ছিল বাসার জায়গা; বন্ধ আধুনিক ভবনে তা নেই — শহরে কমে যাওয়ার বড় কারণ।"}
];
const QUIZ=[
 {q:["How many sparrow species are found in Bangladesh?","বাংলাদেশে চড়ুইয়ের প্রজাতি কয়টি?"],o:[["3","৩"],["7","৭"],["12","১২"]],a:0},
 {q:["Which mark identifies a Eurasian Tree Sparrow?","গেছো চড়ুই চেনার চিহ্ন কোনটি?"],o:[["Grey crown","ধূসর মাথা"],["Black spot on white cheek","সাদা গালে কালো দাগ"],["Long tail","লম্বা লেজ"]],a:1},
 {q:["A male House Sparrow has…","পুরুষ পাতি চড়ুইয়ের থাকে…"],o:[["Grey crown + black bib","ধূসর মাথা + কালো বুক"],["Blue wings","নীল ডানা"],["Red bill","লাল ঠোঁট"]],a:0},
 {q:["World Sparrow Day is on…","বিশ্ব চড়ুই দিবস…"],o:[["5 June","৫ জুন"],["20 March","২০ মার্চ"],["1 January","১ জানুয়ারি"]],a:1},
 {q:["Ideal nest-box entrance hole?","বাসা-বাক্সের মুখের মাপ?"],o:[["10 mm","১০ মিমি"],["32 mm","৩২ মিমি"],["80 mm","৮০ মিমি"]],a:1},
 {q:["Why are city sparrows declining?","শহরে চড়ুই কমছে কেন?"],o:[["Sealed buildings, fewer nest holes","বন্ধ ভবন, বাসার গর্ত কম"],["Too many trees","গাছ বেশি"],["Cold winters","ঠান্ডা শীত"]],a:0},
 {q:["Chicks are fed mostly…","ছানাদের মূলত খাওয়ানো হয়…"],o:[["Fish","মাছ"],["Insects","পোকামাকড়"],["Bread only","শুধু রুটি"]],a:1},
 {q:["Tree Sparrow male and female…","গেছো চড়ুই পুরুষ-স্ত্রী…"],o:[["Look the same","দেখতে একই"],["Male is blue","পুরুষ নীল"],["Female is bigger","স্ত্রী বড়"]],a:0},
 {q:["Russet Sparrow in Bangladesh is…","বাংলাদেশে লাল চড়ুই…"],o:[["Very common","খুব সাধারণ"],["Rare / accidental","বিরল / আকস্মিক"],["A cage bird only","শুধু খাঁচার পাখি"]],a:1},
 {q:["Best help at home?","বাড়িতে সেরা সাহায্য?"],o:[["Nest box + water + no pesticide","বাসা-বাক্স + পানি + কীটনাশক নয়"],["Catch and cage","ধরে খাঁচায়"],["Cut all bushes","ঝোপ কেটে ফেলা"]],a:0}
];
function identify(cheek,crown,bib){
  if(cheek==="spot")return "tree";
  if(crown==="grey"&&bib==="broad")return "house";
  if(crown==="plain"&&bib==="none")return "house-female";
  if(crown==="cinnamon"&&bib==="broad")return "russet";
  return "unsure";
}
function nestScore(o){
  let s=0;const notes=[];
  const h=Number(o.height),hole=Number(o.hole);
  if(h>=2&&h<=4){s+=25;}else notes.push("height");
  if(hole>=32&&hole<=35){s+=25;}else notes.push("hole");
  if(o.shade){s+=20;}else notes.push("shade");
  if(!o.cats){s+=15;}else notes.push("cats");
  if(o.food){s+=15;}else notes.push("food");
  return {score:s,notes};
}
function validCount(c,today){
  if(!c||typeof c!=="object")return false;
  if(!/^\d{4}-\d{2}-\d{2}$/.test(c.date||""))return false;
  const d=new Date(c.date+"T00:00:00Z");
  if(isNaN(d)||d.toISOString().slice(0,10)!==c.date)return false;
  if(today&&c.date>today)return false;
  if(!SPECIES.some(s=>s.id===c.species)&&c.species!=="unknown")return false;
  if(!Number.isInteger(c.count)||c.count<1||c.count>500)return false;
  if(typeof c.place!=="string"||!c.place.trim()||c.place.length>80)return false;
  if(c.notes&&String(c.notes).length>300)return false;
  return true;
}
function summarise(list){
  const by={};let total=0,biggest=0;
  for(const c of list){total+=c.count;biggest=Math.max(biggest,c.count);by[c.species]=(by[c.species]||0)+c.count;}
  return {records:list.length,total,biggest,by};
}
function searchSpecies(q,status){
  q=(q||"").trim().toLowerCase();
  return SPECIES.filter(s=>(!status||status==="all"||s.status===status)&&
    (!q||s.en.toLowerCase().includes(q)||s.bn.includes(q)||s.sci.toLowerCase().includes(q)));
}
if(typeof module!=="undefined"&&module.exports){module.exports={SPECIES,FACTS,QUIZ,identify,nestScore,validCount,summarise,searchSpecies};}

/* ---------- browser UI ---------- */
if(typeof document!=="undefined"){
let lang=localStorage.getItem("sparrow-lang")||"en";
const $=id=>document.getElementById(id);
const bnD=s=>lang==="bn"?String(s).replace(/\d/g,d=>"০১২৩৪৫৬৭৮৯"[d]):String(s);
const T={
 en:{sub:"The চড়ুই beside your window — Bangladesh's 3 sparrows, how to tell them apart, and how to bring them back. Offline, no account.",
  tabs:["Guide","Species","Identify","Nest Box","My Counts","Quiz"],
  guideH:"Why the sparrow matters",guideP:"House Sparrows live with people, so their fall in sealed, pesticide-heavy cities is an early warning about the shared environment. Counts below are source-labelled; nothing here is a live census.",
  search:"Search EN / বাংলা / scientific name",all:"All",common:"Common",rare:"Rare",noRes:"No species matches.",
  idH:"Identify in 3 checks",cheek:"Cheek",crown:"Crown (top of head)",bib:"Black bib",
  cheekO:[["spot","White with black spot"],["plain","Plain, no spot"]],
  crownO:[["grey","Grey"],["chestnut","Chestnut brown"],["cinnamon","Rich cinnamon-red"],["plain","Plain buff-brown"]],
  bibO:[["broad","Broad black bib"],["small","Small black bib"],["none","No bib"]],
  idBtn:"Identify",idNote:"A shortlist from field marks, not a certain ID — females and young birds can be genuinely hard.",
  idRes:{tree:"Eurasian Tree Sparrow — the black cheek spot settles it.",house:"Male House Sparrow — grey crown + broad bib.","house-female":"Probably female House Sparrow — plain buff, pale eyebrow, no bib.",russet:"Possible Russet Sparrow — rare in Bangladesh; take a photo and get it confirmed.",unsure:"Not enough to decide — check the cheek spot first, then crown and bib."},
  nestH:"Nest-box planner",nestP:"Score your planned spot. Guidance: hole 32–35 mm, fixed 2–4 m up, shaded, safe from cats, with grain/water and shrubs nearby. A score, not a guarantee — sparrows choose.",
  height:"Height above ground (m)",hole:"Entrance hole (mm)",shade:"Shaded / sheltered spot",cats:"Cats can reach it",food:"Grain, water or shrubs nearby",nestBtn:"Score my spot",
  nestNotes:{height:"Aim for 2–4 m high, fixed firmly (not swinging).",hole:"Aim for a 32–35 mm hole — sparrow-sized, myna-proof.",shade:"Pick shade/shelter; avoid all-day harsh sun and driving rain.",cats:"Move it where cats cannot reach or ambush.",food:"Add clean water, some grain, and keep nearby shrubs unsprayed."},
  nestGood:"Good spot — put it up before the breeding season and watch from a distance.",
  countsH:"My sparrow counts",countsP:"Private log on this device only. Count at the same spot/time to see your own trend — your numbers, never uploaded.",
  date:"Date",place:"Place (e.g. Mirpur balcony)",species:"Species",count:"How many?",notes:"Notes (optional)",add:"Add count",
  unknown:"Sparrow (unsure)",records:"records",birds:"birds counted",biggest:"biggest count",empty:"No counts yet — add your first above.",
  del:"Delete",exp:"Export JSON",imp:"Import JSON",erase:"Erase all",eraseHint:"Type DELETE to erase everything",
  errPlace:"Place is required (max 80 chars).",errCount:"Count must be a whole number 1–500.",errDate:"Date must be valid and not in the future.",
  imported:"Imported.",importBad:"Import failed — file is not a valid Sparrow BD export.",erased:"All counts erased.",
  quizH:"Quiz — 10 questions",quizBtn:"Check answers",best:"Best score",
  foot:"Sources: New Age “Where did sparrows go?” (3 species in Bangladesh) · Avibase Rajshahi checklist (Russet = rare/accidental) · Jagannath Univ. J. Life Earth Sci. 2023 (Dhanmondi Lake; Arial Beel) · Financial Express (ventilators, World Sparrow Day) · Nature Forever Society (20 March, since 2010; 32 mm hole). Educational guide, not a census. Run #636, MUSE Project Factory Ω."},
 bn:{sub:"আপনার জানালার পাশের চড়ুই — বাংলাদেশের ৩ প্রজাতি, চেনার উপায়, আর ফিরিয়ে আনার পথ। অফলাইন, অ্যাকাউন্ট লাগবে না।",
  tabs:["গাইড","প্রজাতি","শনাক্ত","বাসা-বাক্স","আমার গণনা","কুইজ"],
  guideH:"চড়ুই কেন গুরুত্বপূর্ণ",guideP:"পাতি চড়ুই মানুষের সঙ্গেই থাকে, তাই বন্ধ ভবন আর কীটনাশকের শহরে ওদের কমে যাওয়া আমাদের পরিবেশের আগাম সতর্কবার্তা। নিচের সংখ্যাগুলো সূত্রসহ; এটা লাইভ জরিপ নয়।",
  search:"খুঁজুন EN / বাংলা / বৈজ্ঞানিক নাম",all:"সব",common:"সাধারণ",rare:"বিরল",noRes:"কোনো প্রজাতি মেলেনি।",
  idH:"৩টি চিহ্নে শনাক্ত করুন",cheek:"গাল",crown:"মাথার ওপর",bib:"কালো বুক",
  cheekO:[["spot","সাদা, কালো দাগসহ"],["plain","সাধারণ, দাগ নেই"]],
  crownO:[["grey","ধূসর"],["chestnut","বাদামি"],["cinnamon","গাঢ় দারুচিনি-লাল"],["plain","হালকা বাদামি"]],
  bibO:[["broad","বড় কালো বুক"],["small","ছোট কালো বুক"],["none","বুক কালো নয়"]],
  idBtn:"শনাক্ত করুন",idNote:"চিহ্ন দেখে সম্ভাব্য তালিকা, নিশ্চিত শনাক্ত নয় — স্ত্রী ও ছোট পাখি সত্যিই কঠিন।",
  idRes:{tree:"গেছো চড়ুই — গালের কালো দাগই প্রমাণ।",house:"পুরুষ পাতি চড়ুই — ধূসর মাথা + বড় কালো বুক।","house-female":"সম্ভবত স্ত্রী পাতি চড়ুই — হালকা বাদামি, চোখের ওপর দাগ, কালো বুক নেই।",russet:"সম্ভবত লাল চড়ুই — বাংলাদেশে বিরল; ছবি তুলে নিশ্চিত করুন।",unsure:"সিদ্ধান্তের জন্য যথেষ্ট নয় — আগে গালের দাগ, তারপর মাথা ও বুক দেখুন।"},
  nestH:"বাসা-বাক্স পরিকল্পনা",nestP:"জায়গাটির স্কোর দেখুন। নির্দেশনা: মুখ ৩২–৩৫ মিমি, ২–৪ মিটার উঁচুতে শক্ত করে, ছায়ায়, বিড়ালের নাগালের বাইরে, কাছে দানা/পানি ও ঝোপ। স্কোর মাত্র, নিশ্চয়তা নয় — চড়ুই নিজে বেছে নেয়।",
  height:"মাটি থেকে উচ্চতা (মিটার)",hole:"মুখের মাপ (মিমি)",shade:"ছায়া / আশ্রয় আছে",cats:"বিড়াল পৌঁছাতে পারে",food:"কাছে দানা, পানি বা ঝোপ আছে",nestBtn:"স্কোর দেখুন",
  nestNotes:{height:"২–৪ মিটার উঁচুতে, শক্ত করে লাগান (দুলবে না)।",hole:"মুখ ৩২–৩৫ মিমি রাখুন — চড়ুইয়ের মাপ, শালিক ঢুকবে না।",shade:"ছায়া/আশ্রয় বেছে নিন; সারাদিনের কড়া রোদ ও বৃষ্টি এড়ান।",cats:"বিড়াল পৌঁছাতে বা লুকিয়ে ধরতে পারে না এমন জায়গায় সরান।",food:"পরিষ্কার পানি, কিছু দানা দিন; কাছের ঝোপে কীটনাশক দেবেন না।"},
  nestGood:"ভালো জায়গা — প্রজনন মৌসুমের আগে লাগিয়ে দূর থেকে দেখুন।",
  countsH:"আমার চড়ুই গণনা",countsP:"শুধু এই ডিভাইসে ব্যক্তিগত লগ। একই জায়গা/সময়ে গুনলে নিজের ধারা দেখবেন — আপনার সংখ্যা, কোথাও আপলোড হয় না।",
  date:"তারিখ",place:"জায়গা (যেমন মিরপুর বারান্দা)",species:"প্রজাতি",count:"কয়টি?",notes:"নোট (ঐচ্ছিক)",add:"গণনা যোগ করুন",
  unknown:"চড়ুই (নিশ্চিত নয়)",records:"রেকর্ড",birds:"পাখি গোনা হয়েছে",biggest:"সবচেয়ে বড় গণনা",empty:"এখনো গণনা নেই — ওপরে প্রথমটি যোগ করুন।",
  del:"মুছুন",exp:"JSON রপ্তানি",imp:"JSON আমদানি",erase:"সব মুছুন",eraseHint:"সব মুছতে DELETE লিখুন",
  errPlace:"জায়গা আবশ্যক (সর্বোচ্চ ৮০ অক্ষর)।",errCount:"সংখ্যা ১–৫০০ পূর্ণসংখ্যা হতে হবে।",errDate:"তারিখ সঠিক ও ভবিষ্যতের নয় হতে হবে।",
  imported:"আমদানি হয়েছে।",importBad:"আমদানি ব্যর্থ — ফাইলটি সঠিক Sparrow BD রপ্তানি নয়।",erased:"সব গণনা মোছা হয়েছে।",
  quizH:"কুইজ — ১০টি প্রশ্ন",quizBtn:"উত্তর মেলান",best:"সেরা স্কোর",
  foot:"সূত্র: নিউ এজ “Where did sparrows go?” (বাংলাদেশে ৩ প্রজাতি) · অ্যাভিবেস রাজশাহী তালিকা (লাল চড়ুই বিরল/আকস্মিক) · জগন্নাথ বিশ্ববিদ্যালয় জার্নাল ২০২৩ (ধানমন্ডি লেক; আড়িয়াল বিল) · ফাইন্যান্সিয়াল এক্সপ্রেস (ভেন্টিলেটর, বিশ্ব চড়ুই দিবস) · নেচার ফরএভার সোসাইটি (২০ মার্চ, ২০১০ থেকে; ৩২ মিমি মুখ)। শিক্ষামূলক গাইড, জরিপ নয়। রান #৬৩৬, MUSE Project Factory Ω।"}
};
let tab=0;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const load=()=>{try{return JSON.parse(localStorage.getItem("sparrow-counts")||"[]");}catch{return[];}};
const save=l=>localStorage.setItem("sparrow-counts",JSON.stringify(l));
function opts(list,sel){return list.map(([v,l])=>`<option value="${v}"${v===sel?" selected":""}>${l}</option>`).join("");}
function render(){
 const t=T[lang];document.documentElement.lang=lang==="bn"?"bn":"en";
 $("langBtn").textContent=lang==="bn"?"English":"বাংলা";
 $("subtitle").textContent=t.sub;$("foot").textContent=t.foot;
 $("tabs").innerHTML=t.tabs.map((x,i)=>`<button role="tab" aria-selected="${i===tab}" data-tab="${i}">${x}</button>`).join("");
 document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{tab=+b.dataset.tab;render();});
 ["guide","species","identify","nest","counts","quiz"].forEach((n,i)=>$("tab-"+n).hidden=i!==tab);
 $("tab-guide").innerHTML=`<h2>${t.guideH}</h2><p>${t.guideP}</p><div class="grid">`+
  FACTS.map(f=>`<div class="card"><div class="big">${bnD(f.big)}</div><p>${lang==="bn"?f.bn:f.en}</p></div>`).join("")+"</div>";
 renderSpecies();renderIdentify();renderNest();renderCounts();renderQuiz();
}
function renderSpecies(){
 const t=T[lang];
 $("tab-species").innerHTML=`<h2>${t.tabs[1]}</h2>
 <label>${t.search}<input id="q" type="search"></label>
 <label>${t.species}<select id="st">${opts([["all",t.all],["common",t.common],["rare",t.rare]])}</select></label>
 <div class="grid" id="spList"></div>`;
 const draw=()=>{const list=searchSpecies($("q").value,$("st").value);
  $("spList").innerHTML=list.length?list.map(s=>`<div class="card"><h3>${lang==="bn"?s.bn:s.en}</h3>
   <p class="muted"><i>${s.sci}</i> · ${bnD(s.size)}</p>
   <span class="tag${s.status==="rare"?" rare":""}">${s.status==="rare"?t.rare:t.common}</span>
   <p>${lang==="bn"?s.idBn:s.idEn}</p><p class="muted">${lang==="bn"?s.whereBn:s.whereEn}</p></div>`).join("")
   :`<p class="muted">${t.noRes}</p>`;};
 $("q").oninput=draw;$("st").onchange=draw;draw();
}
function renderIdentify(){
 const t=T[lang];
 $("tab-identify").innerHTML=`<h2>${t.idH}</h2><p class="muted">${t.idNote}</p>
 <label>${t.cheek}<select id="iCheek">${opts(t.cheekO)}</select></label>
 <label>${t.crown}<select id="iCrown">${opts(t.crownO)}</select></label>
 <label>${t.bib}<select id="iBib">${opts(t.bibO)}</select></label>
 <button class="act" id="iBtn">${t.idBtn}</button><div id="iOut" aria-live="polite"></div>`;
 $("iBtn").onclick=()=>{const r=identify($("iCheek").value,$("iCrown").value,$("iBib").value);
  $("iOut").innerHTML=`<div class="card"><p><strong>${t.idRes[r]}</strong></p></div>`;};
}
function renderNest(){
 const t=T[lang];
 $("tab-nest").innerHTML=`<h2>${t.nestH}</h2><p>${t.nestP}</p>
 <label>${t.height}<input id="nH" type="number" min="0" max="30" step="0.1" value="3"></label>
 <label>${t.hole}<input id="nHole" type="number" min="5" max="150" value="32"></label>
 <label><input id="nShade" type="checkbox" checked style="width:auto"> ${t.shade}</label><br>
 <label><input id="nCats" type="checkbox" style="width:auto"> ${t.cats}</label><br>
 <label><input id="nFood" type="checkbox" checked style="width:auto"> ${t.food}</label><br>
 <button class="act" id="nBtn">${t.nestBtn}</button><div id="nOut" aria-live="polite"></div>`;
 $("nBtn").onclick=()=>{const r=nestScore({height:$("nH").value,hole:$("nHole").value,shade:$("nShade").checked,cats:$("nCats").checked,food:$("nFood").checked});
  $("nOut").innerHTML=`<div class="card"><div class="big">${bnD(r.score)}/100</div>
   <div class="bar"><i style="width:${r.score}%"></i></div>
   ${r.notes.length?"<ul>"+r.notes.map(n=>`<li>${t.nestNotes[n]}</li>`).join("")+"</ul>":`<p class="ok">${t.nestGood}</p>`}</div>`;};
}
function renderCounts(){
 const t=T[lang],list=load(),s=summarise(list);
 const today=new Date().toISOString().slice(0,10);
 $("tab-counts").innerHTML=`<h2>${t.countsH}</h2><p>${t.countsP}</p>
 <div class="grid">
  <div class="card"><div class="big">${bnD(s.records)}</div>${t.records}</div>
  <div class="card"><div class="big">${bnD(s.total)}</div>${t.birds}</div>
  <div class="card"><div class="big">${bnD(s.biggest)}</div>${t.biggest}</div></div>
 <label>${t.date}<input id="cDate" type="date" value="${today}"></label>
 <label>${t.place}<input id="cPlace" maxlength="80"></label>
 <label>${t.species}<select id="cSp">${SPECIES.map(x=>`<option value="${x.id}">${lang==="bn"?x.bn:x.en}</option>`).join("")}<option value="unknown">${t.unknown}</option></select></label>
 <label>${t.count}<input id="cN" type="number" min="1" max="500" value="1"></label>
 <label>${t.notes}<textarea id="cNotes" maxlength="300"></textarea></label>
 <button class="act" id="cAdd">${t.add}</button><p id="cMsg" aria-live="polite"></p>
 <div id="cList">${list.length?list.map((c,i)=>`<div class="card"><strong>${bnD(c.count)}</strong> · ${esc(c.place)} · ${bnD(c.date)} · ${esc((SPECIES.find(x=>x.id===c.species)||{en:t.unknown,bn:t.unknown})[lang==="bn"?"bn":"en"])}${c.notes?`<br><span class="muted">${esc(c.notes)}</span>`:""}<br><button class="ghost" data-del="${i}">${t.del}</button></div>`).join(""):`<p class="muted">${t.empty}</p>`}</div>
 <button class="ghost" id="cExp">${t.exp}</button>
 <label>${t.imp}<input id="cImp" type="file" accept="application/json"></label>
 <label>${t.eraseHint}<input id="cErase"></label>
 <button class="ghost" id="cEraseBtn">${t.erase}</button>`;
 $("cAdd").onclick=()=>{
  const c={date:$("cDate").value,place:$("cPlace").value.trim(),species:$("cSp").value,count:Number($("cN").value),notes:$("cNotes").value.trim()};
  const msg=$("cMsg");
  if(!c.place){msg.innerHTML=`<span class="err">${t.errPlace}</span>`;return;}
  if(!Number.isInteger(c.count)||c.count<1||c.count>500){msg.innerHTML=`<span class="err">${t.errCount}</span>`;return;}
  if(!validCount(c,today)){msg.innerHTML=`<span class="err">${t.errDate}</span>`;return;}
  const l=load();l.unshift(c);save(l);renderCounts();};
 document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{const l=load();l.splice(+b.dataset.del,1);save(l);renderCounts();});
 $("cExp").onclick=()=>{const a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([JSON.stringify({app:"sparrow-bd",counts:load()},null,2)],{type:"application/json"}));
  a.download="sparrow-bd-counts.json";a.click();URL.revokeObjectURL(a.href);};
 $("cImp").onchange=async e=>{try{const j=JSON.parse(await e.target.files[0].text());
   if(j.app!=="sparrow-bd"||!Array.isArray(j.counts)||!j.counts.every(c=>validCount(c,today)))throw 0;
   save(j.counts);renderCounts();$("cMsg").innerHTML=`<span class="ok">${t.imported}</span>`;
  }catch{$("cMsg").innerHTML=`<span class="err">${t.importBad}</span>`;}};
 $("cEraseBtn").onclick=()=>{if($("cErase").value==="DELETE"){save([]);renderCounts();$("cMsg").innerHTML=`<span class="ok">${t.erased}</span>`;}};
}
function renderQuiz(){
 const t=T[lang],best=localStorage.getItem("sparrow-best");
 $("tab-quiz").innerHTML=`<h2>${t.quizH}</h2>${best?`<p class="muted">${t.best}: ${bnD(best)}/10</p>`:""}`+
  QUIZ.map((x,i)=>`<div class="card"><p><strong>${bnD(i+1)}.</strong> ${x.q[lang==="bn"?1:0]}</p>`+
   x.o.map((o,j)=>`<label style="display:block;font-weight:400"><input type="radio" name="q${i}" value="${j}" style="width:auto"> ${o[lang==="bn"?1:0]}</label>`).join("")+"</div>").join("")+
  `<button class="act" id="qBtn">${t.quizBtn}</button><p id="qOut" aria-live="polite"></p>`;
 $("qBtn").onclick=()=>{let score=0;
  QUIZ.forEach((x,i)=>{const sel=document.querySelector(`input[name=q${i}]:checked`);if(sel&&+sel.value===x.a)score++;});
  if(!best||score>+best)localStorage.setItem("sparrow-best",score);
  $("qOut").innerHTML=`<strong>${bnD(score)}/10</strong>`;};
}
$("langBtn").onclick=()=>{lang=lang==="bn"?"en":"bn";localStorage.setItem("sparrow-lang",lang);render();};
render();
}
