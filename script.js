
// ==========================================
// CHANIKA'S BIRTHDAY SURPRISE
// ==========================================


// ==========================================
// 1. SIX BIRTHDAY WISHES
// ==========================================

const notes = [

  {
    title: "The Quiet Kind of Bright",

    text: `Some people bring a little brightness into a room without trying, and I imagine you may be one of them. I do not know every chapter of your story, and I would never pretend that I do. I only know that, from the small things I have noticed, you made me curious to know the person behind the smile and the name.

So this first wish is simple: may you never forget how much goodness you can bring into an ordinary day. May you meet people who listen carefully, laugh with you freely, and appreciate you without asking you to become someone else. May your confidence grow, your worries feel lighter, and your plans become real one step at a time.

I hope this little birthday note makes you smile. There is no expectation hidden inside it. I simply wanted to say that someone out here thinks you are worth a thoughtful surprise, and hopes this new year is gentle, bright, and wonderfully yours.`
  },

  {
    title: "A Sky Full of Possibilities",

    text: `If this new year of your life were a sky, I would wish it full of open horizons. May you have the courage to follow the ideas that make your heart feel alive, even when the path is unfamiliar. May every challenge teach you something useful, and may every success remind you that your effort matters.

I have only recently had the chance to connect with you, so there is still so much I do not know. That is part of what makes getting to know someone interesting: there are stories to hear, little details to discover, and unexpected things to learn. I would be glad if life gave us the chance to share a few conversations and discover those things naturally.

For now, please accept this wish with no pressure attached. I hope you find kind people, meaningful opportunities, peaceful evenings, and mornings that make you excited to begin again. May your possibilities be bigger than your doubts, and may you always feel free to choose the direction that is right for you.`
  },

  {
    title: "Little Reasons to Smile",

    text: `Happiness is not always a grand celebration. Sometimes it is a favourite song at exactly the right moment, a message from someone thoughtful, a delicious treat, a funny memory, or a quiet afternoon when everything feels peaceful. My wish for you is that this year gives you hundreds of those small, lovely moments.

May you laugh until your cheeks hurt. May you have people beside you who celebrate your wins and stay kind when a day does not go as planned. May you find time for the things you enjoy, and may you never feel that you have to earn the right to rest. You deserve kindness on ordinary days too, not only on birthdays.

I made this little collection because I wanted to offer something more personal than a quick greeting. I hope it feels warm rather than overwhelming. If it brings even one genuine smile, then making it was worth it. Keep collecting the little moments, Chanika. They often become the memories we treasure most.`
  },

  {
    title: "A Wish for Your Dreams",

    text: `I hope you keep a place in your heart for every dream that matters to you. Some dreams arrive loudly, while others are quiet ideas that stay with us for years. Whatever yours may be, I hope you give them patience, attention, and a fair chance. You do not need to have everything figured out today; a meaningful life is built one thoughtful step at a time.

May your hard work meet the right opportunities. May you find the strength to begin again when something is difficult, and the wisdom to change direction when a different road feels right. I hope you are surrounded by people who encourage your growth instead of making you question your worth.

I do not know yet what you hope this coming year will hold, but I genuinely hope it brings you closer to the things that make you proud of yourself. Keep believing in your own possibilities. There is so much ahead of you, and I hope the journey is as rewarding as the destination.`
  },

  {
    title: "A Gentle Kind of Connection",

    text: `There is something lovely about meeting someone and feeling curious to know them better. It does not need to be rushed or turned into a big story. Sometimes it begins with a simple hello, a shared laugh, or a small moment that makes an ordinary day memorable. That is the spirit behind this note.

I want to be honest: I had noticed you from a distance for some time, and when we finally connected, I felt happy to have the chance to say hello. I do not know what you think of me, and I would never want you to feel that you must respond in a particular way. Your comfort and your choice matter.

If you ever feel like having a conversation, I would enjoy getting to know you as a person, at a pace that feels natural to you. Until then, I wish you a year filled with sincere friendships, mutual respect, warm conversations, and the freedom to be completely yourself. May every connection in your life feel safe, kind, and genuine.`
  },

  {
    title: "The Best Is Still Ahead",

    text: `As this birthday marks another chapter, I hope you look back with kindness toward the person you have been and look forward with excitement toward the person you are becoming. You have already made it through days that asked a lot of you. Give yourself credit for that. Growth is not always visible, but every lesson and every brave decision becomes part of your story.

May the coming months bring fresh experiences, good news, unexpected adventures, and the kind of peace that lets you breathe deeply. May you be proud of your progress without comparing your path to anyone else's. May you find reasons to celebrate yourself, even when nobody else notices the little victories.

And one last honest thought: creating this surprise gave me a chance to express a little kindness that I had been carrying for a while. I hope you receive it in the gentle way it is meant. Thank you for being the reason I tried to make something different. Happy birthday, Chanika. May your next chapter be beautiful, meaningful, and entirely your own.`
  }

];


