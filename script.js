document.addEventListener("DOMContentLoaded", function () {
    const startBtn = document.getElementById("start-btn");
    const stopBtn = document.getElementById("stop-btn");
    const resetBtn = document.getElementById("reset-btn");

    let hours = 0;
    let minutes = 0;
    let seconds = 0;
    let count = 0;
    let timer;

    startBtn.addEventListener('click', function () {
        timer = true;
        stopwatch();
    });

    stopBtn.addEventListener('click',function(){
        timer = false;
    });

    resetBtn.addEventListener('click',function(){
        timer = false;
        hours = 0;
        minutes = 0;
        seconds = 0;
        count = 0;
        document.getElementById("hours-box").innerHTML = "00";
        document.getElementById("minutes-box").innerHTML = "00";
        document.getElementById("seconds-box").innerHTML = "00";
    });

    function stopwatch(){
        if(timer){
            count++;
        };

        if(count == 100){
            seconds++;
            count = 0;
        };

        if(seconds == 60){
            minutes++;
            seconds = 0;
            count = 0;
        };

        if(minutes==60){
            hours++;
            minutes = 0;
            seconds = 0;
            count = 0;
        };

        let hrString = hours;
        let minString = minutes;
        let secString = seconds;

        if(hrString<10){
            hrString = "0"+hrString;
        };

        if(minString < 10){
            minString = "0" + minString;
        };

        if(secString<10){
            secString = "0" + secString;
        };

        document.getElementById("hours-box").innerHTML = hrString;
        document.getElementById("minutes-box").innerHTML = minString;
        document.getElementById("seconds-box").innerHTML = secString;

        setTimeout(stopwatch,10);

    };
    
});