const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.onclick = () => {
    navLinks.classList.toggle("active");
};

// Typing Effect

const text = [
    "AI & DS Student",
    "Web Developer",
    "JavaScript Enthusiast",
    "Machine Learning Learner"
];

let index = 0;
let char = 0;
let typing = document.querySelector(".typing");

function type(){

    if(char < text[index].length){

        typing.textContent += text[index].charAt(char);

        char++;

        setTimeout(type,100);

    }

    else{

        setTimeout(erase,1500);

    }

}

function erase(){

    if(char>0){

        typing.textContent=text[index].substring(0,char-1);

        char--;

        setTimeout(erase,50);

    }

    else{

        index++;

        if(index>=text.length){

            index=0;

        }

        setTimeout(type,300);

    }

}

type();

// Scroll Animation

const observer = new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

document.querySelectorAll("section").forEach(section=>{

section.classList.add("hidden");

observer.observe(section);

});

// Contact Form

document.querySelector("form").addEventListener("submit",function(e){

e.preventDefault();

alert("Thank you! Your message has been sent.");

this.reset();

});