// ==========================================
// 2. IMAGE AND BEAR INFORMATION
// ==========================================

// IMPORTANT:
// All images are in the GitHub repository ROOT folder.
// Therefore, use ./image1.jpeg, not assets/image1.jpeg.

const photoFiles = [
  "./image1.jpeg",
  "./image2.jpeg",
  "./image3.jpeg",
  "./image4.jpeg",
  "./image5.jpeg",
  "./image6.jpeg"
];

const bearNames = [
  "A warm hello",
  "Bright horizons",
  "Little joys",
  "Dream big",
  "A gentle connection",
  "A beautiful chapter"
];

const bearFaces = [
  "🐻",
  "🐼",
  "🐻‍❄️",
  "🧸",
  "🐨",
  "🐻"
];


// ==========================================
// 3. GLOBAL VARIABLES
// ==========================================

const screens = document.querySelectorAll(".screen");

const song = document.getElementById("birthdaySong");

const soundToggle = document.getElementById("soundToggle");

let opened = new Set();

let currentBookPage = 0;

let musicStarted = false;

let countdownTimer = null;


// ==========================================
// 4. PAGE NAVIGATION
// ==========================================

function showScreen(id) {

  screens.forEach(screen => {

    screen.classList.toggle(
      "active",
      screen.id === id
    );

  });

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  if (id === "hearts") {

    startHeartRain();

  }

}


// ==========================================
// 5. MUSIC FUNCTIONS
// ==========================================

function updateMusicButton() {

  if (!song.paused) {

    soundToggle.textContent = "♫ Music is playing";

  } else {

    soundToggle.textContent = "♫ Play the music";

  }

}


async function startMusic() {

  if (!song) {

    console.error("Birthday audio element not found.");

    return;

  }

  try {

    song.volume = 0.55;

    await song.play();

    musicStarted = true;

    updateMusicButton();

    console.log("Birthday music started successfully.");

  } catch (error) {

    musicStarted = false;

    soundToggle.textContent = "♫ Tap to play the music";

    console.warn(
      "Music playback was blocked or the audio file could not load:",
      error
    );

  }

}


// Music button

soundToggle.addEventListener("click", async () => {

  if (song.paused) {

    await startMusic();

  } else {

    song.pause();

    updateMusicButton();

  }

});


// Keep button synchronized with audio

song.addEventListener("play", updateMusicButton);

song.addEventListener("pause", updateMusicButton);

song.addEventListener("error", () => {

  console.error(
    "Could not load love-me-like-you-do.mp3. Check the GitHub filename and path."
  );

  soundToggle.textContent = "♫ Music unavailable";

});


// ==========================================
// 6. BIRTHDAY DATE VALIDATION
// ==========================================

