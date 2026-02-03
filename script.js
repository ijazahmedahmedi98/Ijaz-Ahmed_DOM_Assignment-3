// task 1 
let img = document.getElementById("myImage");
let imgSrc = img.getAttribute("src");
console.log(imgSrc);

// task 2 
function changeImage() {
  let img = document.getElementById("changeImg");
  img.setAttribute("src", "download (5).jpg");
}

// task 3
let input = document.getElementById("nameInput");
input.setAttribute("placeholder", "Enter your name");

// task 4
function enableInput() {
  let input = document.getElementById("disabledInput");
  input.removeAttribute("disabled");
}

// task 5
let para = document.getElementById("checkPara");
let hasClass = para.hasAttribute("class");

console.log(hasClass);

// task 6

function changeLink() {
  let link = document.getElementById("myLink");
  link.setAttribute("href", "https://github.com");
}

