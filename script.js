let startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", function(){
    alert("Welcome to Full Stack Development!");
});


let themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function(){
    document.body.classList.toggle("dark");
});