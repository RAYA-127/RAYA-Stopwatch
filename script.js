let[seconds,minutes,hours,milliseconds] = [0,0,0,0];
let timer= null;
const display = document.getElementById("display");
const video = document.getElementById("bgVideo");

video.pause();

function savedata() {
  localStorage.setItem('display',display.innerHTML);
}
function showdata(){
    display.innerHTML = localStorage.getItem('display');
}
showdata();

function stopwatch () {
    milliseconds++;
    if(milliseconds==100) {
        milliseconds=0;
        seconds++;
    }if(seconds==60) {
        seconds=0;
        minutes++;
    }if(minutes==60){
        minutes=0;
        hours++;
    }
   
    
    let h = hours < 10 ? '0' +hours : hours;
let m = minutes < 10 ? '0' +minutes : minutes;
let s = seconds < 10 ? '0' +seconds : seconds;
let ms = milliseconds < 10 ? '0' +milliseconds : milliseconds;
    display.innerHTML = `${h}:${m}:${s}:${ms}`;
    savedata();
}


function start() {
    if(timer!=null){
        clearInterval(timer);
    }

    timer = setInterval(stopwatch,10);
    
    video.play();

    savedata();
}
function stop() {
    clearInterval(timer);
    timer = null;
    video.pause();
    savedata();
}
function reset() {
    clearInterval(timer);
    timer = null;
    [seconds,minutes,hours,milliseconds] = [0,0,0,0];
    display.innerHTML = '00:00:00:00';
    video.pause();
    savedata();
}
