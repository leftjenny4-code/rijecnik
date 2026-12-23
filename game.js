(()=> {
"use strict";
const ANSWERS=["MAČKA","SUNCE","SREĆA","ŽIVOT","PTICA","OBLAK","ZEBRA","ŠKOLA","DUNJA","TORBA","KAMEN","JESEN","LJETO","SLIKA","BRAVA","DRUŽE","ZVONO","PESMA","ZRAKA","MLADI","ZELEN","VJETAR","MORE?","KRUHA"];
const WORDS=new Set(ANSWERS.filter(w=>w.length===5&&!w.includes("?")).concat(["IGRAČ","KUĆA?","VODA?","MOST?","GRAD?","LIST?","KROV?","SNIJEG","VLAK?"]).filter(w=>w.length===5&&!w.includes("?")));
const DAILY=ANSWERS.filter(w=>w.length===5&&!w.includes("?"));
const KEYS=["QWERTZUIOP","ASDFGHJKLČĆ","ŽXCVBNMĐŠ"];
const $=id=>document.getElementById(id);
let answer="",guess="",row=0,finished=false,history=[],stats=loadStats();
function loadStats(){try{return JSON.parse(localStorage.getItem("bukvar-stats"))||{wins:0,played:0,streak:0}}catch{return {wins:0,played:0,streak:0}}}
function saveStats(){localStorage.setItem("bukvar-stats",JSON.stringify(stats));$("wins").textContent=stats.wins;$("played").textContent=stats.played;$("streak").textContent=stats.streak}
function chooseWord(){const day=Math.floor(Date.now()/86400000);return DAILY[day%DAILY.length]}
function start(){answer=chooseWord();guess="";row=0;finished=false;history=[];$("modal").classList.remove("show");$("message").textContent="Sretno! Pronađi skrivenu riječ.";render()}
function render(){
 const board=$("board");board.innerHTML="";
 for(let r=0;r<6;r++){const line=document.createElement("div");line.className="row";for(let c=0;c<5;c++){const tile=document.createElement("div");tile.className="tile";const h=history[r];if(h){tile.textContent=h.word[c];tile.classList.add(h.colors[c])}else if(r===row){tile.textContent=guess[c]||"";if(guess[c])tile.classList.add("filled")}line.appendChild(tile)}board.appendChild(line)}
 const kb=$("keyboard");kb.innerHTML="";
 KEYS.forEach((letters,index)=>{const line=document.createElement("div");line.className="keyrow";if(index===2)addKey(line,"⌫",true,backspace);for(const ch of letters)addKey(line,ch,false,()=>add(ch));if(index===2)addKey(line,"ENTER",true,submit);kb.appendChild(line)});
}
function addKey(parent,label,wide,fn){const b=document.createElement("button");b.className="key"+(wide?" wide":"");b.textContent=label;b.type="button";b.addEventListener("click",fn);if(!wide){let status="";history.forEach(h=>h.word.split("").forEach((ch,i)=>{if(ch===label){if(h.colors[i]==="correct")status="correct";else if(h.colors[i]==="present"&&status!=="correct")status="present";else if(!status)status="absent"}}));if(status)b.classList.add(status)}parent.appendChild(b)}
function add(ch){if(finished||guess.length>=5)return;guess+=ch;render()}
function backspace(){if(finished)return;guess=guess.slice(0,-1);render()}
function submit(){if(finished)return;if(guess.length!==5){$("message").textContent="Riječ mora imati pet slova.";return}if(!WORDS.has(guess)){$("message").textContent="Riječ nije u rječniku ove verzije. Pokušaj drugu.";return}
 const remaining=answer.split(""),colors=Array(5).fill("absent");
 for(let i=0;i<5;i++)if(guess[i]===answer[i]){colors[i]="correct";remaining[i]=null}
 for(let i=0;i<5;i++)if(colors[i]!=="correct"){const p=remaining.indexOf(guess[i]);if(p!==-1){colors[i]="present";remaining[p]=null}}
 history.push({word:guess,colors});row++;const won=guess===answer;guess="";
 if(won||row===6){finished=true;stats.played++;if(won){stats.wins++;stats.streak++}else stats.streak=0;saveStats();$("result-title").textContent=won?"🎉 Bravo!":"Kraj igre";$("result-text").textContent=won?`Pogodila si riječ ${answer} u ${row}. pokušaju.`:`Skrivena riječ bila je ${answer}.`; $("modal").classList.add("show");$("message").textContent=won?"Odlično odigrano!":"Pokušaj ponovo sutra."}else $("message").textContent="Dobar pokušaj! Nastavi.";render()}
$("enter").addEventListener("click",submit);$("new").addEventListener("click",start);$("again").addEventListener("click",start);
document.addEventListener("keydown",e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;if(e.key==="Enter")submit();else if(e.key==="Backspace")backspace();else if(/^[a-zčćđšž]$/i.test(e.key))add(e.key.toLocaleUpperCase("bs-BA"))});
saveStats();start();
})();