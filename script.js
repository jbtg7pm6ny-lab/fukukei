const photos = document.querySelectorAll(".slider img");
let now = 0;

setInterval(() => {
    photos[now].style.display = "none";
    now = (now + 1) % photos.length;
    photos[now].style.display = "block";
}, 3000);

document.querySelector(".next").addEventListener("click", () => {
    photos[now].style.display = "none";
    now = (now + 1) % photos.length;
    photos[now].style.display = "block";
});

document.querySelector(".prev").addEventListener("click", () => {
    photos[now].style.display = "none";
    now = (now - 1 + photos.length) % photos.length;
    photos[now].style.display = "block";
});

const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("header nav");

menuBtn.addEventListener("click", function (){
    nav.classList.toggle("open");
    document.body.classList.toggle("menu-open");
});