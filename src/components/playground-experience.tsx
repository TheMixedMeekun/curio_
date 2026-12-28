"use client";
import {useMemo,useState} from "react";
import s from "./playground-experience.module.css";
type Question={q:string;options:string[];answer:number;why:string;hint:string};
type Game={id:string;name:string;cat:string;icon:string;desc:string;learn:string;qs:Question[]};
const games:Game[]=[
{id:"curio-map-detective",name:"Map Detective",cat:"GEOGRAPHY · OBSERVATION",icon:"⌖",desc:"Read landscapes, landmarks and climate clues to identify places.",learn:"Geography and visual observation.",qs:[
{q:"A river splits into many channels before reaching the sea. What landform is this?",options:["Delta","Plateau","Mountain pass","Reef"],answer:0,why:"A delta forms where a river deposits sediment as it enters a larger body of water.",hint:"Think of a fan-shaped river mouth."},
{q:"Which imaginary line divides Earth into the Northern and Southern Hemispheres?",options:["Prime Meridian","Equator","Tropic of Capricorn","Arctic Circle"],answer:1,why:"The Equator is the zero-degree line of latitude.",hint:"It circles the widest part of the planet."},
{q:"Which direction is opposite to north-east?",options:["North-west","South-east","South-west","East"],answer:2,why:"South-west is directly opposite north-east on a compass.",hint:"Reverse both parts of north-east."},
{q:"A place has high temperatures and heavy rainfall through most months. Which climate is most likely?",options:["Polar","Tropical rainforest","Desert","Tundra"],answer:1,why:"Tropical rainforest climates are generally warm and wet throughout the year.",hint:"Think of the Amazon Basin."},
{q:"Why are settlements often built near rivers?",options:["Rivers prevent every flood","Water, transport and fertile land","Rivers create colder summers","They remove the need for roads"],answer:1,why:"Rivers can provide water, transport routes and fertile floodplain soils, though flooding must be managed.",hint:"Think about everyday needs and farming."},
{q:"On a map with a scale of 1 cm to 5 km, what real distance does 4 cm represent?",options:["9 km","15 km","20 km","25 km"],answer:2,why:"4 × 5 km = 20 km.",hint:"Multiply the map distance by the scale."},
{q:"Which process most directly creates a V-shaped valley in the upper course of a river?",options:["Vertical erosion","Deposition","Wind transport","Evaporation"],answer:0,why:"Fast-flowing water cuts downwards into the river bed, producing a V-shaped valley.",hint:"The river is cutting down rather than spreading out."},
{q:"A coastal town is west of a mountain range. Moist air arrives from the ocean and rises over the mountains. What is likely on the eastern side?",options:["More rainfall than the coast","A rain shadow with drier conditions","Permanent snowfall everywhere","No change in rainfall"],answer:1,why:"Air loses much of its moisture as it rises and cools; descending air on the leeward side is often drier.",hint:"Think about the leeward side of a mountain."},
{q:"Two cities lie at the same latitude, but one is much cooler. Which factor could best explain the difference?",options:["Longitude alone","Altitude and ocean currents","Their names","The shape of their maps"],answer:1,why:"Higher altitude and cold ocean currents can lower local temperatures even at similar latitudes.",hint:"Latitude is not the only control on climate."}
]},
{id:"curio-codebreaker",name:"Codebreaker",cat:"LOGIC · DEDUCTION",icon:"⌘",desc:"Crack small codes and use evidence to uncover hidden rules.",learn:"Deduction and problem-solving.",qs:[
{q:"If CAT becomes DBU by moving each letter one step forward, what is DOG?",options:["EPH","CNG","EPI","FPH"],answer:0,why:"D→E, O→P and G→H. Each letter moves one place forward.",hint:"Move every letter one step forward."},
{q:"What comes next in this pattern: 2, 4, 6, 8, …?",options:["9","10","12","16"],answer:1,why:"The pattern adds 2 each time, so 8 + 2 = 10.",hint:"Look at the difference between neighbouring numbers."},
{q:"Which statement must be true if all roses are flowers?",options:["All flowers are roses","Some roses are not flowers","Every rose is a flower","No flower is a rose"],answer:2,why:"The statement says every member of the rose group belongs to the flower group.",hint:"Keep the direction of the original statement."},
{q:"A code changes each letter to the next letter in the alphabet. What does BIRD become?",options:["CJSE","CHSE","CJRD","DKTF"],answer:0,why:"B→C, I→J, R→S and D→E: CJSE.",hint:"Move each letter forward once."},
{q:"Ada is older than Bisi. Bisi is older than Chika. Who is youngest?",options:["Ada","Bisi","Chika","Cannot tell"],answer:2,why:"The order is Ada, then Bisi, then Chika from oldest to youngest.",hint:"Arrange them from oldest to youngest."},
{q:"A number is multiplied by 3, then 4 is added to give 25. What was the number?",options:["5","7","9","11"],answer:1,why:"Work backwards: 25 − 4 = 21, and 21 ÷ 3 = 7.",hint:"Undo the operations in reverse order."},
{q:"Three boxes are labelled APPLES, ORANGES and MIXED. Every label is wrong. You may pick one fruit from one box. Which box should you pick from first to identify all three?",options:["The box labelled APPLES","The box labelled ORANGES","The box labelled MIXED","Any box"],answer:2,why:"The MIXED label is wrong, so that box contains only one fruit type. Its fruit tells you what it really is; the other two follow by elimination.",hint:"Start with the label that rules out a mixed box."},
{q:"If the statement 'If it rains, the ground gets wet' is true, and the ground is not wet, what can you conclude?",options:["It definitely rained","It did not rain","The sun is shining","The statement is false"],answer:1,why:"If rain always makes the ground wet, a dry ground means the stated rain condition did not occur.",hint:"Use the contrapositive."},
{q:"A, B, C and D sit in a row. A is not at either end. B is immediately left of C. D is at the far right. Which arrangement works?",options:["A B C D","B C A D","D A B C","B A C D"],answer:0,why:"A B C D satisfies all clues: A is not at an end, B is immediately left of C, and D is at the far right.",hint:"Fix D first, then place the B-C pair."}
]},
{id:"curio-science-lab",name:"Science Lab",cat:"SCIENCE · EXPERIMENT",icon:"⚗",desc:"Explore everyday science through surprising questions and explanations.",learn:"Physics, biology and cause-and-effect.",qs:[
{q:"Why can a metal spoon feel colder than wood in the same room?",options:["Metal is always colder","Metal transfers heat away faster","Wood makes heat","Their temperatures differ"],answer:1,why:"Metal conducts heat better than wood, so it transfers heat from your hand more quickly.",hint:"The spoons can be the same temperature."},
{q:"Why do we see lightning before hearing thunder?",options:["Light travels faster than sound","Thunder happens later","Clouds block sound","Lightning is silent"],answer:0,why:"Light travels much faster than sound.",hint:"Compare the speed of light and sound."},
{q:"Which plant part mainly absorbs water from soil?",options:["Flower","Leaf","Root","Fruit"],answer:2,why:"Roots absorb water and dissolved minerals.",hint:"It is usually hidden underground."},
{q:"Which gas do plants take in for photosynthesis?",options:["Oxygen","Carbon dioxide","Nitrogen","Hydrogen"],answer:1,why:"Plants use carbon dioxide and water, with light energy, to make sugars during photosynthesis.",hint:"It is the gas humans breathe out."},
{q:"What happens to most materials when they are heated?",options:["They always shrink","Their particles move more and they often expand","They lose all mass","They stop conducting heat"],answer:1,why:"Heating usually increases particle motion; many materials expand as a result.",hint:"Think about gaps between particles."},
{q:"Which part of the cell contains most of its genetic material?",options:["Nucleus","Cell membrane","Cytoplasm","Cell wall"],answer:0,why:"In plants and animals, most DNA is housed in the nucleus.",hint:"It acts like the cell's information centre."},
{q:"A student repeats an experiment and gets very different results. What is the best next step?",options:["Choose the result they like","Hide the unusual result","Check the method and control variables","Change the conclusion first"],answer:2,why:"Reviewing the method and controlling variables helps identify sources of inconsistent results.",hint:"Investigate the process before deciding what the data means."},
{q:"Why does a sharp knife cut more easily than a blunt one when the same force is applied?",options:["It has less mass","Its smaller contact area creates greater pressure","It creates energy","It removes friction completely"],answer:1,why:"Pressure equals force divided by area. A smaller contact area produces greater pressure for the same force.",hint:"Remember pressure = force ÷ area."},
{q:"In a food chain, what is most likely to happen if a major predator disappears?",options:["Every population stays unchanged","Some prey populations may increase and affect other species","Plants stop photosynthesising","Energy enters the ecosystem"],answer:1,why:"Removing a predator can allow prey numbers to rise, creating ripple effects through the food web.",hint:"Think about how predators help regulate populations."}
]},
{id:"curio-word-web",name:"Word Web",cat:"LANGUAGE · CONNECTIONS",icon:"Aa",desc:"Find hidden connections between words and decode meanings.",learn:"Vocabulary, language and communication.",qs:[
{q:"Which word connects light, insight and understanding?",options:["Clarity","Weight","Distance","Silence"],answer:0,why:"Clarity can describe brightness and a clear understanding.",hint:"It means easy to see or understand."},
{q:"Which pair are antonyms?",options:["Ancient / old","Brief / short","Expand / contract","Silent / quiet"],answer:2,why:"Expand means grow larger; contract means become smaller.",hint:"Antonyms have opposite meanings."},
{q:"Words that sound alike but have different meanings are…",options:["Synonyms","Homophones","Acronyms","Palindromes"],answer:1,why:"Homophones sound alike but have different meanings, like hear and here.",hint:"Think of hear and here."},
{q:"What is the closest meaning of 'reluctant'?",options:["Unwilling","Delighted","Careless","Certain"],answer:0,why:"Reluctant means hesitant or unwilling to do something.",hint:"A reluctant person needs convincing."},
{q:"Which sentence uses 'their' correctly?",options:["Their going home now","The students forgot their books","Put it over their","Their is the answer"],answer:1,why:"Their is a possessive word showing that the books belong to the students.",hint:"It shows ownership."},
{q:"What figure of speech is used in 'The classroom was a zoo'?",options:["Simile","Metaphor","Alliteration","Onomatopoeia"],answer:1,why:"It directly compares the classroom to a zoo without using 'like' or 'as'.",hint:"It makes a direct comparison."},
{q:"Which sentence is in the passive voice?",options:["The chef prepared the meal","The meal was prepared by the chef","The chef is preparing lunch","The chef prepares meals"],answer:1,why:"The subject, the meal, receives the action in the passive construction 'was prepared'.",hint:"Ask whether the subject performs or receives the action."},
{q:"A writer describes a character as 'meticulous'. Which behaviour best supports that description?",options:["They rush every task","They pay careful attention to small details","They avoid all plans","They forget instructions"],answer:1,why:"Meticulous describes someone who is very careful and attentive to detail.",hint:"Think precision."},
{q:"Which sentence best avoids ambiguity?",options:["I saw her duck","When Tola called Bisi, she was cooking","I saw the bird lower its head","They told them they were late"],answer:2,why:"The sentence clearly identifies the bird and the action, unlike the other sentences which have unclear references or meanings.",hint:"Choose the sentence with only one clear interpretation."}
]},
{id:"curio-pattern-spotter",name:"Pattern Spotter",cat:"MATHS · PATTERNS",icon:"✳",desc:"Spot the rule hiding in number and shape sequences.",learn:"Numeracy and pattern recognition.",qs:[
{q:"What comes next? 3, 6, 12, 24, …",options:["30","36","48","42"],answer:2,why:"Each number doubles, so 24 becomes 48.",hint:"What operation links each pair?"},
{q:"Circle, triangle, square, circle, triangle… what comes next?",options:["Circle","Square","Triangle","Star"],answer:1,why:"The group of three shapes repeats.",hint:"Look for the repeating group."},
{q:"Which number does not belong: 9, 16, 25, 30, 36?",options:["9","16","30","36"],answer:2,why:"9, 16, 25 and 36 are square numbers. 30 is not.",hint:"Think of numbers multiplied by themselves."},
{q:"What comes next? 5, 10, 15, 20, …",options:["22","24","25","30"],answer:2,why:"The sequence increases by 5 each time.",hint:"Find the constant difference."},
{q:"Complete the pattern: 1, 4, 9, 16, …",options:["20","24","25","36"],answer:2,why:"These are square numbers: 1², 2², 3², 4², then 5² = 25.",hint:"Think of whole numbers multiplied by themselves."},
{q:"A pattern starts at 2 and doubles each time. What is the sixth term?",options:["32","48","64","128"],answer:2,why:"The terms are 2, 4, 8, 16, 32, 64.",hint:"Count the starting 2 as term one."},
{q:"What comes next? 2, 5, 11, 23, 47, …",options:["92","94","95","96"],answer:2,why:"Each term is doubled and then 1 is added: 47 × 2 + 1 = 95.",hint:"Check whether doubling and adding one explains every step."},
{q:"A sequence follows the rule n² + 1, where n starts at 1. What is the fourth term?",options:["15","16","17","18"],answer:2,why:"For n = 4, 4² + 1 = 17.",hint:"Substitute 4 for n."},
{q:"A pattern of tiles uses 4 tiles for figure 1, 7 for figure 2, 10 for figure 3. How many tiles are in figure 10?",options:["28","30","31","34"],answer:2,why:"The pattern adds 3 each time. Figure 10 has 4 + (9 × 3) = 31 tiles.",hint:"There are nine jumps from figure 1 to figure 10."}
]}

];
const extraQuestions:Record<string,Question[][]>={
"curio-map-detective":[
[
{q:"Which instrument is used to show direction on a map?",options:["Thermometer","Compass","Barometer","Ruler"],answer:1,why:"A compass shows the cardinal directions and helps with orientation.",hint:"It has a needle that points north."},
{q:"What do map symbols usually explain?",options:["The map key or legend","The weather tomorrow","The age of the paper","The map owner's name"],answer:0,why:"A map key explains what the symbols and colours represent.",hint:"Look for the small guide beside a map."}
],
[
{q:"A contour line joins places with the same what?",options:["Rainfall","Height above sea level","Population","Distance from the equator"],answer:1,why:"Contour lines connect points of equal elevation.",hint:"They help show hills and valleys."},
{q:"A ship travels from a port towards the east. Which direction is it moving?",options:["Towards sunrise direction","Towards the North Pole","Towards the west","Towards the Equator"],answer:0,why:"East is the direction in which the Sun appears to rise.",hint:"Think of the four main compass points."}
],
[
{q:"A map scale is 1:50,000. What ground distance does 2 cm represent?",options:["100 m","500 m","1 km","10 km"],answer:2,why:"2 cm × 50,000 = 100,000 cm, which is 1 km.",hint:"Convert 100,000 centimetres into kilometres."},
{q:"Why do lines of latitude never meet?",options:["They run parallel to the Equator","They are all vertical","They only exist on globes","They measure height"],answer:0,why:"Latitude lines are parallel circles around Earth, so they do not converge.",hint:"They remain the same distance apart."}
]],
"curio-codebreaker":[
[
{q:"Which item does not belong: 2, 4, 6, 9, 10?",options:["2","6","9","10"],answer:2,why:"The other numbers are even; 9 is odd.",hint:"Check whether each number is divisible by two."},
{q:"If every ZIB is a LOP and Mina is a ZIB, what must Mina be?",options:["A LOP","Not a LOP","A different species","Impossible to know"],answer:0,why:"If all ZIBs belong to the LOP group, Mina must belong to it too.",hint:"Follow the two statements in order."}
],
[
{q:"A clue says the key is not in the red or blue box. There are only red, blue and green boxes. Where is it?",options:["Red","Blue","Green","Outside all boxes"],answer:2,why:"If it is neither red nor blue, the remaining option is green.",hint:"Eliminate the two ruled-out choices."},
{q:"Four friends each shake hands with every other friend once. How many handshakes happen?",options:["4","5","6","8"],answer:2,why:"There are six unique pairs among four people.",hint:"List the pairs without counting a pair twice."}
],
[
{q:"A statement is true: 'All members of the choir can sing.' Which conclusion is valid?",options:["Everyone who sings is in the choir","A choir member can sing","No one outside the choir can sing","All singers are choir members"],answer:1,why:"The original statement only guarantees that choir members can sing.",hint:"Do not reverse the original statement."},
{q:"A number is doubled, then 7 is subtracted to give 19. What is the number?",options:["10","11","12","13"],answer:2,why:"Add 7 to get 26, then divide by 2 to get 13. Correction: the number is 13.",hint:"Undo subtraction first, then undo doubling."}
]],
"curio-science-lab":[
[
{q:"Which state of matter has a fixed shape and fixed volume?",options:["Gas","Liquid","Solid","Vapour"],answer:2,why:"A solid keeps its own shape and volume under ordinary conditions.",hint:"Think of a book or a stone."},
{q:"Which sense organ detects sound?",options:["Eye","Ear","Skin","Tongue"],answer:1,why:"The ear detects sound vibrations.",hint:"You use it to listen to music."}
],
[
{q:"Why does a puddle gradually disappear on a warm day?",options:["It freezes","It evaporates","It becomes soil","It turns into oxygen"],answer:1,why:"Heat gives water molecules energy to escape into the air as water vapour.",hint:"Liquid water changes into gas."},
{q:"Which variable should be changed deliberately in a fair experiment?",options:["Every variable","The independent variable","The result","The conclusion"],answer:1,why:"A fair test changes the independent variable while keeping other relevant conditions controlled.",hint:"It is the factor the investigator chooses to change."}
],
[
{q:"A plant kept in darkness becomes pale and weak. Which process is most directly affected?",options:["Photosynthesis","Pollination","Seed dispersal","Germination only"],answer:0,why:"Without light, photosynthesis is greatly limited, reducing the plant's ability to make sugars.",hint:"Think about how plants make food."},
{q:"In a simple circuit, what happens if the switch is open?",options:["Current flows normally","The circuit is broken and current stops","The battery doubles its voltage","The bulb becomes a motor"],answer:1,why:"An open switch breaks the conducting path, so current cannot flow around the circuit.",hint:"The path is not complete."}
]],
"curio-word-web":[
[
{q:"Which word is closest in meaning to 'generous'?",options:["Giving","Selfish","Silent","Careless"],answer:0,why:"A generous person is willing to give or share.",hint:"Think of someone who shares freely."},
{q:"What is the plural of 'criterion'?",options:["Criterions","Criteria","Criterias","Criterion's"],answer:1,why:"Criteria is the plural form of criterion.",hint:"The singular ends in -on."}
],
[
{q:"Which sentence uses a semicolon correctly?",options:["I was tired; I went to bed early.","I; was tired I went to bed.","I was; tired; I went.","I was tired; because I slept."],answer:0,why:"A semicolon can join two closely related independent clauses.",hint:"Both sides should be able to stand as sentences."},
{q:"A narrator who knows the thoughts of several characters uses which point of view?",options:["First person","Third-person omniscient","Second person","Dialogue only"],answer:1,why:"An omniscient narrator can know the inner thoughts of multiple characters.",hint:"Omniscient means all-knowing."}
],
[
{q:"Which sentence contains a dangling modifier?",options:["Walking to school, the rain began.","Walking to school, Tola saw the rain.","Tola walked to school in the rain.","The rain began while Tola walked."],answer:0,why:"The opening phrase appears to describe the rain as walking, rather than the person.",hint:"Check who is supposedly doing the action in the opening phrase."},
{q:"Which rhetorical device asks a question for effect rather than to get an answer?",options:["Rhetorical question","Onomatopoeia","Euphemism","Irony"],answer:0,why:"A rhetorical question is asked to make a point or prompt thought, not to receive an answer.",hint:"The speaker usually already knows the answer."}
]],
"curio-pattern-spotter":[
[
{q:"What comes next? 7, 14, 21, 28, …",options:["32","35","36","42"],answer:1,why:"The sequence increases by 7 each time.",hint:"Find the repeated addition."},
{q:"Which shape has exactly three sides?",options:["Pentagon","Triangle","Hexagon","Square"],answer:1,why:"A triangle has three sides.",hint:"The prefix tri- means three."}
],
[
{q:"What comes next? 1, 3, 6, 10, 15, …",options:["18","20","21","25"],answer:2,why:"The differences are +2, +3, +4, +5, so the next difference is +6.",hint:"Look at how the gaps change."},
{q:"A pattern repeats red, blue, blue, red, blue, blue. What is the 8th colour?",options:["Red","Blue","Green","Yellow"],answer:1,why:"The three-colour cycle repeats; positions 7, 8, 9 are red, blue, blue.",hint:"Group the sequence in threes."}
],
[
{q:"A sequence follows 2n + 3. What is its 8th term?",options:["16","18","19","21"],answer:2,why:"Substitute n = 8: 2 × 8 + 3 = 19.",hint:"Replace n with 8."},
{q:"A tile pattern grows by adding 4 tiles each step. Figure 1 has 3 tiles. How many tiles does figure 12 have?",options:["43","44","47","48"],answer:2,why:"There are eleven increases: 3 + (11 × 4) = 47.",hint:"Count the jumps from figure 1 to figure 12."}
]]
};
function shuffle<T>(items:T[]):T[]{const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function buildQuestionSet(game:Game):Question[]{
 const extra=extraQuestions[game.id]||[[],[],[]];
 return [0,1,2].flatMap(level=>shuffle([...game.qs.slice(level*3,level*3+3),...(extra[level]||[])]).slice(0,3).map(question=>{
  const order=shuffle(question.options.map((option,index)=>({option,index})));
  return {...question,options:order.map(x=>x.option),answer:order.findIndex(x=>x.index===question.answer)};
 }));
}
const levels=["EASY","INTERMEDIATE","HARD"];
export default function PlaygroundExperience(){
const [id,setId]=useState(games[0].id),[roundQuestions,setRoundQuestions]=useState<Question[]>(()=>buildQuestionSet(games[0])),g=useMemo(()=>({...((games.find(x=>x.id===id)||games[0])),qs:roundQuestions}),[id,roundQuestions]);
const [n,setN]=useState(0),[pick,setPick]=useState(-1),[feedback,setFeedback]=useState(""),[done,setDone]=useState<Record<string,number[]>>({}),[points,setPoints]=useState(0),[notice,setNotice]=useState(""),[busy,setBusy]=useState(false);
const solved=done[id]||[],q=g.qs[n],total=Object.values(done).reduce((a,v)=>a+v.length,0),level=levels[Math.floor(n/3)],completed=solved.length===g.qs.length;
function selectGame(next:string){const target=games.find(x=>x.id===next)||games[0];setId(next);setRoundQuestions(buildQuestionSet(target));setDone(v=>({...v,[next]:[]}));setN(0);setPick(-1);setFeedback("");}
async function check(){if(pick<0||solved.includes(n)||busy)return;if(pick!==q.answer){setFeedback("Not quite. "+q.hint);return;}setDone(v=>({...v,[id]:[...(v[id]||[]),n]}));setFeedback("That's it! "+q.why);setBusy(true);try{const r=await fetch("/api/playground/score",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({game_slug:id,score:100,duration_seconds:30,result:{round:n+1,difficulty:level}})});const d=await r.json();if(r.ok&&d.points){setPoints(p=>p+d.points);setNotice("✦ +"+d.points+" Curio points added.");}else if(!r.ok)setNotice(d.error||"Sign in to save points.");}catch{setNotice("Round complete. Points could not sync.");}finally{setBusy(false);}}
function next(){if(n<g.qs.length-1){setN(v=>v+1);setPick(-1);setFeedback("");}else{setFeedback("You've completed all 9 rounds in "+g.name+". Choose another world to keep exploring.");}}
return <main className={s.shell}><header className={s.hero}><div className={s.kicker}>✦ THE CURIOSITY PLAYGROUND</div><h1>Give your mind<br/><i>somewhere to play.</i></h1><p>Five little worlds to explore. Crack a code, follow a clue, test a theory or spot a pattern. No pressure — just the joy of figuring things out.</p><div className={s.stats}><span>✧ {points} points this visit</span><span>{total} discoveries made</span><span>75 questions in the pool</span></div></header>
<section className={s.catalog}><div className={s.sectionHead}><span>CHOOSE YOUR ADVENTURE</span><p>Every game moves from easy to intermediate to hard. Keep going round by round.</p></div><div className={s.gameGrid}>{games.map((x,i)=><button key={x.id} onClick={()=>selectGame(x.id)} className={id===x.id?s.gameTile+" "+s.chosen:s.gameTile}><small>0{i+1} · {x.cat}</small><b>{x.icon}</b><strong>{x.name}</strong><span>{x.desc}</span><em>{(done[x.id]||[]).length}/9 solved</em></button>)}</div></section>
<section className={s.gameArea}><article className={s.game}><div className={s.meta}><span>{g.cat}</span><span>ROUND {n+1} / 9 · {level}</span></div><div className={s.glyph}>{g.icon}</div><div className={s.tag}>{g.name.toUpperCase()}</div><h2>{q.q}</h2><p className={s.instruction}>{g.learn}</p><div className={s.options}>{q.options.map((o,i)=><button key={o} onClick={()=>setPick(i)} disabled={solved.includes(n)||!!feedback&&pick===q.answer} className={pick===i?s.optionActive:s.option}>{String.fromCharCode(65+i)} <span>{o}</span></button>)}</div><button className={s.primary} onClick={check} disabled={pick<0||solved.includes(n)||busy}>{busy?"Saving…":solved.includes(n)?"Round completed":"Lock in my answer ↗"}</button>{feedback&&<p className={s.feedback}>{feedback}</p>}<div className={s.foot}><span>{solved.length}/9 solved</span><button onClick={next} disabled={!solved.includes(n)}>{n===8?"Finish game":"Next round →"}</button></div></article><aside className={s.side}><div className={s.reward}><small>YOUR CURRENT LEVEL</small><strong>{level}</strong><p>{n<3?"Build your foundations.":n<6?"Connect ideas and apply what you know.":"Take on the tougher challenges."}</p></div><div className={s.tip}><b>THE PLAYGROUND RULE</b><p>Try an answer, read the explanation and notice something new. Curiosity is the real reward.</p></div><div className={s.tip}><b>YOUR PROGRESS</b><p>{solved.length} of 9 rounds solved in this world. {completed?"World complete!":""}</p></div></aside></section>{notice&&<button className={s.notice} onClick={()=>setNotice("")}>{notice} ×</button>}<nav className={s.bottomNav}><a href="/">⌂<small>Home</small></a><a href="/reads">⌁<small>Reads</small></a><a href="/expeditions">✧<small>Expeditions</small></a><a className={s.navActive} href="/playground">✳<small>Playground</small></a><a href="/community">◌<small>Community</small></a></nav></main>;
}
