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

 let growClicks = 0; 
    let stemHeight = 100; 

const canvas = document.getElementById("treeart");
const ctx = canvas.getContext("2d");
let growntriggered = false; 
//make tree leave this size priro to mosuemove 
let treeLeave = 235;

let radius = 15;
let pulsestarted = false; 

let player = document.getElementById("player");



function changeDivSize(size) {
    growingDiv.style.width = size;
    growingDiv.style.height = size; 
}

//seed cannot be dragged priro to content reveal 1
function plantSeed() {
    if (stage !==1 || !seedUnlocked) return; 
    seedUnlocked = false;
    seedImg.draggable = false; 

    growingDiv.removeChild(seedImg);

//plant stem div 
let firststem = document.createElement("div");
firststem.id = "plantstem";
firststem.className = "smallstem";
    stemSpot.appendChild(firststem);
changeDivSize("270px");

stage = 2;
document.body.className = "stage2";
if (title) {
    title.innerHTML = "Every beginning roots from somwhere below..."
}
//W3Schools. (n.d.). js timers. https://www.w3schools.com/js/js_timers.asp. 
setTimeout(growStep, 1000); }


function growStep() {
    if (stage >=2) {
        secondsGrown++;
        let plantstem = document.getElementById("plantstem")
        if (plantstem && stage == 2) {
            plantstem.style.height = "80px";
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
          rootspot.style.display = "flex";
          if (stage === 2) {
            stage = 3;
            document.body.className = "stage3";
            if (title) {
                title.innerHTML = "Not all growth occurs at eye level..."
            }
          }
        }})
        
        let moreRoots = 0;
        rootspot.addEventListener("mouseover", function () {
            if (stage === 3 && moreRoots < 3) {
                moreRoots++;
                let newRoot = document.createElement("div");
                newRoot.className ="root";
                rootspot.appendChild(newRoot);
            }
        })

        function drawTree(x, y, size) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            //sky 
            ctx.fillStyle = "#9dcaeb";
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            //ground 
            ctx.fillStyle = "#4d3b2c"
            ctx.fillRect(0, 712, canvas.width, 90);
            //trunk of tree 
            ctx.fillStyle = "#5c3a21";
            ctx.fillRect(462, 460, 75, 250)
            //leaves 
            ctx.fillStyle = "#2e7d32";
            ctx.beginPath();
            ctx.arc(500, 380, size, 0, Math.PI *2);
            ctx.fill();
        }
        //click word t add root div + change div colour/size for the plant 
        scrollword.addEventListener("click", function () {
            if (stage == 3) {
                growClicks++;
                stemHeight = 20;

                let plantstem = document.getElementById("plantstem");
                if (plantstem) {
                    plantstem.style.height = "200px";
                    plantstem.style.backgroundColor = "#5c3a21";
                    plantstem.style.width = "20px";
                }
                  let extraroot = document.createElement("div");
            extraroot.className = "root3";
            rootspot.appendChild(extraroot);
            stage = 4;
            document.body.className = "stage4";
            growingDiv.style.backgroundColor = "#9dcaeb";
            growingDiv.style.width = "380px";
            growingDiv.style.height = "450px";

            if (title) {
                title.innerHTML = "Growth takes different shapes.."
            }
            scrollword.innerHTML = "Grow again?";
            //trigger canvas to be displayed via clickign word again 
            } else if (stage === 4 && scrollword.innerHTML == "Grow again?") {
                stage = 5; 
                document.body.removeChild(growingDiv);
                document.body.className = "stage5";
                canvas.className = "";
                if (title) {
                    title.innerHTML = "No matter the time, changing stages or interactions along the way..."
                } drawTree (300, 140, treeLeave);
                canvas.style.display = "block";
            }
        })

        //tree leave react to mouemove to trigger final stage 
        let currentLeave = treeLeave;
        canvas.addEventListener("mousemove", function (event) {
            if (stage == 5) {
                let rect = canvas.getBoundingClientRect();
                let x = (event.clientX - rect.left) * (canvas.width / rect.width);
                if (x > 250 && currentLeave < 300) {
                    currentLeave = currentLeave + 2;
                    if (currentLeave > 300) {
                        currentLeave = 300;
                    } }
                    drawTree(x, 140, currentLeave);
                    if (currentLeave >= 300 && !growntriggered) {
                        growntriggered = true; 
                        document.body.className = "stage5";
                        if (title) {
                            title.innerHTML = "Change is Growth.";
                            title.style.fontSize = "50px";
                        }
                        if (player) {
                            player.play();
                        }
                    if (!pulsestarted) {
                        pulsestarted = true;
                        requestAnimationFrame(animate);
                    }
                    }}
                })
            
                //callign the cnavas aniamtion  
        function animate(timestamp) {
            if (stage ==5 && growntriggered) {
                drawTree(500, 140, currentLeave);
                //anminate pulse so it 
                radius = radius + Math.sin(timestamp * 0.05) * 2;
                if (radius < 10) {
                    radius = 10;
                } if (radius > 24) {
                    radius = 24;
                }
                ctx.fillStyle = "red";
                //top fruit
                ctx.beginPath();
                ctx.arc(380, 295, radius, 0, Math.PI *2);
                ctx.fill();
                //bottom fruit 
                 ctx.beginPath();
                ctx.arc(625, 455, radius, 0, Math.PI *2);
                ctx.fill();
                requestAnimationFrame(animate);
            }    }

            



                


    


//References 
// Expansive Music for Inspirational Moments by ViraMiller. https://freesound.org/s/748210/. License: Attribution 4.0 https://creativecommons.org/licenses/by/4.0/deed.en.
//W3Schools. (n.d.). js timers. https://www.w3schools.com/js/js_timers.asp. 
//Modzilla Developer Network (n.d.). HTMLElements: drag events. https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/drag_event.

