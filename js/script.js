let stage = 1;
let seedUnlocked = false;
let secondsGrown = 0;
let growthClock = document.getElementById("growth-clock");
let title = document.getElementById("title");
let growingDiv = document.getElementById("growingdiv");
let cloudImg = document.getElementById("cloud-img");
let seedImg = document.getElementById("seed-img");
let stemSpot = document.getElementById("stemSpot");
let soil = document.getElementById("soil");
let rootspot = document.getElementById("rootspot");
let scrollword = document.getElementById("scrollword");


function changeDivSize(size) {
    growingDiv.style.width = size;
    growingDiv.style.height = size; 
}

//seed cannot be dragged priro to content reveal 1
function plantSeed() {
    if (stage !==1 || !seedUnlocked) return; 
    seedUnlocked = false;
    seedImg.draggable = false; 

//plant stem div 
let firststem = document.createElement("div");
firststem.id = "plantstem";
firststem.className = "smallstem";
    stemSpot.appendChild(firststem);
changeDivSize("270px");

stage = 2;
document.body.className = "stage2";
if (title) {
    title.innerHTML = "Change is ?"
}
//W3Schools. (n.d.). js timers. https://www.w3schools.com/js/js_timers.asp. 
setTimeout(growStep, 1000); }


function growStep() {
    if (stage >=2) {
        secondsGrown++;
        let plantstem = document.getElementById("plantstem")
        if (plantstem) {
            plantstem.style.height = "100px";
        }

        //display timer 
//W3Schools. (n.d.). js timers. https://www.w3schools.com/js/js_timers.asp. 
        myDisplayer();
        setTimeout(growStep, 1000);
    }}
//W3Schools. (n.d.). js timers. https://www.w3schools.com/js/js_timers.asp. 
        function myDisplayer() {
        growthClock.innerHTML = secondsGrown;
        }
    //seed unlock after clearing cloud 
    cloudImg.addEventListener("mouseover", function () {
        if (stage == 1 && !seedUnlocked) {
            cloudImg.className = "revealed";
            seedUnlocked = true;
        }})

        //dragstart, dragover, drop for seed is from:Modzilla Developer Network (n.d.). HTMLElements: drag events. https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/drag_event.
        seedImg.addEventListener("dragstart", function (event) {
            if (stage !==1 || !seedUnlocked) {
                event.preventDefault();
            }})
            soil.addEventListener("dragover", function (event) {
                if (stage === 1 && seedUnlocked) {
                    event.preventDefault();
                } 
            })
            soil.addEventListener("drop", function (event) {
                if (stage === 1 && seedUnlocked) {
                    event.preventDefault();
                    plantSeed();
                }
            })
            soil.addEventListener("click", function () {
                plantSeed();
            })

            //reveal roots 
     window.addEventListener("scroll", function () {
        if (stage >= 2 && window.scrollY > 50) {
          rootspot.className = "rootgrown";
          rootspot.style.display = "block";
          if (stage === 2) {
            stage = 3;
            document.body.className = "stage3";
          }
        }})
    


//References 
//W3Schools. (n.d.). js timers. https://www.w3schools.com/js/js_timers.asp. 
//Modzilla Developer Network (n.d.). HTMLElements: drag events. https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/drag_event.

