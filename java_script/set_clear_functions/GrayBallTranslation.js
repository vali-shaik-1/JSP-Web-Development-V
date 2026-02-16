// gray ball translation

let grayball = document.getElementById("gray_ball");
let garyBallButtons = document.querySelectorAll(".gray_ball_buttons");
let startButton = garyBallButtons[0];
let stopButton = garyBallButtons[1];

// setTimeout(timerHandler,timeOut) : number
// setInterval(timerHandler,timeOut) : number

function translateGrayBall(){
    function translateGrayBallFromLeftToRight(){
        grayball.style.transform="translateX(90vw)";
    }
    setTimeout(translateGrayBallFromLeftToRight,2000);

    function translateGrayBallFromRightToBottom(){
        grayball.style.transform="translate(90vw,79vh)";
    }
    setTimeout(translateGrayBallFromRightToBottom,4000);

    function translateGrayBallFromBottomToLeft(){
        grayball.style.transform="translate(0vw,79vh)";
    }
    setTimeout(translateGrayBallFromBottomToLeft,6000);

    function translateGrayBallFromBottomToTop(){
        grayball.style.transform="translate(0vw,0vh)";
    }
    setTimeout(translateGrayBallFromBottomToTop,8000);
}

let setIntervalID;
startButton.addEventListener("click",()=>{
    translateGrayBall();
    setIntervalID=setInterval(translateGrayBall,10000);
});

// clearTimeOut(setTimeOutId):void
// clearInterval(setIntervalId):void
stopButton.addEventListener("click",()=>{
    clearInterval(setIntervalID)
});