document
  .getElementById("openSurprise")
  .addEventListener("click", async () => {

    const birthdayInput =
      document.getElementById("birthdayInput");

    const error =
      document.getElementById("dateError");

    const value = birthdayInput.value;

    // Correct birthday

    if (value !== "2002-12-28") {

      error.textContent = value
        ? "That date doesn't open this little surprise. Try again. ♡"
        : "Please enter your birthday first.";

      return;

    }

    error.textContent = "";

    // Start music from the user's button interaction.

    await startMusic();

    // Open countdown

    showScreen("countdown");

    let number = 5;

    const display =
      document.getElementById("countNumber");

    display.textContent = number;

    // Prevent multiple countdown timers.

    if (countdownTimer) {

      clearInterval(countdownTimer);

    }

    countdownTimer = setInterval(() => {

      number--;

      display.textContent = number;

      // Display 0 before moving to candles.

      if (number === 0) {

        clearInterval(countdownTimer);

        countdownTimer = null;

        setTimeout(() => {

          showScreen("candles");

        }, 1000);

      }

    }, 1000);

  });


// ==========================================
// 7. NEXT PAGE BUTTONS
// ==========================================

document.querySelectorAll(".next").forEach(button => {

  button.addEventListener("click", () => {

    const nextPage = button.dataset.next;

    if (nextPage) {

      showScreen(nextPage);

    }

  });

});


// ==========================================
// 8. CREATE SIX BABY BEARS
// ==========================================

function renderBears() {

  const grid = document.getElementById("bearGrid");

  grid.innerHTML = notes.map((note, index) => {

    return `

      <button
        class="bear-card"
        data-index="${index}"
        aria-label="Open wish ${index + 1}: ${note.title}">

        <span class="bear-emoji">
          ${bearFaces[index]}
        </span>

        <span>
          ${bearNames[index]}
        </span>

      </button>

    `;

  }).join("");


  // Attach click events

  grid.querySelectorAll(".bear-card").forEach(button => {

    button.addEventListener("click", () => {

      const index = Number(button.dataset.index);

      openWish(index);

    });

  });

}


// ==========================================
// 9. OPEN INDIVIDUAL BIRTHDAY WISH
// ==========================================

function openWish(index) {

  opened.add(index);

  // Update bear appearance

  document.querySelectorAll(".bear-card").forEach(
    (bear, i) => {

      bear.classList.toggle(
        "opened",
        opened.has(i)
      );

    }
  );


  // Update progress

  const progressText =
    document.getElementById("wishProgressText");

  const progressBar =
    document.getElementById("wishProgress");

  progressText.textContent = `${opened.size} of 6`;

  progressBar.style.width =
    `${(opened.size / 6) * 100}%`;


  // Get selected birthday wish

  const note = notes[index];

  // Get corresponding photograph

  const photo = photoFiles[index];


  // Display birthday wish and photograph

  document.getElementById("wishPanel").innerHTML = `

    <article class="wish-card">

      <img
        src="${photo}"
        alt="Birthday photograph ${index + 1} for Chanika"
        loading="lazy"
        onerror="this.alt='Photograph could not be loaded'; console.error('Image failed:', this.src);"
      >

      <div class="wish-copy">

        <div class="wish-no">
          A birthday wish · 0${index + 1}
        </div>

        <h2>${note.title}</h2>

        <p>${note.text}</p>

      </div>

    </article>

  `;


  // Unlock memory book after viewing all six wishes

  if (opened.size === 6) {

    document
      .getElementById("toBook")
      .classList.remove("hidden");

  }

}


// ==========================================
// 10. MEMORY BOOK
// ==========================================

