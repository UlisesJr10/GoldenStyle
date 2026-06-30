window.addEventListener("scroll", () => {

const header = document.getElementById("header");

header.classList.toggle(
"header-scroll",
window.scrollY > 50
);

});

function reveal(){

const reveals =
document.querySelectorAll(".reveal");

for(let i=0;i<reveals.length;i++){

let altura =
window.innerHeight;

let visible = 100;

let top =
reveals[i].getBoundingClientRect().top;

if(top < altura - visible){

reveals[i].classList.add("active");

}

}

}

window.addEventListener("scroll", reveal);

reveal();