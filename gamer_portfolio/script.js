// typing animation

const text = "Gamer • Developer • Content Creator";
let index = 0;

function type(){
const element = document.getElementById("typing");

if(!element) return;

element.innerHTML = text.slice(0,index);

index++;

if(index <= text.length){
setTimeout(type,80);
}
}

type();


// particles background

particlesJS("particles-js",{

particles:{
number:{value:80},
size:{value:3},
color:{value:"#ff6600"},
line_linked:{
enable:true,
color:"#ff6600"
},
move:{speed:2}
}

});


// mouse glow effect

const glow = document.createElement("div");
glow.classList.add("cursor-glow");
document.body.appendChild(glow);

document.addEventListener("mousemove", e => {
glow.style.left = e.clientX + "px";
glow.style.top = e.clientY + "px";
});


// page transition

window.addEventListener("load", () => {
document.body.classList.add("loaded");
});

document.querySelectorAll("a").forEach(link => {

link.addEventListener("click", function(e){

if(this.href && this.hostname === location.hostname){

e.preventDefault();

document.body.classList.remove("loaded");

setTimeout(() => {
window.location = this.href;
},400);

}

});

});