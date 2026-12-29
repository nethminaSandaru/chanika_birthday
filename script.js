const notes = [
  {
    "title": "The Quiet Kind of Bright",
    "text": "Some people bring a little brightness into a room without trying, and I imagine you may be one of them. I do not know every chapter of your story, and I would never pretend that I do. I only know that, from the small things I have noticed, you made me curious to know the person behind the smile and the name.\n\nSo this first wish is simple: may you never forget how much goodness you can bring into an ordinary day. May you meet people who listen carefully, laugh with you freely, and appreciate you without asking you to become someone else. May your confidence grow, your worries feel lighter, and your plans become real one step at a time.\n\nI hope this little birthday note makes you smile. There is no expectation hidden inside it. I simply wanted to say that someone out here thinks you are worth a thoughtful surprise, and hopes this new year is gentle, bright, and wonderfully yours."
  },
  {
    "title": "A Sky Full of Possibilities",
    "text": "If this new year of your life were a sky, I would wish it full of open horizons. May you have the courage to follow the ideas that make your heart feel alive, even when the path is unfamiliar. May every challenge teach you something useful, and may every success remind you that your effort matters.\n\nI have only recently had the chance to connect with you, so there is still so much I do not know. That is part of what makes getting to know someone interesting: there are stories to hear, little details to discover, and unexpected things to learn. I would be glad if life gave us the chance to share a few conversations and discover those things naturally.\n\nFor now, please accept this wish with no pressure attached. I hope you find kind people, meaningful opportunities, peaceful evenings, and mornings that make you excited to begin again. May your possibilities be bigger than your doubts, and may you always feel free to choose the direction that is right for you."
  },
  {
    "title": "Little Reasons to Smile",
    "text": "Happiness is not always a grand celebration. Sometimes it is a favourite song at exactly the right moment, a message from someone thoughtful, a delicious treat, a funny memory, or a quiet afternoon when everything feels peaceful. My wish for you is that this year gives you hundreds of those small, lovely moments.\n\nMay you laugh until your cheeks hurt. May you have people beside you who celebrate your wins and stay kind when a day does not go as planned. May you find time for the things you enjoy, and may you never feel that you have to earn the right to rest. You deserve kindness on ordinary days too, not only on birthdays.\n\nI made this little collection because I wanted to offer something more personal than a quick greeting. I hope it feels warm rather than overwhelming. If it brings even one genuine smile, then making it was worth it. Keep collecting the little moments, Chanika. They often become the memories we treasure most."
  },
  {
    "title": "A Wish for Your Dreams",
    "text": "I hope you keep a place in your heart for every dream that matters to you. Some dreams arrive loudly, while others are quiet ideas that stay with us for years. Whatever yours may be, I hope you give them patience, attention, and a fair chance. You do not need to have everything figured out today; a meaningful life is built one thoughtful step at a time.\n\nMay your hard work meet the right opportunities. May you find the strength to begin again when something is difficult, and the wisdom to change direction when a different road feels right. I hope you are surrounded by people who encourage your growth instead of making you question your worth.\n\nI do not know yet what you hope this coming year will hold, but I genuinely hope it brings you closer to the things that make you proud of yourself. Keep believing in your own possibilities. There is so much ahead of you, and I hope the journey is as rewarding as the destination."
  },
  {
    "title": "A Gentle Kind of Connection",
    "text": "There is something lovely about meeting someone and feeling curious to know them better. It does not need to be rushed or turned into a big story. Sometimes it begins with a simple hello, a shared laugh, or a small moment that makes an ordinary day memorable. That is the spirit behind this note.\n\nI want to be honest: I had noticed you from a distance for some time, and when we finally connected, I felt happy to have the chance to say hello. I do not know what you think of me, and I would never want you to feel that you must respond in a particular way. Your comfort and your choice matter.\n\nIf you ever feel like having a conversation, I would enjoy getting to know you as a person, at a pace that feels natural to you. Until then, I wish you a year filled with sincere friendships, mutual respect, warm conversations, and the freedom to be completely yourself. May every connection in your life feel safe, kind, and genuine."
  },
  {
    "title": "The Best Is Still Ahead",
    "text": "As this birthday marks another chapter, I hope you look back with kindness toward the person you have been and look forward with excitement toward the person you are becoming. You have already made it through days that asked a lot of you. Give yourself credit for that. Growth is not always visible, but every lesson and every brave decision becomes part of your story.\n\nMay the coming months bring fresh experiences, good news, unexpected adventures, and the kind of peace that lets you breathe deeply. May you be proud of your progress without comparing your path to anyone else's. May you find reasons to celebrate yourself, even when nobody else notices the little victories.\n\nAnd one last honest thought: creating this surprise gave me a chance to express a little kindness that I had been carrying for a while. I hope you receive it in the gentle way it is meant. Thank you for being the reason I tried to make something different. Happy birthday, Chanika. May your next chapter be beautiful, meaningful, and entirely your own."
  }
];
const photoFiles = ["image1.jpeg","image2.jpeg","image3.jpeg","image4.jpeg","image5.jpeg","image6.jpeg"];
const bearNames = ["A warm hello","Bright horizons","Little joys","Dream big","A gentle connection","A beautiful chapter"];
const bearFaces = ["🐻","🐼","🐻‍❄️","🧸","🐨","🐻"];
const screens = [...document.querySelectorAll(".screen")];
let opened = new Set();
let currentBookPage = 0;
const song = document.getElementById("birthdaySong");
let musicStarted = false;

