let mychoice;
let startingnumber = 1;
let helloon = 1;
let leftGroup = Math.floor(Math.random() * 2);
let win;
let rightGroup = [];
let number;
let number2;
let leftimg1 = document.getElementById("leftimg1");
let leftimg2 = document.getElementById("leftimg2");
let leftimg3 = document.getElementById("leftimg3");
let leftimg4 = document.getElementById("leftimg4");
let leftimg5 = document.getElementById("leftimg5");
let leftimg6 = document.getElementById("leftimg6");
let rightimg1 = document.getElementById("rightimg1");
let rightimg2 = document.getElementById("rightimg2");
let rightimg3 = document.getElementById("rightimg3");
let rightimg4 = document.getElementById("rightimg4");
let rightimg5 = document.getElementById("rightimg5");
let rightimg6 = document.getElementById("rightimg6");
let scissorspic = document.getElementById("scissorspicture");
let rockpic = document.getElementById("rockpicture");
let paperspic = document.getElementById("paperpicture");
let startbutton = document.getElementById("startbutton");
let leftside = document.getElementById("leftside");
let rightside = document.getElementById("rightside");
let rpsImgsContainer = document.getElementById("rpsImgsContainer");
let displaynum3 = document.getElementById("numthree");
let displaynum2 = document.getElementById("numtwo");
let displaynum1 = document.getElementById("numone");
let groups = document.querySelectorAll(".group");
let youwon = document.getElementById("youwon");
let youlose = document.getElementById("youlose");
let draw = document.getElementById("draw");

let rimg1 = "./right side rock.jpg";
let rimg2 = "./right side pappers.jpg";
let rimg3 = "./right side scissors.jpg";

const drawsound = new Audio("./fail-144746.mp3");
const winsound = new Audio("./success-videogame-sfx-423626.mp3");
const losesound = new Audio("./negative_beeps-6008.mp3");
const sayone = new Audio("./epic-voice-says-1-183999.mp3");
const saytwo = new Audio("./epic-voice-says-2-184000.mp3");
const saythree = new Audio("./epic-voice-says-3-184001.mp3");

drawsound.preload = "auto";
winsound.preload = "auto";
losesound.preload = "auto";
sayone.preload = "auto";
saytwo.preload = "auto";
saythree.preload = "auto";

function rightGroupNumbers() {
  rightGroup = [];
  while (rightGroup.length < 3) {
    const random = Math.floor(Math.random() * 3);
    if (!rightGroup.includes(random)) {
      rightGroup.push(random);
    }
  }
}

startbutton.addEventListener("click", function () {
  groups.forEach(function (group) {
    group.classList.remove("spin3");
  });
  startbutton.style.display = "none";
  rpsImgsContainer.style.display = "flex";
  rightGroupNumbers();
  switch (rightGroup[0]) {
    case 0:
      rightimg4.src = "./right side rock.jpg";
      break;
    case 1:
      rightimg4.src = "./right side pappers.jpg";
      break;
    case 2:
      rightimg4.src = "./right side scissors.jpg";
      break;
  }
  switch (rightGroup[1]) {
    case 0:
      rightimg2.src = "./right side rock.jpg";
      rightimg5.src = "./right side rock.jpg";
      break;
    case 1:
      rightimg2.src = "./right side pappers.jpg";
      rightimg5.src = "./right side pappers.jpg";
      break;
    case 2:
      rightimg2.src = "./right side scissors.jpg";
      rightimg5.src = "./right side scissors.jpg";
      break;
  }
  switch (rightGroup[2]) {
    case 0:
      rightimg3.src = "./right side rock.jpg";
      rightimg6.src = "./right side rock.jpg";

      break;
    case 1:
      rightimg3.src = "./right side pappers.jpg";
      rightimg6.src = "./right side pappers.jpg";
      break;
    case 2:
      rightimg3.src = "./right side scissors.jpg";
      rightimg6.src = "./right side scissors.jpg";
      break;
  }
});

rockpic.addEventListener("click", function () {
  rpsImgsContainer.style.display = "none";
  mychoice = 0;
  leftimg4.src = "./left side rock.png";
  switch (leftGroup) {
    case 0:
      leftimg2.src = "./left side paper.png";
      leftimg5.src = "./left side paper.png";
      leftimg3.src = "./left side scissers.png";
      leftimg6.src = "./left side scissers.png";
      break;
    case 1:
      leftimg3.src = "./left side paper.png";
      leftimg6.src = "./left side paper.png";
      leftimg2.src = "./left side scissers.png";
      leftimg5.src = "./left side scissers.png";
      break;
  }
});

rockpic.addEventListener("click", start);

