let stage = 1;
let seedUnlocked = false;
let secondsGrown = 0;
let clock = document.getElementById("clock");
let title = document.getElementById("title");
let growingDiv = document.getElementById("growingdiv");
let cloudImg = document.getElementById("cloud-img");
let seedImg = document.getElementById("seed-img");
let stemspot = document.getElementById("stemspot");
let soil = document.getElementById("soilbase");


function changeDivSize(size) {
    growingDiv.style.width = size;
    growingDiv.style.height = size; 
}

//seed cannot be dragged priro to content reveal 1
function plantSeed() {
    if (stage !==1 || seedUnlocked) return; 
    seedUnlocked = false;
    
    setTimeout(growStep, 1000);
}




