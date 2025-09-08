 let boxes = document.querySelectorAll(".box"); 
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true;  
let count = 0; 
let isMuted = false; 

let clickSound = new Audio("click.mp3");    
let bgMusic = new Audio("bg.mp3"); 
let winMusic = new Audio("WinMusic.wav");  

bgMusic.loop = true;  
bgMusic.volume = 0.4;  
winMusic.loop = false; 
winMusic.volume = 0.6;

const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

const resetGame = () => {
  turnO = true;
  count = 0;
  enableBoxes();
  msgContainer.classList.add("hide");

  winMusic.pause();
  winMusic.currentTime = 0;

  bgMusic.currentTime = 0;

  if (!isMuted) {
    bgMusic.play().catch(() => {
      console.log("Music will start after first user click (browser autoplay policy).");
    });
};
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {
  
    if (!isMuted && bgMusic.paused) {
      bgMusic.play();
    }

    clickSound.currentTime = 0;  
    if (!isMuted) clickSound.play();
 
    if (turnO) {
      box.innerText = "O";
      turnO = false;
    } else {
      box.innerText = "X";
      turnO = true;
    }
    box.disabled = true;
    count++;

    let isWinner = checkWinner();

    if (count === 9 && !isWinner) {
      gameDraw();
    }
  });
});

const gameDraw = () => {
  msg.innerText = `Game was a Draw.`;
  msgContainer.classList.remove("hide");
  disableBoxes();

  bgMusic.pause();
};

const disableBoxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const enableBoxes = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};

 const fireConfetti=()=> {
  let duration = 3 * 1000; 
  let end = Date.now() + duration;

  (function frame() {
    
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 55,
      origin: { x: 0 }
    });
   
    confetti({
      particleCount: 5,
      angle: 120,
      spread: 55,
      origin: { x: 1 }
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}


const showWinner = (winner) => {
  msg.innerText = `Congratulations, Winner is ${winner}`;
  msgContainer.classList.remove("hide");
  disableBoxes();
 
  bgMusic.pause();

  winMusic.currentTime = 0;
  if (!isMuted) winMusic.play();
  
  fireConfetti();
};

const checkWinner = () => {
  for (let pattern of winPatterns) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;

    if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        showWinner(pos1Val);
        return true;
      }
    }
  }
 return false;
};

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);

window.addEventListener("load", () => {
  bgMusic.play().catch(() => {
    console.log("Waiting for user interaction to start background music...");
  });
});

 

 