paperspic.addEventListener("click", function () {
  rpsImgsContainer.style.display = "none";
  mychoice = 1;
  leftimg4.src = "./left side paper.png";
  switch (leftGroup) {
    case 0:
      leftimg2.src = "./left side scissers.png";
      leftimg5.src = "./left side scissers.png";
      leftimg3.src = "./left side rock.png";
      leftimg6.src = "./left side rock.png";
      break;
    case 1:
      leftimg3.src = "./left side scissers.png";
      leftimg6.src = "./left side scissers.png";
      leftimg2.src = "./left side rock.png";
      leftimg5.src = "./left side rock.png";
      break;
  }
});
paperspic.addEventListener("click", start);

scissorspic.addEventListener("click", function () {
  rpsImgsContainer.style.display = "none";
  mychoice = 2;
  leftimg4.src = "./left side scissers.png";
  switch (leftGroup) {
    case 0:
      leftimg2.src = "./left side rock.png";
      leftimg5.src = "./left side rock.png";
      leftimg3.src = "./left side paper.png";
      leftimg6.src = "./left side paper.png";
      break;
    case 1:
      leftimg3.src = "./left side rock.png";
      leftimg6.src = "./left side rock.png";
      leftimg2.src = "./left side paper.png";
      leftimg5.src = "./left side paper.png";
      break;
  }
});
scissorspic.addEventListener("click", start);

function start() {
  let timer = setInterval(function () {
    if (startingnumber === 1) {
      displaynum3.style.display = "inline";
      saythree.play();
      groups.forEach(function (group) {
        group.classList.add("spin3");
      });
      helloon = 0;
      if (mychoice === rightGroup[0]) {
        win = 2;
      } else if (mychoice === 0 && rightGroup[0] === 2) {
        win = 1;
      } else if (mychoice === 1 && rightGroup[0] === 0) {
        win = 1;
      } else if (mychoice === 2 && rightGroup[0] === 1) {
        win = 1;
      } else {
        win = 0;
      }
    }

    if (startingnumber === 2) {
      displaynum3.style.display = "none";
      displaynum2.style.display = "inline";
      saytwo.play();
      switch (mychoice) {
        case 0:
          leftimg1.src = "./left side rock.png";
          break;
        case 1:
          leftimg1.src = "./left side paper.png";
          break;
        case 2:
          leftimg1.src = "./left side scissers.png";
          break;
      }
    }
    if (startingnumber === 3) {
      displaynum2.style.display = "none";
      displaynum1.style.display = "inline";
      sayone.play();
      switch (rightGroup[0]) {
        case 0:
          rightimg1.src = "./right side rock.jpg";
          break;
        case 1:
          rightimg1.src = "./right side pappers.jpg";
          break;
        case 2:
          rightimg1.src = "./right side scissors.jpg";
          break;
      }
    }
    if (startingnumber === 4) {
      displaynum1.style.display = "none";

      if (win === 2) {
        drawsound.play();
        draw.style.display = "inline";
      }
      if (win === 1) {
        winsound.play();
        youwon.style.display = "inline";
      }
      if (win === 0) {
        losesound.play();
        youlose.style.display = "inline";
      }
    }
    if (startingnumber === 5) {
      draw.style.display = "none";
      youwon.style.display = "none";
      youlose.style.display = "none";
      startbutton.style.display = "flex";
      clearInterval(timer);
      startingnumber = 0;
      helloon = 1;
    }

    startingnumber++;
  }, 1600);
}
// Disable scrolling manually
leftside.addEventListener(
  "wheel",
  function (e) {
    e.preventDefault();
  },
  { passive: false }
);

leftside.addEventListener(
  "touchmove",
  function (e) {
    e.preventDefault();
  },
  { passive: false }
);

// Disable scrolling manually
rightside.addEventListener(
  "wheel",
  function (e) {
    e.preventDefault();
  },
  { passive: false }
);

rightside.addEventListener(
  "touchmove",
  function (e) {
    e.preventDefault();
  },
  { passive: false }
);

let hello = setInterval(function () {
  if (helloon === 1) {
    number = Math.floor(Math.random() * 3);
    number2 = Math.floor(Math.random() * 3);
    if (number === 0) {
      leftimg1.src = "left side paper.png";
    }
    if (number === 1) {
      leftimg1.src = "left side rock.png";
    }
    if (number === 2) {
      leftimg1.src = "left side scissers.png";
    }
    if (number2 === 0) {
      rightimg1.src = "right side pappers.jpg";
    }
    if (number2 === 1) {
      rightimg1.src = "right side rock.jpg";
    }
    if (number2 === 2) {
      rightimg1.src = "right side scissors.jpg";
    }
  }
}, 700);