function showScreen(id){
  screens.forEach(s=>s.classList.toggle("active",s.id===id));
  window.scrollTo({top:0,behavior:"smooth"});
  if(id==="hearts") startHeartRain();
}
function startMusic(){
  if(musicStarted) return;
  song.volume=.55;
  song.play().then(()=>{musicStarted=true;document.getElementById("soundToggle").textContent="♫ Music is playing";})
    .catch(()=>{document.getElementById("soundToggle").textContent="♫ Tap to play the music";});
}
document.getElementById("soundToggle").addEventListener("click",()=>{
  if(song.paused){song.play().then(()=>{musicStarted=true;document.getElementById("soundToggle").textContent="♫ Music is playing";}).catch(()=>{});}
  else{song.pause();document.getElementById("soundToggle").textContent="♫ Play the music";}
});
document.getElementById("openSurprise").addEventListener("click",()=>{
  const value=document.getElementById("birthdayInput").value;
  const error=document.getElementById("dateError");
  if(value!=="2002-12-28"){error.textContent=value?"That date doesn't open this little surprise. Try again. ♡":"Please enter your birthday first.";return;}
  error.textContent="";
  startMusic();
  showScreen("countdown");
  let n=5;const display=document.getElementById("countNumber");display.textContent=n;
  const timer=setInterval(()=>{n--;if(n>0){display.textContent=n;}else{clearInterval(timer);showScreen("candles");}},1000);
});
document.querySelectorAll(".next").forEach(btn=>btn.addEventListener("click",()=>showScreen(btn.dataset.next)));
function renderBears(){
  const grid=document.getElementById("bearGrid");
  grid.innerHTML=notes.map((note,i)=>`<button class="bear-card" data-index="${i}" aria-label="Open wish ${i+1}: ${note.title}"><span class="bear-emoji">${bearFaces[i]}</span><span>${bearNames[i]}</span></button>`).join("");
  grid.querySelectorAll("button").forEach(btn=>btn.addEventListener("click",()=>openWish(Number(btn.dataset.index))));
}
function openWish(i){
  opened.add(i);
  document.querySelectorAll(".bear-card").forEach((b,j)=>b.classList.toggle("opened",opened.has(j)));
  document.getElementById("wishProgressText").textContent=`${opened.size} of 6`;
  document.getElementById("wishProgress").style.width=`${opened.size/6*100}%`;
  const note=notes[i];
  document.getElementById("wishPanel").innerHTML=`<article class="wish-card"><img src="assets/${photoFiles[i]}" alt="Birthday photo ${i+1} for Chanika"><div class="wish-copy"><div class="wish-no">A birthday wish · 0${i+1}</div><h2>${note.title}</h2><p>${note.text}</p></div></article>`;
  if(opened.size===6)document.getElementById("toBook").classList.remove("hidden");
}
function renderBook(){
  const n=notes[currentBookPage];
  document.getElementById("bookNumber").textContent=`0${currentBookPage+1} / 06`;
  document.getElementById("bookImage").src=`assets/${photoFiles[currentBookPage]}`;
  document.getElementById("bookImage").alt=`Memory book photo ${currentBookPage+1}`;
  document.getElementById("bookKicker").textContent=`A birthday wish · ${currentBookPage+1} of 6`;
  document.getElementById("bookTitle").textContent=n.title;
  document.getElementById("bookText").textContent=n.text;
  document.getElementById("bookDots").innerHTML=notes.map((_,i)=>`<button class="${i===currentBookPage?"active":""}" aria-label="Go to page ${i+1}" data-page="${i}"></button>`).join("");
  document.querySelectorAll("#bookDots button").forEach(b=>b.addEventListener("click",()=>{currentBookPage=Number(b.dataset.page);renderBook();}));
  document.getElementById("prevPage").disabled=currentBookPage===0;
  document.getElementById("nextPage").disabled=currentBookPage===5;
  document.getElementById("prevPage").style.opacity=currentBookPage===0?".25":"1";
  document.getElementById("nextPage").style.opacity=currentBookPage===5?".25":"1";
}
document.getElementById("prevPage").addEventListener("click",()=>{if(currentBookPage>0){currentBookPage--;renderBook();}});
document.getElementById("nextPage").addEventListener("click",()=>{if(currentBookPage<5){currentBookPage++;renderBook();}});
document.getElementById("toBook").addEventListener("click",()=>{currentBookPage=0;renderBook();showScreen("book");});
document.getElementById("finishBook").addEventListener("click",()=>showScreen("finale"));
document.getElementById("restart").addEventListener("click",()=>{opened.clear();document.getElementById("wishProgressText").textContent="0 of 6";document.getElementById("wishProgress").style.width="0";document.getElementById("toBook").classList.add("hidden");document.querySelectorAll(".bear-card").forEach(b=>b.classList.remove("opened"));document.getElementById("wishPanel").innerHTML='<div class="wish-placeholder">Your first note is waiting. Pick a bear above. ♡</div>';showScreen("welcome");});
function startHeartRain(){
 const layer=document.querySelector(".heart-rain");if(layer.dataset.started)return;layer.dataset.started="yes";
 for(let i=0;i<42;i++){const h=document.createElement("span");h.className="heart";h.textContent=["♥","♡","❤"][i%3];h.style.left=(Math.random()*100)+"%";h.style.fontSize=(12+Math.random()*20)+"px";h.style.animationDuration=(5+Math.random()*6)+"s";h.style.animationDelay=(Math.random()*5)+"s";layer.appendChild(h);}
}
renderBears();
