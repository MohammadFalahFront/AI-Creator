const bubbles = document.querySelector(".bubbles");
const pages_main = document.querySelector(".pages-main ul");
const pages_aside = document.querySelector(".pages-aside") 

for (let i = 0; i < 30; i++) {
  let span = document.createElement("span");
  if (i % 2 == 0) {
    span.className = "R";
  }
  span.style.left = "50%";
  let num = Math.random();
  span.style = `--i:${10 * num};`;
  bubbles.appendChild(span);
}

for (let i = 0; i < 30; i++) {
  let span = document.createElement("span");
  if (i % 2 == 0) {
    span.className = "R";
  }
  let num = Math.random();
  span.style = `--i:${10 * num};`;
  bubbles.appendChild(span);
}

let pages = false;
pages_aside.onclick = () => {
  pages = !pages
  if(pages){
  pages_main.style.left = "2rem"
  } else {
  pages_main.style.left = "-12rem"
  }
}