function renderBook() {

  const note = notes[currentBookPage];

  const photo = photoFiles[currentBookPage];


  // Page number

  document.getElementById("bookNumber").textContent =
    `0${currentBookPage + 1} / 06`;


  // Correct photograph path

  const bookImage =
    document.getElementById("bookImage");

  bookImage.src = photo;

  bookImage.alt =
    `Memory book photograph ${currentBookPage + 1} for Chanika`;


  // Birthday wish information

  document.getElementById("bookKicker").textContent =
    `A birthday wish · ${currentBookPage + 1} of 6`;

  document.getElementById("bookTitle").textContent =
    note.title;

  document.getElementById("bookText").textContent =
    note.text;


  // Page navigation dots

  const dots = document.getElementById("bookDots");

  dots.innerHTML = notes.map((_, index) => {

    return `

      <button
        class="${index === currentBookPage ? "active" : ""}"
        aria-label="Go to page ${index + 1}"
        data-page="${index}">

      </button>

    `;

  }).join("");


  // Dot click events

  dots.querySelectorAll("button").forEach(button => {

    button.addEventListener("click", () => {

      currentBookPage = Number(button.dataset.page);

      renderBook();

    });

  });


  // Previous and next buttons

  const previous =
    document.getElementById("prevPage");

  const next =
    document.getElementById("nextPage");


  previous.disabled = currentBookPage === 0;

  next.disabled = currentBookPage === 5;


  previous.style.opacity =
    currentBookPage === 0 ? "0.25" : "1";

  next.style.opacity =
    currentBookPage === 5 ? "0.25" : "1";

}


// ==========================================
// 11. MEMORY BOOK NAVIGATION
// ==========================================

document.getElementById("prevPage")
  .addEventListener("click", () => {

    if (currentBookPage > 0) {

      currentBookPage--;

      renderBook();

    }

  });


document.getElementById("nextPage")
  .addEventListener("click", () => {

    if (currentBookPage < 5) {

      currentBookPage++;

      renderBook();

    }

  });


// Open memory book

document.getElementById("toBook")
  .addEventListener("click", () => {

    currentBookPage = 0;

    renderBook();

    showScreen("book");

  });


// Finish memory book

document.getElementById("finishBook")
  .addEventListener("click", () => {

    showScreen("finale");

  });


// ==========================================
// 12. RESTART WEBSITE
// ==========================================

document.getElementById("restart")
  .addEventListener("click", () => {

    // Stop countdown if running

    if (countdownTimer) {

      clearInterval(countdownTimer);

      countdownTimer = null;

    }


    // Reset opened wishes

    opened.clear();


    // Reset book

    currentBookPage = 0;


    // Reset progress

    document.getElementById("wishProgressText")
      .textContent = "0 of 6";

    document.getElementById("wishProgress")
      .style.width = "0%";


    // Hide memory book button

    document.getElementById("toBook")
      .classList.add("hidden");


    // Reset bears

    document.querySelectorAll(".bear-card")
      .forEach(bear => {

        bear.classList.remove("opened");

      });


    // Reset birthday wish panel

    document.getElementById("wishPanel").innerHTML = `

      <div class="wish-placeholder">

        Your first note is waiting. Pick a bear above. ♡

      </div>

    `;


    // Reset birthday input and error

    document.getElementById("birthdayInput").value = "";

    document.getElementById("dateError").textContent = "";


    // Return to welcome page

    showScreen("welcome");

  });


// ==========================================
// 13. ANIMATED FALLING HEARTS
// ==========================================

function startHeartRain() {

  const layer = document.querySelector(".heart-rain");

  // Prevent creating duplicate heart animations.

  if (layer.dataset.started === "yes") {

    return;

  }

  layer.dataset.started = "yes";


  for (let i = 0; i < 42; i++) {

    const heart = document.createElement("span");

    heart.className = "heart";

    heart.textContent = ["♥", "♡", "❤"][i % 3];


    heart.style.left =
      (Math.random() * 100) + "%";


    heart.style.fontSize =
      (12 + Math.random() * 20) + "px";


    heart.style.animationDuration =
      (5 + Math.random() * 6) + "s";


    heart.style.animationDelay =
      (Math.random() * 5) + "s";


    layer.appendChild(heart);

  }

}


// ==========================================
// 14. INITIALIZE WEBSITE
// ==========================================

// Create all six baby bears.

renderBears();

console.log(
  "Chanika's birthday surprise website initialized successfully! ❤️"
);
