let clockTimeButtons =document.querySelectorAll(".clock_buttons");
let startButton = clockTimeButtons[0];
let stopButton = clockTimeButtons[1];
let resetButton = clockTimeButtons[2];

let clockTimerContainer = document.getElementById("clock_timer_conatiner");
let clockTimerValue = clockTimerContainer.textContent;
let setTimeOutId;

let isClockTimerRunning;
let setIntervalId;


//old approach
// function startClockTimer(){
//     if(!isClockTimerRunning){
//         decrementClockTimer();
//         isClockTimerRunning= true;

//     }
// }

// function decrementClockTimer(){
//     if(clockTimerValue>0){
//         clockTimerContainer.textContent=--clockTimerValue;
//     }
//     setTimeOutId= setTimeout(decrementClockTimer,1000);
// }

// function stopClockTimer(){
//     clearTimeout(setTimeOutId);
//     isClockTimerRunning=false;

// }

// function resetClocktimer(){
//     clockTimerValue=60;
//     clockTimerContainer.textContent=clockTimerValue;
//     stopClockTimer();
// }

// startButton.addEventListener("click",startClockTimer);
// stopButton.addEventListener("click",stopClockTimer);
// resetButton.addEventListener("click",resetClocktimer);


// go on with old approach---finally


// mixed approach
startButton.addEventListener("click",()=>{
    if(!isClockTimerRunning){
        setIntervalId=setInterval(()=>{
            if(clockTimerValue>0){
                clockTimerContainer.textContent=--clockTimerValue;
            }
        }, 1000);
        isClockTimerRunning=true;+`9`
    }
});

stopButton.addEventListener("click",()=>{
    clearInterval(setIntervalId);
    isClockTimerRunning=false;
});

resetButton.addEventListener("click",()=>{
    clockTimerValue=60;
    clockTimerContainer.textContent=clockTimerValue;
    clearInterval(setIntervalId);
    isClockTimerRunning=false;
});